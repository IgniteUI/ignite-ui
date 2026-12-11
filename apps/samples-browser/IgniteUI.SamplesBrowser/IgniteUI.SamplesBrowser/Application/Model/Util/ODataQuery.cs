using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Linq.Expressions;
using System.Reflection;
using Microsoft.AspNetCore.Http;

namespace IgniteUI.SamplesBrowser.Application.Model
{
    /// <summary>
    /// The OData (v2/v3 URL convention) query options the samples' Web API supported through ASP.NET Web API OData
    /// (<c>[EnableQuery]</c>): <c>$filter</c>, <c>$orderby</c>, <c>$skip</c>, <c>$top</c>, <c>$select</c> and
    /// <c>$inlinecount=allpages</c>, applied to an in-memory <see cref="IQueryable{T}"/>.
    ///
    /// ASP.NET Core OData only speaks OData v4, which dropped the v3 functions igDataSource and igCombo send
    /// (<c>substringof</c>, and the <c>$inlinecount</c> option), so the subset the controls generate is parsed here
    /// into expression trees: comparisons (<c>eq ne gt ge lt le</c>), <c>and or not</c>, parentheses,
    /// <c>startswith endswith substringof indexof tolower toupper trim length year month day hour minute second</c>,
    /// and string, number, boolean, <c>null</c> and <c>datetime'…'</c> literals. Anything else is rejected with a
    /// <see cref="FormatException"/> (answered as 400): only properties of the element type can be referenced.
    /// </summary>
    public sealed class ODataQuery
    {
        public string Filter { get; init; }
        public string OrderBy { get; init; }
        public int? Skip { get; init; }
        public int? Top { get; init; }
        public string Select { get; init; }
        public bool InlineCount { get; init; }

        public static ODataQuery FromRequest(HttpRequest request)
        {
            IQueryCollection q = request.Query;
            return new ODataQuery
            {
                Filter = Value(q, "$filter"),
                OrderBy = Value(q, "$orderby"),
                Skip = Int(q, "$skip"),
                Top = Int(q, "$top"),
                Select = Value(q, "$select"),
                InlineCount = string.Equals(Value(q, "$inlinecount"), "allpages", StringComparison.OrdinalIgnoreCase),
            };
        }

        /// <summary>
        /// Applies the options. Returns the records (or, with <c>$select</c>, dictionaries of the selected properties),
        /// and the count before paging when <c>$inlinecount=allpages</c> was asked for.
        /// </summary>
        public (IEnumerable<object> Records, long? Count) Apply<T>(IQueryable<T> source)
        {
            IQueryable<T> query = source;
            if (!string.IsNullOrWhiteSpace(Filter))
                query = query.Where(new FilterParser<T>(Filter).Parse());

            long? count = InlineCount ? query.LongCount() : null;

            if (!string.IsNullOrWhiteSpace(OrderBy))
                query = ApplyOrderBy(query, OrderBy);
            if (Skip.HasValue)
                query = query.Skip(Skip.Value);
            if (Top.HasValue)
                query = query.Take(Top.Value);

            IEnumerable<object> records = query.Cast<object>();
            if (!string.IsNullOrWhiteSpace(Select) && Select.Trim() != "*")
            {
                PropertyInfo[] properties = Select.Split(',').Select(p => Property(typeof(T), p.Trim())).Distinct().ToArray();
                records = query.AsEnumerable()
                    .Select(r => (object)properties.ToDictionary(p => p.Name, p => p.GetValue(r)))
                    .ToList();
            }
            return (records.ToList(), count);
        }

        private static IQueryable<T> ApplyOrderBy<T>(IQueryable<T> query, string orderBy)
        {
            bool first = true;
            foreach (string clause in orderBy.Split(',').Select(c => c.Trim()).Where(c => c.Length > 0))
            {
                string[] parts = clause.Split(' ', StringSplitOptions.RemoveEmptyEntries);
                bool descending = parts.Length > 1 && parts[1].Equals("desc", StringComparison.OrdinalIgnoreCase);
                ParameterExpression x = Expression.Parameter(typeof(T), "x");
                Expression member = Expression.Property(x, Property(typeof(T), parts[0]));
                LambdaExpression key = Expression.Lambda(member, x);
                string method = first ? (descending ? "OrderByDescending" : "OrderBy") : (descending ? "ThenByDescending" : "ThenBy");
                query = (IQueryable<T>)typeof(Queryable).GetMethods()
                    .Single(m => m.Name == method && m.GetParameters().Length == 2)
                    .MakeGenericMethod(typeof(T), member.Type)
                    .Invoke(null, new object[] { query, key });
                first = false;
            }
            return query;
        }

        private static PropertyInfo Property(Type type, string name)
        {
            PropertyInfo property = type.GetProperty(name, BindingFlags.Public | BindingFlags.Instance | BindingFlags.IgnoreCase);
            if (property == null)
                throw new FormatException(string.Format("'{0}' is not a property of {1}.", name, type.Name));
            return property;
        }

        private static string Value(IQueryCollection query, string key)
        {
            return query.TryGetValue(key, out var value) ? value.ToString() : null;
        }

        private static int? Int(IQueryCollection query, string key)
        {
            string value = Value(query, key);
            if (string.IsNullOrEmpty(value))
                return null;
            if (!int.TryParse(value, NumberStyles.Integer, CultureInfo.InvariantCulture, out int result) || result < 0)
                throw new FormatException(string.Format("{0} must be a non-negative integer.", key));
            return result;
        }

        /// <summary>Recursive-descent parser for the $filter subset; builds an expression over T.</summary>
        private sealed class FilterParser<T>
        {
            private readonly List<string> _tokens;
            private int _position;
            private readonly ParameterExpression _x = Expression.Parameter(typeof(T), "x");

            public FilterParser(string filter)
            {
                _tokens = Tokenize(filter);
            }

            public Expression<Func<T, bool>> Parse()
            {
                try
                {
                    Expression body = ParseOr();
                    if (_position != _tokens.Count)
                        throw new FormatException("Unexpected '" + _tokens[_position] + "' in $filter.");
                    return Expression.Lambda<Func<T, bool>>(AsBool(body), _x);
                }
                catch (Exception e) when (e is InvalidOperationException || e is ArgumentException || e is InvalidCastException || e is OverflowException)
                {
                    // Operands the expression trees refuse, such as a comparison of a date with a boolean.
                    throw new FormatException("The $filter is not valid: " + e.Message, e);
                }
            }

            private Expression ParseOr()
            {
                Expression left = ParseAnd();
                while (Accept("or"))
                    left = Expression.OrElse(AsBool(left), AsBool(ParseAnd()));
                return left;
            }

            private Expression ParseAnd()
            {
                Expression left = ParseNot();
                while (Accept("and"))
                    left = Expression.AndAlso(AsBool(left), AsBool(ParseNot()));
                return left;
            }

            private Expression ParseNot()
            {
                if (Accept("not"))
                    return Expression.Not(AsBool(ParseNot()));
                return ParseComparison();
            }

            private Expression ParseComparison()
            {
                Expression left = ParsePrimary();
                string op = Peek();
                if (op != null && new[] { "eq", "ne", "gt", "ge", "lt", "le" }.Contains(op.ToLowerInvariant()))
                {
                    _position++;
                    Expression right = ParsePrimary();
                    return Compare(op.ToLowerInvariant(), left, right);
                }
                return left;
            }

            private Expression ParsePrimary()
            {
                string token = Next() ?? throw new FormatException("Unexpected end of $filter.");
                if (token == "(")
                {
                    Expression inner = ParseOr();
                    Expect(")");
                    return inner;
                }
                if (token.StartsWith("'"))
                    return Expression.Constant(token.Substring(1, token.Length - 2).Replace("''", "'"));
                if (token.Equals("datetime", StringComparison.OrdinalIgnoreCase) && Peek() != null && Peek().StartsWith("'"))
                {
                    string literal = Next();
                    return Expression.Constant(DateTime.Parse(literal.Substring(1, literal.Length - 2), CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind));
                }
                if (token.Equals("true", StringComparison.OrdinalIgnoreCase))
                    return Expression.Constant(true);
                if (token.Equals("false", StringComparison.OrdinalIgnoreCase))
                    return Expression.Constant(false);
                if (token.Equals("null", StringComparison.OrdinalIgnoreCase))
                    return Expression.Constant(null);
                if (char.IsDigit(token[0]) || token[0] == '-')
                    return ParseNumber(token);
                if (Peek() == "(")
                    return ParseFunction(token.ToLowerInvariant());
                return Expression.Property(_x, Property(typeof(T), token));
            }

            private Expression ParseFunction(string name)
            {
                Expect("(");
                var args = new List<Expression>();
                if (Peek() != ")")
                {
                    args.Add(ParseOr());
                    while (Accept(","))
                        args.Add(ParseOr());
                }
                Expect(")");

                Expression ordinal = Expression.Constant(StringComparison.Ordinal);
                switch (name)
                {
                    // As in LINQ to Objects under ASP.NET Web API OData, a null text gives null, false, 0 or -1
                    // instead of an error.
                    case "tolower": return NullSafe(Str(args, 0, 1), s => Expression.Call(s, StringMethod("ToLowerInvariant")), null);
                    case "toupper": return NullSafe(Str(args, 0, 1), s => Expression.Call(s, StringMethod("ToUpperInvariant")), null);
                    case "trim": return NullSafe(Str(args, 0, 1), s => Expression.Call(s, StringMethod("Trim")), null);
                    case "length": return NullSafe(Str(args, 0, 1), s => Expression.Property(s, "Length"), 0);
                    case "startswith": return NullSafe(Str(args, 0, 2), s => Expression.Call(s, StringMethod("StartsWith", typeof(string), typeof(StringComparison)), Str(args, 1, 2), ordinal), false);
                    case "endswith": return NullSafe(Str(args, 0, 2), s => Expression.Call(s, StringMethod("EndsWith", typeof(string), typeof(StringComparison)), Str(args, 1, 2), ordinal), false);
                    case "substringof": return NullSafe(Str(args, 1, 2), s => Expression.Call(s, StringMethod("Contains", typeof(string), typeof(StringComparison)), Str(args, 0, 2), ordinal), false);
                    case "indexof": return NullSafe(Str(args, 0, 2), s => Expression.Call(s, StringMethod("IndexOf", typeof(string), typeof(StringComparison)), Str(args, 1, 2), ordinal), -1);
                    case "year": case "month": case "day": case "hour": case "minute": case "second":
                        return DatePart(args, char.ToUpperInvariant(name[0]) + name.Substring(1));
                    default: throw new FormatException("Unsupported function '" + name + "' in $filter.");
                }
            }

            private static MethodInfo StringMethod(string name, params Type[] parameters)
            {
                return typeof(string).GetMethod(name, parameters);
            }

            private static Expression Str(List<Expression> args, int index, int count)
            {
                if (args.Count != count)
                    throw new FormatException("Wrong number of arguments in $filter.");
                Expression e = args[index];
                if (IsNull(e))
                    return Expression.Constant(null, typeof(string));
                if (e.Type != typeof(string))
                    throw new FormatException("A text function was given a value that is not text in $filter.");
                return e;
            }

            /// <summary>s == null ? fallback : body(s).</summary>
            private static Expression NullSafe(Expression s, Func<Expression, Expression> body, object fallback)
            {
                Expression value = body(s);
                return Expression.Condition(Expression.Equal(s, Expression.Constant(null, typeof(string))),
                    Expression.Constant(fallback, value.Type), value);
            }

            private static Expression DatePart(List<Expression> args, string part)
            {
                if (args.Count != 1)
                    throw new FormatException("Wrong number of arguments in $filter.");
                Expression e = args[0];
                if (e.Type == typeof(DateTime?))
                    return Expression.Condition(Expression.Property(e, "HasValue"), Expression.Property(Expression.Property(e, "Value"), part), Expression.Constant(-1));
                if (e.Type == typeof(DateTime))
                    return Expression.Property(e, part);
                throw new FormatException("A date function was given a value that is not a date in $filter.");
            }

            private static Expression Compare(string op, Expression left, Expression right)
            {
                (left, right) = Unify(left, right);
                switch (op)
                {
                    case "eq": return Expression.Equal(left, right);
                    case "ne": return Expression.NotEqual(left, right);
                }
                if (left.Type == typeof(string))
                {
                    // Ordinal string comparison, as SQL would order them.
                    MethodInfo compare = typeof(string).GetMethod("CompareOrdinal", new[] { typeof(string), typeof(string) });
                    left = Expression.Call(compare, left, right);
                    right = Expression.Constant(0);
                }
                switch (op)
                {
                    case "gt": return Expression.GreaterThan(left, right);
                    case "ge": return Expression.GreaterThanOrEqual(left, right);
                    case "lt": return Expression.LessThan(left, right);
                    default: return Expression.LessThanOrEqual(left, right);
                }
            }

            /// <summary>Converts the constants and value types of a comparison to one common type.</summary>
            private static (Expression, Expression) Unify(Expression left, Expression right)
            {
                if (left.Type == right.Type)
                    return (left, right);
                if (IsNull(left) && IsNull(right))
                    return (Expression.Constant(null, typeof(object)), Expression.Constant(null, typeof(object)));
                if (IsNull(right))
                    return (Convert(left, Nullable(left.Type)), Expression.Constant(null, Nullable(left.Type)));
                if (IsNull(left))
                    return (Expression.Constant(null, Nullable(right.Type)), Convert(right, Nullable(right.Type)));

                Type target = Common(left.Type, right.Type) ?? throw new FormatException("Cannot compare " + left.Type.Name + " with " + right.Type.Name + " in $filter.");
                return (Convert(left, target), Convert(right, target));
            }

            private static Expression Convert(Expression e, Type target)
            {
                if (e.Type == target)
                    return e;
                if (e is ConstantExpression c && c.Value != null)
                {
                    Type underlying = System.Nullable.GetUnderlyingType(target) ?? target;
                    return Expression.Constant(System.Convert.ChangeType(c.Value, underlying, CultureInfo.InvariantCulture), target);
                }
                return Expression.Convert(e, target);
            }

            private static Type Common(Type a, Type b)
            {
                Type ua = System.Nullable.GetUnderlyingType(a) ?? a, ub = System.Nullable.GetUnderlyingType(b) ?? b;
                bool nullable = ua != a || ub != b;
                Type[] numeric = { typeof(short), typeof(int), typeof(long), typeof(float), typeof(double), typeof(decimal) };
                Type underlying;
                if (ua == ub)
                    underlying = ua;
                else if (numeric.Contains(ua) && numeric.Contains(ub))
                    underlying = (ua == typeof(decimal) || ub == typeof(decimal)) ? typeof(decimal) : numeric[Math.Max(Array.IndexOf(numeric, ua), Array.IndexOf(numeric, ub))];
                else
                    return null;
                return nullable ? typeof(Nullable<>).MakeGenericType(underlying) : underlying;
            }

            private static Type Nullable(Type t)
            {
                return t.IsValueType && System.Nullable.GetUnderlyingType(t) == null ? typeof(Nullable<>).MakeGenericType(t) : t;
            }

            private static bool IsNull(Expression e)
            {
                return e is ConstantExpression c && c.Value == null;
            }

            private static Expression AsBool(Expression e)
            {
                if (e.Type == typeof(bool))
                    return e;
                if (e.Type == typeof(bool?))
                    return Expression.Equal(e, Expression.Constant(true, typeof(bool?)));
                throw new FormatException("$filter expression is not a condition.");
            }

            private static Expression ParseNumber(string token)
            {
                if (token.EndsWith("m", StringComparison.OrdinalIgnoreCase))
                    return Expression.Constant(decimal.Parse(token.TrimEnd('m', 'M'), CultureInfo.InvariantCulture));
                if (int.TryParse(token, NumberStyles.Integer, CultureInfo.InvariantCulture, out int i))
                    return Expression.Constant(i);
                if (long.TryParse(token, NumberStyles.Integer, CultureInfo.InvariantCulture, out long l))
                    return Expression.Constant(l);
                if (decimal.TryParse(token.TrimEnd('d', 'D', 'f', 'F'), NumberStyles.Float, CultureInfo.InvariantCulture, out decimal d))
                    return Expression.Constant(d);
                throw new FormatException("Invalid number '" + token + "' in $filter.");
            }

            private string Peek() => _position < _tokens.Count ? _tokens[_position] : null;
            private string Next() => _position < _tokens.Count ? _tokens[_position++] : null;

            private bool Accept(string token)
            {
                if (Peek() != null && Peek().Equals(token, StringComparison.OrdinalIgnoreCase))
                {
                    _position++;
                    return true;
                }
                return false;
            }

            private void Expect(string token)
            {
                if (!Accept(token))
                    throw new FormatException("Expected '" + token + "' in $filter.");
            }

            private static List<string> Tokenize(string text)
            {
                var tokens = new List<string>();
                int i = 0;
                while (i < text.Length)
                {
                    char c = text[i];
                    if (char.IsWhiteSpace(c)) { i++; continue; }
                    if (c == '(' || c == ')' || c == ',') { tokens.Add(c.ToString()); i++; continue; }
                    if (c == '\'')
                    {
                        int start = i++;
                        while (true)
                        {
                            if (i >= text.Length)
                                throw new FormatException("Unterminated text in $filter.");
                            if (text[i] == '\'')
                            {
                                if (i + 1 < text.Length && text[i + 1] == '\'') { i += 2; continue; }
                                i++;
                                break;
                            }
                            i++;
                        }
                        tokens.Add(text.Substring(start, i - start));
                        continue;
                    }
                    int begin = i;
                    while (i < text.Length && (char.IsLetterOrDigit(text[i]) || text[i] == '_' || text[i] == '.' || text[i] == '-' || text[i] == '/'))
                        i++;
                    if (i == begin)
                        throw new FormatException("Unexpected '" + c + "' in $filter.");
                    tokens.Add(text.Substring(begin, i - begin));
                }
                return tokens;
            }
        }
    }
}
