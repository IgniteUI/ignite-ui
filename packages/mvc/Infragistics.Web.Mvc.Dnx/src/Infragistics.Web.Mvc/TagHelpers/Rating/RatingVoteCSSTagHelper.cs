using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Rating
{
    [HtmlTargetElement(Constants.RatingVoteCSSTagHelper.ElementName,
        ParentTag = Constants.RatingVotesCSSTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class RatingVoteCSSTagHelper : RatingVoteCSS
    {
        public override void Process(TagHelperContext context, TagHelperOutput output)
        {
            context.Items.Get<RatingTagHelper>().CssVotes.Add(this);
            output.SuppressOutput();
        }
    }
}
