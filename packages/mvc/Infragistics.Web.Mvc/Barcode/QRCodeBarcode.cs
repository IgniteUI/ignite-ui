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
	///wrapper around QRCodeBarcodeModel class
	///</summary>
	public partial class QRCodeBarcode<T>
		: XamGridBarcode<T, QRCodeBarcodeModel, QRCodeBarcode<T>>
		where T : class
	{
        #region Members

        private HtmlHelper _helper;

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="T:DataChart"/> class.
        /// </summary>
        /// <param name="helper">The helper.</param>
        public QRCodeBarcode(HtmlHelper helper)
            : base()
        {
            this._helper = helper;
        }

        #endregion

        #region Public Methods

        /// <summary>
        /// Render the chart widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>Html String</returns>
        public MvcHtmlString Render()
        {
            return MvcHtmlString.Create(new QRCodeBarcodeRenderer(this._helper, this.Model).Render());
        }

        #endregion
	}
}
