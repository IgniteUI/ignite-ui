using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.LinearGauge
{
    [HtmlTargetElement(Constants.LinearGuageTagHelper.ElementName)]
    [RestrictChildren(Constants.LinearGraphRangesTagHelper.ElementName)]
    public class LinearGuageTagHelper : LinearGaugeModel
    {
        public LinearGuageTagHelper(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {
            
        }

        private string _formatLabel;

        /// <summary>
        /// Event which is raised when a label of the linear gauge is formatted.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to linear gauge widget.<br></br>
        /// Use ui.actualMinimumValue to obtain the mimimum value of linear gauge scale.<br></br>
        /// Use ui.actualMaximumValue to obtain the maximum value of linear gauge scale.<br></br>
        /// Use ui.value to obtain the value on the linear gauge scale associated with the label.<br></br>
        /// Use ui.label to obtain the string value of the label.
        /// </summary>
        [HtmlAttributeName(Constants.LinearGuageTagHelper.FormatLabelEventAttributeName)]
        public string FormatLabel
        {
            get
            {
                return _formatLabel;
            }
            set
            {
                _formatLabel = value;
                ClientEvents.Add(LinearGaugeClientEvents.FormatLabel, _formatLabel);
            }
        }

        private string _alignLabel;

        /// <summary>
        /// Event which is raised when a label of the linear gauge is aligned along the scale.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to linear gauge widget.<br></br>
        /// Use ui.actualMinimumValue to obtain the mimimum value of linear gauge scale.<br></br>
        /// Use ui.actualMaximumValue to obtain the maximum value of linear gauge scale.<br></br>
        /// Use ui.value to obtain the value on the linear gauge scale associated with the label.<br></br>
        /// Use ui.label to obtain the string value of the label.
        /// Use ui.width to obtain the width of the label.<br></br>
        /// Use ui.height to obtain the height of the label.<br></br>
        /// Use ui.offsetX to obtain the X offset of the label on the linear gauge scale.<br></br>
        /// Use ui.offsetY to obtain the Y offset of the label on the linear gauge scale.
        /// </summary>
        [HtmlAttributeName(Constants.LinearGuageTagHelper.AlignLabelEventAttributeName)]
        public string AlignLabel
        {
            get
            {
                return _alignLabel;
            }
            set
            {
                _alignLabel = value;
                ClientEvents.Add(LinearGaugeClientEvents.AlignLabel, _alignLabel);
            }
        }

        public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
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

            context.Items.Add<LinearGuageTagHelper>(this);

            await output.GetChildContentAsync();

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new LinearGaugeRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
