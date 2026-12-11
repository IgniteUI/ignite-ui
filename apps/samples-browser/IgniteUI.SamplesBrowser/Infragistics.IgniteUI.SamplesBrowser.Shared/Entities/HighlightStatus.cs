using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public static class HighlightStatus
    {
        private const string NEW = "new";
        private const string UPDATED = "updated";
        private const string CTP = "ctp";
        private const string NEW_CSS_CLASS = "igsb-status-new";
        private const string UPDATED_CSS_CLASS = "igsb-status-upd";
        private const string CTP_CSS_CLASS = "igsb-status-ctp";

        public static readonly HighlightStatusValue None = HighlightStatusValue.None;
        public static readonly HighlightStatusValue New = HighlightStatusValue.New;
        public static readonly HighlightStatusValue Updated = HighlightStatusValue.Updated;
        public static readonly HighlightStatusValue Ctp = HighlightStatusValue.Ctp;

        public static HighlightStatusValue Parse(string stringToParse)
        {
            HighlightStatusValue status = HighlightStatusValue.None;
            string parseString = stringToParse.ToLower();

            if (parseString == NEW)
                status = HighlightStatusValue.New;
            if (parseString == UPDATED)
                status = HighlightStatusValue.Updated;
            if (parseString == CTP)
                status = HighlightStatusValue.Ctp;

            return status;
        }

        public static string CssClass(HighlightStatusValue status)
        {
            string cssClass = "";

            switch (status)
            {
                case HighlightStatusValue.New:
                    cssClass = NEW_CSS_CLASS;
                    break;
                case HighlightStatusValue.Updated:
                    cssClass = UPDATED_CSS_CLASS;
                    break;
                case HighlightStatusValue.Ctp:
                    cssClass = NEW_CSS_CLASS;
                    break;
                default:
                    break;
            }
            return cssClass;
        }

        public static string ToString(HighlightStatusValue status, IResourceStrings resources)
        {
            string value = "";
            switch (status)
            {
                case HighlightStatusValue.New:
                    value = resources.StatusNew;
                    break;
                case HighlightStatusValue.Updated:
                    value = resources.StatusUpdated;
                    break;
                case HighlightStatusValue.Ctp:
                    value = resources.StatusNew;
                    break;
                default:
                    break;
            }
            return value;
        }
    }
}
