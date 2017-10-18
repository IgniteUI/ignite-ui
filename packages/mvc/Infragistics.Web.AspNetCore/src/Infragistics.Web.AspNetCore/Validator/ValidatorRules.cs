#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Specifies settings for the custom function rule.
    /// </summary>
    public class CustomValidatorRule : ValidatorRule
    {
        #region ctors
        /// <summary>
        /// Simple ValidatorRule constructor
        /// </summary>
        public CustomValidatorRule() { }
        /// <summary>
        /// ValidatorRule constructor with error message and method
        /// </summary>
        public CustomValidatorRule(string method, string errorMessage)
            : base(errorMessage)
        {
            this.Method = method;
        }
        #endregion ctors

        #region Public Properties
        /// <summary>
        /// JavaScript function as string or global function name
        /// </summary>
        public string Method
        {
            get { return GetString("method"); }
            set { SetString("method", value); }
        }
        #endregion // Public Properties
    }

    /// <summary>
    /// Specifies settings for range rule for value.
    /// </summary>
    public class EqualToValidatorRule : ValidatorRule
    {
        #region ctors
        /// <summary>
        /// Simple ValidatorRule constructor
        /// </summary>
        public EqualToValidatorRule() { }
        /// <summary>
        /// ValidatorRule constructor with error message and expresion
        /// </summary>
        public EqualToValidatorRule(string selector, string errorMessage)
            : base(errorMessage)
        {
            this.Selector = selector;
        }
        #endregion ctors

        #region Public Properties
        /// <summary>
        /// A valid jQuery selector for the target element
        /// </summary>
        public string Selector
        {
            get { return GetString("selector"); }
            set { SetString("selector", value); }
        }
        #endregion // Public Properties
    }

    /// <summary>
    /// Specifies settings for the pattern rule for.
    /// </summary>
    public class PatternValidatorRule : ValidatorRule
    {
        #region ctors
        /// <summary>
        /// Simple ValidatorRule constructor
        /// </summary>
        public PatternValidatorRule() { }
        /// <summary>
        /// ValidatorRule constructor with error message and regular expresion
        /// </summary>
        public PatternValidatorRule(string expresion, string errorMessage)
            : base(errorMessage)
        {
            this.Expression = expresion;
        }
        #endregion ctors

        #region Public Properties
        /// <summary>
        /// The regular expresion to apply for validation
        /// </summary>
        public string Expression
        {
            get { return GetString("expression"); }
            set { SetString("expression", value); }
        }
        #endregion // Public Properties

        /// <summary>
		/// Serializes a string object into json string, escaping all single quotes.
		/// </summary>
		/// <param name="s">The string which is to be serialized.</param>
		/// <returns>The result of the serialization.</returns>
		protected override string JsonFromString(string s)
        {
            if (s == this.Expression)
            {
                // D.P. 8th July 2016 Bug 221616: Unable to reuse Regex for client and server-side validation
                // Regex requires an exta bit of escaping to preserve \. sequences properly as those can break other string escapes
                // and they go through new RegExp() on client as well.
                s = s.Replace("\\", "\\\\");
            }
            return base.JsonFromString(s);
        }
    }

    /// <summary>
    /// Specifies settings for range rule for value.
    /// </summary>
    public class ValueRangeValidatorRule : ValidatorRule
    {
        #region ctors
        /// <summary>
        /// Simple ValidatorRule constructor
        /// </summary>
        public ValueRangeValidatorRule() { }
        /// <summary>
        /// ValidatorRule constructor with error message, min and max
        /// </summary>
        public ValueRangeValidatorRule(object min, object max, string errorMessage)
            : base(errorMessage)
        {
            this.Min = min;
            this.Max = max;
        }
        #endregion ctors

        #region Public Properties
        /// <summary>
        /// Minimum value. Can be either numeric or Date.
        /// </summary>
        public object Min
        {
            get { return GetValue<object>("min"); }
            set { SetValue<object>("min", value); }
        }

        /// <summary>
        /// Maximum value. Can be either numeric or Date.
        /// </summary>
        public object Max
        {
            get { return GetValue<object>("max"); }
            set { SetValue<object>("max", value); }
        }
        #endregion // Public Properties
    }

    /// <summary>
    /// Specifies settings for range rule for value.
    /// </summary>
    public class LengthRangeValidatorRule : ValidatorRule
    {
        #region ctors
        /// <summary>
        /// Simple ValidatorRule constructor
        /// </summary>
        public LengthRangeValidatorRule() { }
        /// <summary>
        /// ValidatorRule constructor with error message, min and max
        /// </summary>
        public LengthRangeValidatorRule(int? min, int? max, string errorMessage)
            : base(errorMessage)
        {
            this.Min = min;
            this.Max = max;
        }
        #endregion ctors

        #region Public Properties
        /// <summary>
        /// Min length or number of selected items
        /// </summary>
        public int? Min
        {
            get { return GetInt("min"); }
            set { SetInt("min", value); }
        }

        /// <summary>
        /// Max length or number of selected items
        /// </summary>
        public int? Max
        {
            get { return GetInt("max"); }
            set { SetInt("max", value); }
        }
        #endregion // Public Properties
    }

    /// <summary>
    /// Specifies settings for the number rule.
    /// </summary>
    public class NumberValidatorRule : ValidatorRule
    {
        #region ctors
        /// <summary>
        /// Simple ValidatorRule constructor
        /// </summary>
        public NumberValidatorRule() { }
        /// <summary>
        /// ValidatorRule constructor with error message
        /// </summary>
        public NumberValidatorRule(string errorMessage) : base(errorMessage) { }
        /// <summary>
        /// ValidatorRule constructor with error message and separators
        /// </summary>
        public NumberValidatorRule(char? decimalSeparator, char? thousandsSeparator, string errorMessage)
            : base(errorMessage)
        {
            this.DecimalSeparator = decimalSeparator;
            this.ThousandsSeparator = thousandsSeparator;
        }
        #endregion ctors

        #region Public Properties
        /// <summary>
        /// Separator char for decimals
        /// </summary>
        public char? DecimalSeparator
        {
            get { return GetChar("decimalSeparator"); }
            set { SetChar("decimalSeparator", value); }
        }

        /// <summary>
        /// Separator char for thousands
        /// </summary>
        public char? ThousandsSeparator
        {
            get { return GetChar("thousandsSeparator"); }
            set { SetChar("thousandsSeparator", value); }
        }
        #endregion // Public Properties
    }

    /// <summary>
    /// Base rule options with error message
    /// </summary>
    public class ValidatorRule : ModelBase
    {
        #region ctors
        /// <summary>
        /// Simple ValidatorRule constructor
        /// </summary>
        public ValidatorRule() {
            // force output for simple bool rules without message
            this.ErrorMessage = null;
        }
        /// <summary>
        /// ValidatorRule constructor with error message
        /// </summary>
        public ValidatorRule(string errorMessage)
        {
            this.ErrorMessage = errorMessage;
        }
        #endregion ctors

        #region Public Properties
        /// <summary>
		/// The error message text.
		/// </summary>
		public string ErrorMessage 
        {
            get { return GetStringWithEscapeFilter("errorMessage"); }
            set { SetStringWithEscapeFilter("errorMessage", value); }
        }
		#endregion // Public Properties
	}
}