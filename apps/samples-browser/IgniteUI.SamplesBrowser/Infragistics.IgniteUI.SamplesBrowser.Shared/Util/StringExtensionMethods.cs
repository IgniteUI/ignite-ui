using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Util
{
    public static class StringExtensionMethods
    {
        private const string CARRIAGE_RETURN = "\r\n";

        public static string CleanLeadingSpaces(this string thisString)
        {
            if (thisString == null)
                return thisString;

            List<char> whitespaces = new List<char>();
            foreach (Char character in thisString.ToCharArray())
            {
                if (char.IsWhiteSpace(character))
                    whitespaces.Add(character);
                else
                    break;
            }
            thisString = thisString.TrimStart(whitespaces.ToArray());
            thisString = thisString.Replace(CARRIAGE_RETURN + string.Join("", whitespaces), CARRIAGE_RETURN);
            return thisString;
        }

        public static string CleanLeadingCarriageReturns(this string thisString)
        {
            if (thisString == null)
                return thisString;

            if (thisString.StartsWith(CARRIAGE_RETURN))
            {
                thisString = thisString.TrimStart(CARRIAGE_RETURN.ToCharArray());
                thisString = CleanLeadingCarriageReturns(thisString);
            }
            return thisString;
        }

        public static string CleanTrailingCarriageReturnsAndSpaces(this string thisString)
        {
            if (thisString == null)
                return thisString;

            if (thisString.EndsWith(CARRIAGE_RETURN))
            {
                thisString = thisString.TrimEnd(CARRIAGE_RETURN.ToCharArray());
                thisString = thisString.CleanTrailingCarriageReturnsAndSpaces();
            }
            if (thisString.EndsWith(" "))
            {
                thisString = thisString.TrimEnd(" ".ToCharArray());
                thisString = thisString.CleanTrailingCarriageReturnsAndSpaces();
            }
            return thisString;
        }

        public static string CamelCaseHyphens(this string thisString)
        {
            if (thisString == null)
                return thisString;

            string[] parts = thisString.Split("-".ToCharArray());
            StringBuilder sb = new StringBuilder(parts[0].ToLower());
            string part;

            for (int i = 1; i < parts.Length; i++)
            {
                part = parts[i].ToLower();
                if (part.Length == 0)
                    continue;
                // Only the first letter: Replace upper-cased every occurrence of it ("load-on-demand" was "LoadOnDemanD").
                sb.Append(char.ToUpper(part[0])).Append(part, 1, part.Length - 1);
            }

            return sb.ToString();
        }
    }
}
