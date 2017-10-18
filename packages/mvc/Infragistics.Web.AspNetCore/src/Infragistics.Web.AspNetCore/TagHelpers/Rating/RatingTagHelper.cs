using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using Microsoft.AspNetCore.Mvc.ViewFeatures;

namespace Infragistics.Web.Mvc.TagHelpers.Rating
{
    [HtmlTargetElement(Constants.RatingTagHelper.ElementName)]
    [RestrictChildren(Constants.RatingVotesCSSTagHelper.ElementName, 
        Constants.RatingValidatorOptionsTagHelper.ElementName)]
    public class RatingTagHelper : RatingModel
    {
        public RatingTagHelper(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {
        }

        private string _hoverChange;

        /// <summary>
        /// Event which is raised before hover value is changed.<br></br>
        /// If application returns false, then action is canceled and hover value stays unchanged.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.value to get new value.<br></br>
        /// Use ui.oldValue to get old value.
        /// </summary>
        [HtmlAttributeName(Constants.RatingTagHelper.HoverChangeEventAttributeName)]
        public string HoverChange
        {
            get
            {
                return _hoverChange;
            }
            set
            {
                _hoverChange = value;
                ClientEvents.Add(RatingClientEvents.HoverChange, _hoverChange);
            }
        }
        private string _valueChange;

        /// <summary>
        /// Event which is raised before (selected) value is changed.<br></br>
        /// If application returns false, then action is canceled and value stays unchanged.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.value to get new value.<br></br>
        /// Use ui.oldValue to get old value.
        /// </summary>
        [HtmlAttributeName(Constants.RatingTagHelper.ValueChangeEventAttributeName)]
        public string ValueChange
        {
            get
            {
                return _valueChange;
            }
            set
            {
                _valueChange = value;
                ClientEvents.Add(RatingClientEvents.ValueChange, _valueChange);
            }
        }

        /// <summary>
        /// The model, which the rating will bound
        /// </summary>
        public ModelExpression For { get; set; }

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

            context.Items.Add<RatingTagHelper>(this);
            await output.GetChildContentAsync();

            this.HtmlAttributes = this.GetCustomAttributes(output);

            if (this.For != null)
            {
                this.AssociateWithModel();
            }

            var render = new RatingRenderer(this.HtmlHelper, this);
            
            output.TagName = string.Empty;
            output.Content.AppendHtml(render.Render());
        }

        /// <summary>
        /// Binding the the rating to the model
        /// </summary>
        private void AssociateWithModel()
        {
            double value;
            if (ConvertUtils.TryChangeType(this.For.Model, out value))
            {
                this.Value = value;
            }

            this.InputName = this.For.Name;

            var metadata = this.For.Metadata;
            InfragisticsSuite<RatingTagHelper>.AdjustForDataAnnotationsBase(this.HtmlHelper, this, metadata.DisplayName,
                false, true, false, metadata);
        }
    }
}
