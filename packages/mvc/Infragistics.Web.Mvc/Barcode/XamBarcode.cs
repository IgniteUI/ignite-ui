using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using System.Web.Mvc;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	///<summary>
	///wrapper around XamBarcodeModel class
	///</summary>
	public abstract partial class XamBarcode<T, M, A>
		where T : class
		where M : XamBarcodeModel, new()
		where A : XamBarcode<T, M, A>
	{
        /// <summary>
        /// The model in which to store the barcode.
        /// </summary>
        protected M _model = new M();

        /// <summary>
        /// The model in which to store the barcode.
        /// </summary>
        public M Model { get { return _model; } }

        /// <summary>
        /// Sets the ID of the barcode container.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <returns>self</returns>
        public A ID(string id)
        {
            this.Model.ID = id;
            return (A)this;
        }

        /// <summary>
        /// Set HtmlAttributes to the HTML div element
        /// </summary>
        /// <param name="htmlAttributes">Dictionary of HTML attributes</param>
        /// <returns></returns>
        public A HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return (A)this;
        }

        /// <summary>
        /// Sets the width of the barcode container.
        /// </summary>
        /// <param name="width">The width.</param>
        /// <returns>self</returns>
        public A Width(string width)
        {
            this.Model.Width = width;
            return (A)this;
        }

        /// <summary>
        /// Sets the height of the barcode container.
        /// </summary>
        /// <param name="height">The height.</param>
        /// <returns>self</returns>
        public A Height(string height)
        {
            this.Model.Height = height;
            return (A)this;
        }
	}
}
