using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Barcode
{
    [HtmlTargetElement(Constants.QrBarcodeTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class QrBarcodeTagHelper : QRCodeBarcodeModel
    {
        public QrBarcodeTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }

        private string _errorMessageDisplaying;

        /// <summary>
        /// Event which is raised when an error has happened.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to barcode widget.<br></br>
        /// Use ui.errorMessage to obtain the error message.
        /// </summary>
        [HtmlAttributeName(Constants.QrBarcodeTagHelper.ErrorMessageDisplayingEventAttributeName)]
        public string ErrorMessageDisplaying
        {
            get
            {
                return _errorMessageDisplaying;
            }
            set
            {
                _errorMessageDisplaying = value;
                ClientEvents.Add(BarcodeClientEvents.ErrorMessageDisplaying, _errorMessageDisplaying);
            }
        }

        private string _dataChanged;

        /// <summary>
        /// Event which is raised when the data has changed.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to barcode widget.<br></br>
        /// Use ui.newData to obtain the new data.
        /// </summary>
        [HtmlAttributeName(Constants.QrBarcodeTagHelper.DataChangedEventAttributeName)]
        public string DataChanged
        {
            get
            {
                return _dataChanged;
            }
            set
            {
                _dataChanged = value;
                ClientEvents.Add(BarcodeClientEvents.DataChanged, _dataChanged);
            }
        }

        public override void Process(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            this.ContextualizeViewContext();

                        this.HtmlAttributes = this.GetCustomAttributes(output);
            
            var renderer = new QRCodeBarcodeRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
