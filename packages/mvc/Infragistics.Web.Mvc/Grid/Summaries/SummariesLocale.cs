using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.Summaries
{
    /// <summary>
    /// Class defining summary locale related options
    /// </summary>
    public class SummariesLocale : ModelBase
    {
        /// <summary>
        /// Dialog button OK text
        /// </summary>
        public string DialogButtonOKText
        {
            get { return GetString("dialogButtonOKText"); }
            set { SetString("dialogButtonOKText", value); }
        }
        /// <summary>
        /// Dialog button Cancel text
        /// </summary>
        public string DialogButtonCancelText
        {
            get { return GetString("dialogButtonCancelText"); }
            set { SetString("dialogButtonCancelText", value); }
        }
        /// <summary>
        /// Feature chooser text
        /// </summary>
        public string FeatureChooserText
        {
            get { return GetString("featureChooserText"); }
            set { SetString("featureChooserText", value); }
        }
        /// <summary>
        /// Feature chooser hide text
        /// </summary>
        public string FeatureChooserTextHide
        {
            get { return GetString("featureChooserTextHide"); }
            set { SetString("featureChooserTextHide", value); }
        }
        /// <summary>
        ///Empty cell text
        /// </summary>
        public string EmptyCellText
        {
            get { return GetString("emptyCellText"); }
            set { SetString("emptyCellText", value); }
        }
        /// <summary>
        ///Summaries header button tooltipl text
        /// </summary>
        public string SummariesHeaderButtonTooltip
        {
            get { return GetString("summariesHeaderButtonTooltip"); }
            set { SetString("summariesHeaderButtonTooltip", value); }
        }


    }
}