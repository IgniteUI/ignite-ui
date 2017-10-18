using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// 
    /// </summary>
    public class TreeGridDataSourceSettings : ModelBase
    {
        #region Constructor		
        /// <summary>
        /// Initializes a new instance of the <see cref="TreeGridDataSourceSettings"/> class.
        /// </summary>
        public TreeGridDataSourceSettings()
        {
            // M.H. 19 June 2015 Fix for bug 201454: When remote paging is enabled the  InitialExpandDepth option is not taken into account
            this.PropertyExpanded = TreeGridModel.PROPERTY_EXPANDED_KEY;
            this.PropertyDataLevel = TreeGridModel.PROPERTY_DATA_LEVEL_KEY;
        }
        #endregion
        #region Properties		
        /// <summary>
        /// Gets or sets the property expanded.
        /// </summary>
        /// <value>
        /// The property expanded.
        /// </value>
        public string PropertyExpanded
        {
            get { return GetString("propertyExpanded"); }
            set { SetString("propertyExpanded", value); }
        }
        /// <summary>
        /// Gets or sets the property data level.
        /// </summary>
        /// <value>
        /// The property data level.
        /// </value>
        public string PropertyDataLevel
        {
            get { return GetString("propertyDataLevel"); }
            set { SetString("propertyDataLevel", value); }
        }
        /// <summary>
        /// Gets or sets the initial flat data view.
        /// </summary>
        /// <value>
        /// The initial flat data view.
        /// </value>
        public bool? InitialFlatDataView
        {
            get { return GetBool("initialFlatDataView"); }
            set { SetBool("initialFlatDataView", value); }
        }

        #endregion
    }
}