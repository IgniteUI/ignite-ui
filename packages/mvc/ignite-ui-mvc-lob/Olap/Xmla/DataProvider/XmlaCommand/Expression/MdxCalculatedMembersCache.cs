using System;
using System.Collections;
using System.Collections.Generic;
using System.Text;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Provides a storage for user defined calculated members.
    /// </summary>
    public class MdxCalculatedMembersCache
    {
        private IList<string> _registeredMembers = new List<string>();
        private IDictionary<string, string> _memberExpression = new Dictionary<string, string>();

        /// <summary>
        /// Gets the region which contains the definitions of all calculated members.
        /// </summary>
        /// <param name="calculatedMembersCache">The calculated members cache.</param>
        /// <returns>The result string with the definitions of all calculated members.</returns>
        public static string GetCalculatedMembers(MdxCalculatedMembersCache calculatedMembersCache)
        {
            StringBuilder stringBuilder = new StringBuilder();
            // bool addWith = false;
            foreach (KeyValuePair<string, string> aliasExpressionPair in calculatedMembersCache.GetMemberAliasExpressionPairs())
            {
                // addWith = true;
                MdxCalculatedMembersCache.AddCalculatedMemberWithClause(stringBuilder, aliasExpressionPair.Key, aliasExpressionPair.Value);
            }

            return stringBuilder.ToString();
        }

        /// <summary>
        /// Adds a calculated member definition.
        /// </summary>
        /// <param name="uniqueName">The unique name for the calculated mamber.</param>
        /// <param name="queryAlias">The alias of the clculated meber used in MDX query.</param>
        /// <param name="expression">The expression for the calculated member.</param>
        public virtual void AddMember(string uniqueName, string queryAlias, string expression)
        {
            if (!this._registeredMembers.Contains(uniqueName))
            {
                this._registeredMembers.Add(uniqueName);
            }

            if (!this._memberExpression.ContainsKey(queryAlias))
            {
                this._memberExpression.Add(queryAlias, expression);
            }
        }

        /// <summary>
        /// Gets the member alias expression pairs.
        /// </summary>
        /// <returns>A key value pair with the members' alias and expressions.</returns>
        public IEnumerable<KeyValuePair<string, string>> GetMemberAliasExpressionPairs()
        {
            IEnumerator<KeyValuePair<string, string>> e = this._memberExpression.GetEnumerator();
            while (e.MoveNext())
            {
                yield return e.Current;
            }
        }

        /// <summary>
        /// Verifies if member with the specified unique name already exists.
        /// </summary>
        /// <param name="uniqueName">The verified member unique name.</param>
        /// <returns><c>true</c> if calculated member with that name already exists, othewise <c>false</c></returns>
        public bool CheckCacheMember(string uniqueName)
        {
            return this._registeredMembers.Contains(uniqueName);
        }

        private static void AddCalculatedMemberWithClause(StringBuilder stringBuilder, string alias, string expression)
        {
            stringBuilder.Append(string.Concat("MEMBER ", alias, " AS", Environment.NewLine));
            //stringBuilder.Append(Environment.NewLine);
            stringBuilder.Append(expression);
            stringBuilder.Append(Environment.NewLine);
        }
    }
}