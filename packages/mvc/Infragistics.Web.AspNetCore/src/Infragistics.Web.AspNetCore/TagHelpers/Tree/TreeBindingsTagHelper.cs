using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Tree
{
    [HtmlTargetElement(Constants.TreeBindingsTagHelper.ElementName, 
        ParentTag = Constants.TreeTagHelper.ElementName)]
    [HtmlTargetElement(Constants.TreeBindingsTagHelper.ElementName, 
        ParentTag = Constants.TreeBindingsTagHelper.ElementName)]
    [RestrictChildren(Constants.TreeBindingsTagHelper.ElementName)]
    public class TreeBindingsTagHelper : TreeBindings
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

            if (!context.Items.ContainsKey(typeof(TreeBindingsTagHelper)))
            {
                context.Items.Get<TreeTagHelper>().Bindings = this;
                context.Items.Add<TreeBindingsTagHelper>(this);
                await output.GetChildContentAsync();
                output.SuppressOutput();

                return;
            }

            context.Items.Get<TreeBindingsTagHelper>().Bindings = this;
            context.Items[typeof(TreeBindingsTagHelper)] = this;
            await output.GetChildContentAsync();

            output.SuppressOutput();
        }
    }
}
