using Microsoft.AspNetCore.Mvc.Rendering;

namespace Infragistics.Web.Mvc
{
    ///<summary>
    ///class describing xam grid barcode object.
    ///</summary>
    public abstract partial class XamGridBarcodeModel :
        XamBarcodeModel
    {
        #region Constructors
        /// <summary>
        /// 
        /// </summary>
        public XamGridBarcodeModel()
        {

        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="htmlHelper"></param>
        public XamGridBarcodeModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }
        #endregion
    }
}
