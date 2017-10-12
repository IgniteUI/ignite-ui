using Microsoft.AspNetCore.Mvc.Rendering;

namespace Infragistics.Web.Mvc
{
    ///<summary>
    ///class describing q r code barcode object.
    ///</summary>
    public partial class QRCodeBarcodeModel
         : XamGridBarcodeModel
    {
        #region Constructors
        /// <summary>
        /// 
        /// </summary>
        public QRCodeBarcodeModel()
        {

        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="htmlHelper"></param>
        public QRCodeBarcodeModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }
        #endregion
    }
}
