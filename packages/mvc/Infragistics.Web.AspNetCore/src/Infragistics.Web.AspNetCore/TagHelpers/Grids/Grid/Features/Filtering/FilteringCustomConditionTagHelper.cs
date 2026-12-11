using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Filtering
{
    [HtmlTargetElement(Constants.FilteringCustomConditionTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class FilteringCustomConditionTagHelper : FilteringCustomCondition
    {
        /// <summary>
        /// The condition key
        /// </summary>
        public string ConditionKey { get; set; }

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

            if (this.ConditionKey == null)
            {
                throw new ArgumentNullException(nameof(this.ConditionKey));
            }

            context.Items.Get<FilteringColumnSettingTagHelper>().CustomConditions.AddCustomCondition(this.ConditionKey, this);
        }
    }
}
