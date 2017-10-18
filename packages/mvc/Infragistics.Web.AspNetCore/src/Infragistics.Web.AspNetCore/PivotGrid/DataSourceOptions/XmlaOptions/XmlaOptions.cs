using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for XmlaDataSource.
    /// </summary>
    public class XmlaOptions : ModelBase
    {
        #region Constructor
        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaOptions" /> class.
        /// </summary>
        public XmlaOptions()
        {
        }
        #endregion //Constructor

        #region Public Properties

        /// <summary>
        /// Gets/Sets if the data is to be served by a XMLA remote provider.
        /// </summary>
        public bool? IsRemote
        {
            get { return GetBool("isRemote"); }
            set { SetBool("isRemote", value); }
        }

        /// <summary>
        /// Gets or sets the server URL.
        /// </summary>
        public string ServerUrl
        {
            get { return GetString("serverUrl"); }
            set { SetString("serverUrl", value); }
        }

        /// <summary>
        /// Gets or sets the catalog name.
        /// </summary>
        public string Catalog
        {
            get { return GetString("catalog"); }
            set { SetString("catalog", value); }
        }

        /// <summary>
        /// Gets or sets the cube name.
        /// </summary>
        public string Cube
        {
            get { return GetString("cube"); }
            set { SetString("cube", value); }
        }

        /// <summary>
        /// Gets or sets the measure group name.
        /// </summary>
        public string MeasureGroup
        {
            get { return GetString("measureGroup"); }
            set { SetString("measureGroup", value); }
        }

        /// <summary>
        /// Gets or sets an object containing information about how the request to the XMLA server should be processed.
        /// </summary>
        [HtmlAttributeNotBound]
        public XmlaRequestOptions RequestOptions
        {
            get { return GetModel<XmlaRequestOptions>("requestOptions"); }
            set { SetModel("requestOptions", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the XMLA result cache is enabled.
        /// </summary>
        public bool? EnableResultCache
        {
            get { return GetBool("enableResultCache"); }
            set { SetBool("enableResultCache", value); }
        }

        /// <summary>
        /// Gets ot sets additional properties sent with every discover request.
        /// </summary>
        public Dictionary<string, object> DiscoverProperties
        {
            get;
            set;
        }

        /// <summary>
        /// Gets ot sets additional properties sent with every execute request.
        /// </summary>
        public Dictionary<string, object> ExecuteProperties
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets an object containing information about how MDX query sent to the server shoud be formed.
        /// </summary>
        [HtmlAttributeNotBound]
        public MdxSettings MdxSettings
        {
            get { return GetModel<MdxSettings>("mdxSettings"); }
            set { SetModel("mdxSettings", value); }
        }
        #endregion //Public Properties

        private void ProcessExecuteAndDiscoverProperties()
        {
            if (this.DiscoverProperties != null)
            {
                string discoverProperties = base.JsonFromModelStore(this.DiscoverProperties);
                this.SetJSLiteral("discoverProperties", discoverProperties);
            }

            if (this.ExecuteProperties != null)
            {
                string executeProperties = base.JsonFromModelStore(this.ExecuteProperties);
                this.SetJSLiteral("executeProperties", executeProperties);
            }
        }

        /// <summary>
        /// <see cref="ModelBase.JsonFromModelStore(IDictionary&lt;string, object&gt;)"/>
        /// </summary>
        /// <param name="store"></param>
        /// <returns></returns>
        protected override string JsonFromModelStore(IDictionary<string, object> store)
        {
            this.ProcessExecuteAndDiscoverProperties();
            return base.JsonFromModelStore(store);
        }
    }
}