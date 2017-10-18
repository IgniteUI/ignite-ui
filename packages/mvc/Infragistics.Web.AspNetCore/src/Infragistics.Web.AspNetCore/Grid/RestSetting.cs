using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    #region ColumnSetting
    /// <summary>
    /// Base class for rest setting
    /// </summary>
    public class RestSetting : ModelBase
    {
        #region Constructor
        /// <summary>
        /// creates a new column setting with default values
        /// </summary>
        public RestSetting()
        {

        }
        #endregion //Constructor

        #region Properties
        /// <summary>
        /// settings for create requests
        /// </summary>
        [HtmlAttributeNotBound]
        public RestVerbSetting Create
        {
            get { return GetModel<RestVerbSetting>("create"); }
            set { SetModel<RestVerbSetting>("create", value); }
        }
        /// <summary>
        /// settings for update requests
        /// </summary>
        [HtmlAttributeNotBound]
        public RestVerbSetting Update
        {
            get { return GetModel<RestVerbSetting>("update"); }
            set { SetModel<RestVerbSetting>("update", value); }
        }
        /// <summary>
        /// settings for remove requests
        /// </summary>
        [HtmlAttributeNotBound]
        public RestVerbSetting Remove
        {
            get { return GetModel<RestVerbSetting>("remove"); }
            set { SetModel<RestVerbSetting>("remove", value); }
        }
        /// <summary>
        /// specifies whether the ids of the removed resources are send through the request URI
        /// </summary>
        public bool? EncodeRemoveInRequestUri
        {
            get { return GetBool("encodeRemoveInRequestUri"); }
            set { SetBool("encodeRemoveInRequestUri", value); }
        }
        /// <summary>
        /// specifies a custom function to serialize content sent to the server
        /// it should accept a single object or an array of objects and return a string
        /// </summary>
        public string ContentSerializer
        {
            get { return GetString("contentSerializer"); }
            set { SetString("contentSerializer", value); }
        }
        /// <summary>
        /// specifies the content Type of the request
        /// </summary>
        public string ContentType
        {
            get { return GetString("contentType"); }
            set { SetString("contentType", value); }
        }
        #endregion // Properties
    }
    #endregion // RestSetting
}