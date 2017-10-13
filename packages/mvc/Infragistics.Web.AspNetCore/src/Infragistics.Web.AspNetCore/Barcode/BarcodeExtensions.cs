#region usings
using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;

#endregion

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// HTML Helper extension methods 
    /// </summary>
#if MOBILE
	public partial class InfragisticsMobileSuite<TModel>
#else
    public partial class InfragisticsSuite<TModel>
	#endif
	{
		#region Private Methods
		/// <summary>
		/// Setup main properties of the barcode
		/// </summary>
		/// <param name="QRCodeBarcodeModel">The barcode model</param>
		/// <returns></returns>
		private HtmlString SetupQRCodeBarcode(QRCodeBarcodeModel QRCodeBarcodeModel)
		{
			QRCodeBarcodeRenderer renderer = new QRCodeBarcodeRenderer(this.Helper, QRCodeBarcodeModel);
			return new HtmlString(renderer.Render());
		}
		#endregion

		#region HtmlString helpers
		/// <summary>
		/// Accepts a model class and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id">Id of the barcode model</param>
		/// <param name="QRCodeBarcode">The barcode model</param>
		/// <returns></returns>
		public HtmlString QRCodeBarcode(string id, QRCodeBarcodeModel QRCodeBarcode)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (QRCodeBarcode == null)
				throw new System.ArgumentNullException("QRCodeBarcodeModel");
			
			QRCodeBarcode.ID = id;
			return SetupQRCodeBarcode(QRCodeBarcode);
		}

		/// <summary>
		/// Accepts a model class and a dictionary of HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="QRCodeBarcode">The barcode model</param>
        /// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns></returns>
		public HtmlString QRCodeBarcode(QRCodeBarcodeModel QRCodeBarcode, IDictionary<string, object> htmlAttributes)
		{
			if (QRCodeBarcode == null)
				throw new System.ArgumentNullException("QRCodeBarcodeModel");

			QRCodeBarcode.HtmlAttributes = htmlAttributes;
			return this.SetupQRCodeBarcode(QRCodeBarcode);
		}

		/// <summary>
		/// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="QRCodeBarcode">The barcode model</param>
        /// <param name="htmlAttributes">HTML attributes</param>
		/// <returns></returns>
		public HtmlString QRCodeBarcode(QRCodeBarcodeModel QRCodeBarcode, object htmlAttributes)
		{
			if (QRCodeBarcode == null)
				throw new System.ArgumentNullException("QRCodeBarcodeModel");

			QRCodeBarcode.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
			return this.SetupQRCodeBarcode(QRCodeBarcode);
		}

		/// <summary>
		/// Accepts a model class, id and dictionary of HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="id">Id of the barcode model</param>
        /// <param name="QRCodeBarcode">The barcode model</param>
        /// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns></returns>
		public HtmlString QRCodeBarcode(string id, QRCodeBarcodeModel QRCodeBarcode, IDictionary<string, object> htmlAttributes)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (QRCodeBarcode == null)
				throw new System.ArgumentNullException("QRCodeBarcodeModel");

			QRCodeBarcode.ID = id;
			QRCodeBarcode.HtmlAttributes = htmlAttributes;
			return this.SetupQRCodeBarcode(QRCodeBarcode);
		}

		/// <summary>
		/// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="id">Id of the barcode model</param>
        /// <param name="QRCodeBarcode">The barcode model</param>
        /// <param name="htmlAttributes">HTML attributes</param>
		/// <returns></returns>
		public HtmlString QRCodeBarcode(string id, QRCodeBarcodeModel QRCodeBarcode, object htmlAttributes)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (QRCodeBarcode == null)
				throw new System.ArgumentNullException("QRCodeBarcodeModel");

			QRCodeBarcode.ID = id;
			QRCodeBarcode.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
			return this.SetupQRCodeBarcode(QRCodeBarcode);
		}
		#endregion

		#region QRCodeBarcode<T> helpers
		/// <summary>
		/// Creates a barcode using a fluent interface.
		/// </summary>
		/// <typeparam name="T">QRCodeBarcode</typeparam>
		/// <returns>The barcode wrapper.</returns>
		public QRCodeBarcode<T> QRCodeBarcode<T>()
			 where T : class
		{
			return new QRCodeBarcode<T>(this.Helper);
		}
        		
        /// <summary>
		/// Creates a barcode using a fluent interface.
		/// </summary>
		/// <typeparam name="T">QRCodeBarcode</typeparam>
		/// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns>The barcode wrapper.</returns>
		public QRCodeBarcode<T> QRCodeBarcode<T>(IDictionary<string, object> htmlAttributes)
			 where T : class
		{
			return new QRCodeBarcode<T>(this.Helper).HtmlAttributes(htmlAttributes);
		}

		/// <summary>
		/// Creates a barcode using a fluent interface.
		/// </summary>
		/// <typeparam name="T">QRCodeBarcode</typeparam>
        /// <param name="htmlAttributes">HTML attributes</param>
		/// <returns>The data chart wrapper.</returns>
		public QRCodeBarcode<T> QRCodeBarcode<T>(object htmlAttributes)
			 where T : class
		{
			return new QRCodeBarcode<T>(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
		}


        /// <summary>
        /// Creates a barcode using a fluent interface.
        /// </summary>
        /// <returns>The barcode wrapper.</returns>
        public QRCodeBarcode<object> QRCodeBarcode()
        {
            return new QRCodeBarcode<object>(this.Helper);
        }

        /// <summary>
        /// Creates a barcode using a fluent interface.
        /// </summary>
        /// <param name="htmlAttributes">Dictionary of HTML attributes</param>
        /// <returns>The barcode wrapper.</returns>
        public QRCodeBarcode<object> QRCodeBarcode(IDictionary<string, object> htmlAttributes)
            
        {
            return new QRCodeBarcode<object>(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a barcode using a fluent interface.
        /// </summary>
        /// <param name="htmlAttributes">HTML attributes</param>
        /// <returns>The data chart wrapper.</returns>
        public QRCodeBarcode<object> QRCodeBarcode(object htmlAttributes)
        {
            return new QRCodeBarcode<object>(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
        }
        

		#endregion
	}
}