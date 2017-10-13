using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.RadialMenu
{
    [HtmlTargetElement(Constants.ItemsTagHelper.ElementName, 
        ParentTag = Constants.RadialMenuTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ItemsTagHelper.ElementName,
        ParentTag = Constants.RadialMenuItemTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ItemsTagHelper.ElementName,
        ParentTag = Constants.RadialMenuColorItemTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ItemsTagHelper.ElementName,
        ParentTag = Constants.RadialMenuColorWellTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ItemsTagHelper.ElementName, 
        ParentTag = Constants.RadialMenuNumericItemTagHelper.ElementName)] 
    [RestrictChildren(Constants.RadialMenuItemTagHelper.ElementName,
        Constants.RadialMenuColorItemTagHelper.ElementName,
        Constants.RadialMenuColorWellTagHelper.ElementName,
        Constants.RadialMenuNumericItemTagHelper.ElementName,
        Constants.RadialMenuNumericGaugeTagHelper.ElementName)]
    public class ItemsTagHelper : BaseTagHelper
    {
        
    }
}
