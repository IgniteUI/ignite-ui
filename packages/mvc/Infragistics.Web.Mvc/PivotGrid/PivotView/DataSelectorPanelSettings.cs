using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    ///  Model containing the settings for the panel containing the igPivotDataSelector inside the igPivotView.
    /// </summary>
    public class DataSelectorPanelSettings : PivotPanelSettingsBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public DataSelectorPanelSettings()
        {
        }
        #endregion //Constructor

        #region Public Properties

        /// <summary>
        /// Gets or sets the location of the panel containing the igPivotDataSelector.
        /// </summary>
        public PivotPanelLocation? Location
        {
            get { return GetStringEnum<PivotPanelLocation>("location"); }
            set { SetStringEnum("location", value); }
        }
        #endregion //Public Properties
    }
}