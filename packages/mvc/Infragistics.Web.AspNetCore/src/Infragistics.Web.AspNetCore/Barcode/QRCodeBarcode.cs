#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.Rendering;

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

        private IHtmlHelper _helper;

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="T:DataChart"/> class.
        /// </summary>
        /// <param name="helper">The helper.</param>
        public QRCodeBarcode(IHtmlHelper helper)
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
        public HtmlString Render()
        {
            return new HtmlString(new QRCodeBarcodeRenderer(this._helper, this.Model).Render());
        }

        #endregion
	}
}
