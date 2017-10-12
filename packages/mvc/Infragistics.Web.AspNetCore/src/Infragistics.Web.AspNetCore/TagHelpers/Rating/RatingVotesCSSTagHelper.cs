using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Rating
{
    [HtmlTargetElement(Constants.RatingVotesCSSTagHelper.ElementName, 
        ParentTag = Constants.RatingTagHelper.ElementName)]
    [RestrictChildren(Constants.RatingVoteCSSTagHelper.ElementName)]
    public class RatingVotesCSSTagHelper : BaseTagHelper
    {
    }
}
