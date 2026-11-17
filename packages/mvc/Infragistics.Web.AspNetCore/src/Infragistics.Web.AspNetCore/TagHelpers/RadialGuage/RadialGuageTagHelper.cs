using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.RadialGuage
{
    [HtmlTargetElement(Constants.RadialGuageTagHelper.ElementName)]
    [RestrictChildren(Constants.RadialGuageRangesTagHelper.ElementName)]
    public class RadialGuageTagHelper : RadialGaugeModel
    {
        public RadialGuageTagHelper(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {
            
        }

        private string _formatLabel;

        /// <summary>
        /// Event which is raised when a label of the gauge is formatted.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to gauge widget.<br></br>
        /// Use ui.actualMinimumValue to obtain the mimimum value of gauge scale.<br></br>
        /// Use ui.actualMaximumValue to obtain the maximum value of gauge scale.<br></br>
        /// Use ui.startAngle to obtain the starting angle of gauge scale.
        /// Use ui.endAngle to obtain the ending angle of gauge scale.<br></br>
        /// Use ui.angle to obtain the angle on the gauge scale at which the label will be located.<br></br>
        /// Use ui.value to obtain the value on the gauge scale associated with the label.<br></br>
        /// Use ui.label to obtain the string value of the label.
        /// </summary>
        [HtmlAttributeName(Constants.RadialGuageTagHelper.FormatLabelEventAttributeName)]
        public string FormatLabel
        {
            get
            {
                return _formatLabel;
            }
            set
            {
                _formatLabel = value;
                ClientEvents.Add(RadialGaugeClientEvents.FormatLabel, _formatLabel);
            }
        }

        private string _alignLabel;

        /// <summary>
        /// Event which is raised when a label of the gauge is aligned along the scale.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to gauge widget.<br></br>
        /// Use ui.actualMinimumValue to obtain the mimimum value of gauge scale.<br></br>
        /// Use ui.actualMaximumValue to obtain the maximum value of gauge scale.<br></br>
        /// Use ui.startAngle to obtain the starting angle of gauge scale.
        /// Use ui.endAngle to obtain the ending angle of gauge scale.<br></br>
        /// Use ui.angle to obtain the angle on the gauge scale at which the label will be located.<br></br>
        /// Use ui.value to obtain the value on the gauge scale associated with the label.<br></br>
        /// Use ui.label to obtain the string value of the label.
        /// Use ui.width to obtain the width of the label.<br></br>
        /// Use ui.height to obtain the height of the label.<br></br>
        /// Use ui.offsetX to obtain the X offset of the label on the gauge scale.<br></br>
        /// Use ui.offsetY to obtain the Y offset of the label on the gauge scale.
        /// </summary>
        [HtmlAttributeName(Constants.RadialGuageTagHelper.AlignLabelEventAttributeName)]
        public string AlignLabel
        {
            get
            {
                return _alignLabel;
            }
            set
            {
                _alignLabel = value;
                ClientEvents.Add(RadialGaugeClientEvents.AlignLabel, _alignLabel);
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

            context.Items.Add<RadialGuageTagHelper>(this);

            await output.GetChildContentAsync();

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new RadialGaugeRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
