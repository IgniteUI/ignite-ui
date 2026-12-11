using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Sparkline
{
    [HtmlTargetElement(Constants.SparklineTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class SparklineTagHelper : SparklineModel
    {
        public SparklineTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }

        private string _dataBinding;

        /// <summary>
        /// Event which is raised before data binding.<br></br>
        /// Return false in order to cancel data binding.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to chart widget.<br></br>
        /// Use ui.dataSource to obtain reference to instance of $.ig.DataSource.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.SparklineTagHelper.DataBindingEventAttributeName)]
        public string DataBinding
        {
            get
            {
                return _dataBinding;
            }
            set
            {
                _dataBinding = value;
                ClientEvents.Add(SparklineClientEvents.DataBinding, _dataBinding);
            }
        }
        private string _dataBound;

        /// <summary>
        /// Event which is raised after data binding.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to chart widget.<br></br>
        /// Use ui.data to obtain reference to array actual data which is displayed by chart.<br></br>
        /// Use ui.dataSource to obtain reference to instance of $.ig.DataSource.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.SparklineTagHelper.DataBoundEventAttributeName)]
        public string DataBound
        {
            get
            {
                return _dataBound;
            }
            set
            {
                _dataBound = value;
                ClientEvents.Add(SparklineClientEvents.DataBound, _dataBound);
            }
        }
        private string _updateTooltip;

        /// <summary>
        /// Event which is raised before tooltip is updated.<br></br>
        /// Return false in order to cancel updating and hide tooltip.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to obtain reference to chart widget.<br></br>
        /// Use ui.text to obtain html of tooltip. Value of that member can be modified. If modified value is null or empty string, then current content of tooltip keeps old value.<br></br>
        /// Use ui.item to obtain reference to item. Value of that member can be modified or replaced by custom item.<br></br>
        /// Use ui.x to obtain left position of tooltip in pixels relative to widget. Value of that member can be modified.<br></br>
        /// Use ui.y to obtain top position of tooltip in pixels relative to widget. Value of that member can be modified.<br></br>
        /// Use ui.element to obtain reference to jquery object which represents tooltip. Value of that member can be replaced by custom element.
        /// </summary>
        [HtmlAttributeName(Constants.SparklineTagHelper.UpdateTooltipEventAttributeName)]
        public string UpdateTooltip
        {
            get
            {
                return _updateTooltip;
            }
            set
            {
                _updateTooltip = value;
                ClientEvents.Add(SparklineClientEvents.UpdateTooltip, _updateTooltip);
            }
        }
        private string _hideTooltip;

        /// <summary>
        /// Event which is raised before tooltip is hidden.<br></br>
        ///Return false in order to cancel hiding and keep tooltip visible.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to obtain reference to chart widget.<br></br>
        /// Use ui.item to obtain reference to item.<br></br>
        /// Use ui.element to obtain reference to jquery object which represents tooltip or value of ui.element from last updateTooltip event. Value of that member can be replaced by custom element.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.SparklineTagHelper.HideTooltipEventAttributeName)]
        public string HideTooltip
        {
            get
            {
                return _hideTooltip;
            }
            set
            {
                _hideTooltip = value;
                ClientEvents.Add(SparklineClientEvents.HideTooltip, _hideTooltip);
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

            var renderer = new SparklineRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            this.DataBind();
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
