using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.MeasuresMetadataTagHelper.ElementName,
        ParentTag = Constants.MeasuresDimensionMetadataTagHelper.ElementName)]
    [RestrictChildren(Constants.MeasureMetadataTagHelper.ElementName)]
    public class MeasuresMetadataTagHelper : BaseTagHelper
    {
    }
}
