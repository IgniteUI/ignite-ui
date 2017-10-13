using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.Hiding
{
    public class HidingLocale :ModelBase
    {
        /// <summary>
        ///Column chooser caption text
        /// </summary>
        public string ColumnChooserCaptionText
        {
            get { return GetString("columnChooserCaptionText"); }
            set { SetString("columnChooserCaptionText", value); }
        }
        /// <summary>
        ///Column chooser display text
        /// </summary>
        public string ColumnChooserDisplayText
        {
            get { return GetString("columnChooserDisplayText"); }
            set { SetString("columnChooserDisplayText", value); }
        }
        /// <summary>
        ///Hiden column indicator tooltip text
        /// </summary>
        public string HiddenColumnIndicatorTooltipText
        {
            get { return GetString("hiddenColumnIndicatorTooltipText"); }
            set { SetString("hiddenColumnIndicatorTooltipText", value); }
        }
        /// <summary>
        ///Column hide text
        /// </summary>
        public string ColumnHideText
        {
            get { return GetString("ColumnHideText"); }
            set { SetString("ColumnHideText", value); }
        }
        /// <summary>
        ///Column chooser show text
        /// </summary>
        public string ColumnChooserShowText
        {
            get { return GetString("columnChooserShowText"); }
            set { SetString("columnChooserShowText", value); }
        }
        /// <summary>
        ///Column chooser hide text
        /// </summary>
        public string ColumnChooserHideText
        {
            get { return GetString("columnChooserHideText"); }
            set { SetString("columnChooserHideText", value); }
        }
        /// <summary>
        ///Column chooser "Reset" button label
        /// </summary>
        public string ColumnChooserResetButtonLabel
        {
            get { return GetString("columnChooserResetButtonLabel"); }
            set { SetString("columnChooserResetButtonLabel", value); }
        }
        /// <summary>
        ///Column chooser "Apply" button text
        /// </summary>
        public string ColumnChooserButtonApplyText
        {
            get { return GetString("columnChooserButtonApplyText"); }
            set { SetString("columnChooserButtonApplyText", value); }
        }
        /// <summary>
        ///Column chooser "Apply" button text
        /// </summary>
        public string ColumnChooserButtonCancelText
        {
            get { return GetString("columnChooserButtonCancelText"); }
            set { SetString("columnChooserButtonCancelText", value); }
        }
    }
}