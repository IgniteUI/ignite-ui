using Infragistics.Web.Mvc.TagHelpers.Editors.DateEditor;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Infragistics.Web.Mvc.TagHelpers.Editors.TextEditor;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Updating
{
    [HtmlTargetElement(Constants.DateEditorOptionsTagHelper.ElementName,
        ParentTag = Constants.UpdatingColumnSettingTagHelper.ElementName)]
    [RestrictChildren(Editors.DateEditor.Constants.DateEditorValidatorOptionsTagHelper.ElementName,
        Editors.Editor.Constants.EditorLocaleOptionsTagHelper.ElementName)]
    public class DateEditorOptionsTagHelper : DateEditorTagHelper
    {
        public DateEditorOptionsTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }

        /// <summary>
        /// Hiding property, since For is not supported for grid
        /// </summary>
        [HtmlAttributeNotBound]
        public new ModelExpression For { get; set; }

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

            context.Items.Add<DateEditorTagHelper>(this);
            context.Items.Add<TextEditorModel>(this);
            await output.GetChildContentAsync();

            context.Items.Get<UpdatingColumnSettingTagHelper>().DateEditorOptions = this;
            output.SuppressOutput();
        }
    }
}
