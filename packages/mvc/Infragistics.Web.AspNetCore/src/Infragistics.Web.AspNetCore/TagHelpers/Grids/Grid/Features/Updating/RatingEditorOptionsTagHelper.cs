using Infragistics.Web.Mvc.TagHelpers.Rating;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Updating
{
    [HtmlTargetElement(Constants.RatingEditorOptionsTagHelper.ElementName,
       ParentTag = Constants.UpdatingColumnSettingTagHelper.ElementName)]
    [RestrictChildren(Rating.Constants.RatingValidatorOptionsTagHelper.ElementName)]
    public class RatingEditorOptionsTagHelper : ColumnUpdatingRatingEditorOptions
    {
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

            context.Items.Add<RatingTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<UpdatingColumnSettingTagHelper>().RatingEditorOptions = this;
            output.SuppressOutput();
        }
    }
}
