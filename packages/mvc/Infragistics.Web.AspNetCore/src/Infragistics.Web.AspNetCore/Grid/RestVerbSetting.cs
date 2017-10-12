using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    #region ColumnSetting
    /// <summary>
    /// Base class for rest verb setting
    /// </summary>
    public class RestVerbSetting : ModelBase
    {
        #region Constructor
        /// <summary>
        /// creates a new column setting with default values
        /// </summary>
        public RestVerbSetting()
        {

        }
        #endregion //Constructor

        #region Properties
        /// <summary>
        /// specifies a remote URL to which requests will be sent for both
        /// batch and non-batch operations
        /// </summary>
        public string Url
        {
            get { return GetString("url"); }
            set { SetString("url", value); }
        }

        /// <summary>
        /// specifies a remote URL template
        /// use ${id} in place of the resource id
		/// use ${parentId1}, ${parentId2}, ${parentId3}, etc. to create remote URL templates 
		/// for hierarchical data sources
        /// </summary>
        public string Template
        {
            get { return GetString("template"); }
            set { SetString("template", value); }
        }

        /// <summary>
        /// specifies whether requests will be sent in batches
        /// </summary>
        public bool? Batch
        {
            get { return GetBool("batch"); }
            set { SetBool("batch", value); }
        }
        #endregion // Properties
    }
    #endregion // RestVerbSetting
}
