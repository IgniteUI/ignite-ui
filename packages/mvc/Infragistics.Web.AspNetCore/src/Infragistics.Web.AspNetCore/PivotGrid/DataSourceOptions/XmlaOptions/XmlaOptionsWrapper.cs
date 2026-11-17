using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="XmlaOptions"/> model.
    /// </summary>
    public class XmlaOptionsWrapper
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public XmlaOptions Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public XmlaOptionsWrapper(XmlaOptions model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// Sets the XMLA options model <see cref="XmlaOptions.ServerUrl"/>
        /// </summary>
        /// <param name="serverUrl"></param>
        /// <returns>self</returns>
        public XmlaOptionsWrapper ServerUrl(string serverUrl)
        {
            this.Model.ServerUrl = serverUrl;
            return this;
        }

        /// <summary>
        /// Sets the XMLA options model <see cref="XmlaOptions.IsRemote"/>
        /// </summary>
        /// <param name="isRemote"></param>
        /// <returns>self</returns>
        public XmlaOptionsWrapper IsRemote(bool isRemote)
        {
            this.Model.IsRemote = isRemote;
            return this;
        }


        /// <summary>
        /// Sets the XMLA options model <see cref="XmlaOptions.Catalog"/>
        /// </summary>
        /// <param name="catalog"></param>
        /// <returns>self</returns>
        public XmlaOptionsWrapper Catalog(string catalog)
        {
            this.Model.Catalog = catalog;
            return this;
        }

        /// <summary>
        /// Sets the XMLA options model <see cref="XmlaOptions.Cube"/>
        /// </summary>
        /// <param name="cube"></param>
        /// <returns>self</returns>
        public XmlaOptionsWrapper Cube(string cube)
        {
            this.Model.Cube = cube;
            return this;
        }

        /// <summary>
        /// Sets the XMLA options model <see cref="XmlaOptions.MeasureGroup"/>
        /// </summary>
        /// <param name="measureGroup"></param>
        /// <returns>self</returns>
        public XmlaOptionsWrapper MeasureGroup(string measureGroup)
        {
            this.Model.MeasureGroup = measureGroup;
            return this;
        }

        /// <summary>
        /// Sets the XMLA options model <see cref="XmlaOptions.RequestOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public XmlaOptionsWrapper RequestOptions(Action<XmlaRequestOptionsWrapper> wrapperAction)
        {
            XmlaRequestOptionsWrapper wrapper = new XmlaRequestOptionsWrapper(this.Model.RequestOptions);
            wrapperAction(wrapper);
            return this;
        }

        /// <summary>
        /// Sets the XMLA options model <see cref="XmlaOptions.EnableResultCache"/>
        /// </summary>
        /// <param name="enableResultCache"></param>
        /// <returns>self</returns>
        public XmlaOptionsWrapper SupportResultCache(bool enableResultCache)
        {
            this.Model.EnableResultCache = enableResultCache;
            return this;
        }

        /// <summary>
        /// Sets the XMLA options model <see cref="XmlaOptions.DiscoverProperties"/>
        /// </summary>
        /// <param name="discoverProperties"></param>
        /// <returns>self</returns>
        public XmlaOptionsWrapper DiscoverProperties(Dictionary<string, object> discoverProperties)
        {
            this.Model.DiscoverProperties = discoverProperties;
            return this;
        }

        /// <summary>
        /// Sets the XMLA options model <see cref="XmlaOptions.ExecuteProperties"/>
        /// </summary>
        /// <param name="executeProperties"></param>
        /// <returns>self</returns>
        public XmlaOptionsWrapper ExecuteProperties(Dictionary<string, object> executeProperties)
        {
            this.Model.ExecuteProperties = executeProperties;
            return this;
        }

        /// <summary>
        /// Sets the XMLA options model <see cref="XmlaOptions.MdxSettings"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public XmlaOptionsWrapper MdxSettings(Action<MdxSettingsWrapper> wrapperAction)
        {
            MdxSettingsWrapper wrapper = new MdxSettingsWrapper(this.Model.MdxSettings);
            wrapperAction(wrapper);
            return this;
        }
        #endregion //Setters (Chaining)
    }
}