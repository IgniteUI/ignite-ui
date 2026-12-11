using Infragistics.Web.Mvc.TagHelpers.Editors.TextEditor;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Editors.Editor
{
    [HtmlTargetElement(Constants.EditorLocaleOptionsTagHelper.ElementName,
        ParentTag = TextEditor.Constants.TextEditorTagHelper.ElementName)]
    [HtmlTargetElement(Constants.EditorLocaleOptionsTagHelper.ElementName,
        ParentTag = Grids.Grid.Features.Updating.Constants.TextEditorOptionsTagHelper.ElementName)]

    [HtmlTargetElement(Constants.EditorLocaleOptionsTagHelper.ElementName,
        ParentTag = NumericEditor.Constants.NumericEditorTagHelper.ElementName)]
    [HtmlTargetElement(Constants.EditorLocaleOptionsTagHelper.ElementName,
        ParentTag = Grids.Grid.Features.Updating.Constants.NumericEditorOptionsTagHelper.ElementName)]

    [HtmlTargetElement(Constants.EditorLocaleOptionsTagHelper.ElementName,
        ParentTag = PercentEditor.Constants.PercentEditorTagHelper.ElementName)]

    [HtmlTargetElement(Constants.EditorLocaleOptionsTagHelper.ElementName,
        ParentTag = DateEditor.Constants.DateEditorTagHelper.ElementName)]
    [HtmlTargetElement(Constants.EditorLocaleOptionsTagHelper.ElementName,
        ParentTag = Grids.Grid.Features.Updating.Constants.DateEditorOptionsTagHelper.ElementName)]

    [HtmlTargetElement(Constants.EditorLocaleOptionsTagHelper.ElementName,
        ParentTag = DatePickerEditor.Constants.DatePickerEditorTagHelper.ElementName)]

    [HtmlTargetElement(Constants.EditorLocaleOptionsTagHelper.ElementName,
        ParentTag = MaskEditor.Constants.MaskEditorTagHelper.ElementName)]
    [HtmlTargetElement(Constants.EditorLocaleOptionsTagHelper.ElementName,
        ParentTag = Grids.Grid.Features.Updating.Constants.MaskEditorOptionsTagHelper.ElementName)]
    public class EditorLocaleOptionsTagHelper : EditorLocaleOptions
    {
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
            
            context.Items.Get<TextEditorModel>().Locale = this;
            output.SuppressOutput();
        }
    }
}
