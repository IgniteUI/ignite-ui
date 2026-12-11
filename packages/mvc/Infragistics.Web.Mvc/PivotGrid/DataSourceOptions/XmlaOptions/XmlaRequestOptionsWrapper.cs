using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="XmlaRequestOptions"/> model.
    /// </summary>
    public class XmlaRequestOptionsWrapper
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public XmlaRequestOptions Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public XmlaRequestOptionsWrapper(XmlaRequestOptions model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// Sets the XMLA request options model <see cref="XmlaRequestOptions.WithCredentials"/>
        /// </summary>
        /// <param name="withCredentials"></param>
        /// <returns>self</returns>
        public XmlaRequestOptionsWrapper WithCredentials(bool withCredentials)
        {
            this.Model.WithCredentials = withCredentials;
            return this;
        }

        /// <summary>
        /// Sets the XMLA request options model <see cref="XmlaRequestOptions.BeforeSend"/>
        /// </summary>
        /// <param name="beforeSend"></param>
        /// <returns>self</returns>
        public XmlaRequestOptionsWrapper BeforeSend(string beforeSend)
        {
            this.Model.BeforeSend = beforeSend;
            return this;
        }
        #endregion //Setters (Chaining)
    }
}