#region usings
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using System.Text;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
    #region RowEditDialogOptions
    /// <summary>
    /// Class defining row edit dialog options
    /// </summary>
    public class RowEditDialogOptions : ModelBase
    {
        #region Public Properties

        /// <summary>
        /// Specifies the caption of the dialog.
        /// If not set $.ig.GridUpdating.locale.rowEditDialogCaptionLabel is used.
        /// </summary>
        public string CaptionLabel
        {
            get { return GetString("captionLabel"); }
            set { SetString("captionLabel", value); }
        }

        /// <summary>
        /// Controls the containment of the dialog's drag operation.
        /// </summary>
        public string Containment
        {
            get { return GetString("containment"); }
            set { SetString("containment", value); }
        }

        /// <summary>
        /// Controls the default row edit dialog width.
        /// </summary>
        public string Width
        {
            get { return GetString("width"); }
            set { SetString("width", value); }
        }

        /// <summary>
        /// Controls the default row edit dialog height.
        /// </summary>
        public string Height
        {
            get { return GetString("height"); }
            set { SetString("height", value); }
        }

        /// <summary>
        /// Specifies the animation duration for the opening and closing operations.
        /// </summary>
        public int? AnimationDuration
        {
            get { return GetInt("animationDuration"); }
            set { SetInt("animationDuration", value); }
        }

        /// <summary>
        /// Controls if editors should be rendered for read-only columns.
        /// If rendered, these editors will be disabled.
        /// </summary>
        public bool? ShowReadonlyEditors
        {
            get { return GetBool("showReadonlyEditors"); }
            set { SetBool("showReadonlyEditors", value); }
        }

        /// <summary>
        /// Controls if editors should be rendered for hidden columns.
        /// </summary>
        public bool? ShowEditorsForHiddenColumns
        {
            get { return GetBool("showEditorsForHiddenColumns"); }
            set { SetBool("showEditorsForHiddenColumns", value); }
        }

        /// <summary>
        /// Controls the width of the column containing the column names in the default row edit dialog.
        /// </summary>
        public string NamesColumnWidth
        {
            get { return GetString("namesColumnWidth"); }
            set { SetString("namesColumnWidth", value); }
        }

        /// <summary>
        /// Controls the width of the column containing the editors in the default row edit dialog.
        /// </summary>
        public string EditorsColumnWidth
        {
            get { return GetString("editorsColumnWidth"); }
            set { SetString("editorsColumnWidth", value); }
        }

        /// <summary>
        /// Controls the visibility of the done and cancel buttons for the dialog.
        /// If disabled the end-user will be able to stop editing only with the ENTER and ESC keys.
        /// </summary>
        public bool? ShowDoneCancelButtons
        {
            get { return GetBool("showDoneCancelButtons"); }
            set { SetBool("showDoneCancelButtons", value); }
        }

        /// <summary>
        /// Specifies a template to be rendered against the currently edited record (or up-to-date key-value pairs in the case of not yet created records).
        /// It may contain an element decorated with the 'data-render-tmpl' attribute to specify where the control should render the editors template
        /// specified in the editorsTemplate option. For custom dialogs, the elements can be decorated with 'data-editor-for-<![CDATA[<columnKey>]]>'
        /// attributes where columnKey is the key of the column that editor or input will be used to edit.
        /// If both DialogTemplate and DialogTemplateSelector are specified, DialogTemplateSelector will be used.
        /// The default template is '<![CDATA[<table><colgroup><col></col><col></col></colgroup><tbody data-render-tmpl></tbody></table>]]>'.
        /// </summary>
        public string DialogTemplate
        {
            get { return GetString("dialogTemplate"); }
            set { SetString("dialogTemplate", value); }
        }

        /// <summary>
        /// Specifies a selector to a template rendered against the currently edited record (or up-to-date key-value pairs in the case of not yet created records).
        /// It may contain an element decorated with the 'data-render-tmpl' attribute to specify where the control should render the editors template
        /// specified in the editorsTemplate option. For custom dialogs, the elements can be decorated with 'data-editor-for-<![CDATA[<columnKey>]]>'
        /// attributes where columnKey is the key of the column that editor or input will be used to edit.
        /// If both DialogTemplate and DialogTemplateSelector are specified, DialogTemplateSelector will be used.
        /// The default template is '<![CDATA[<table><colgroup><col></col><col></col></colgroup><tbody data-render-tmpl></tbody></table>]]>'.
        /// </summary>
        public string DialogTemplateSelector
        {
            get { return GetString("dialogTemplateSelector"); }
            set { SetString("dialogTemplateSelector", value); }
        }

        /// <summary>
        /// Specifies a template to be executed for each column in the grid's column collection.
        /// Decorate the element to be used as an editor with 'data-editor-for-${key}'. The ${key} template tag should be replaced with the chosen templating
        /// engine's syntax for rendering values. If any editors for columns are specified in the dialog markup they will be exluded from the data the template
        /// will be rendered for. This property is ignored if the dialog template does not include an element with the 'data-render-tmpl' attribute.
        /// If both EditorsTemplate and EditorsTemplateSelector are specified, EditorsTemplateSelector will be used.
        /// The default template is '<![CDATA[<tr><td>${headerText}</td><td><input data-editor-for-${key} /></td></tr>]]>'
        /// </summary>
        public string EditorsTemplate
        {
            get { return GetString("editorsTemplate"); }
            set { SetString("editorsTemplate", value); }
        }

        /// <summary>
        /// Specifies a selector to a template to be executed for each column in the grid's column collection.
        /// Decorate the element to be used as an editor with 'data-editor-for-${key}'. The ${key} template tag should be replaced with the chosen templating
        /// engine's syntax for rendering values. If any editors for columns are specified in the dialog markup they will be exluded from the data the template
        /// will be rendered for. This property is ignored if the dialog template does not include an element with the 'data-render-tmpl' attribute.
        /// If both EditorsTemplate and EditorsTemplateSelector are specified, EditorsTemplateSelector will be used.
        /// The default template is '<![CDATA[<tr><td>${headerText}</td><td><input data-editor-for-${key} /></td></tr>]]>'
        /// </summary>
        public string EditorsTemplateSelector
        {
            get { return GetString("editorsTemplateSelector"); }
            set { SetString("editorsTemplateSelector", value); }
        }
        #endregion Public Properties
    }
    #endregion //RowEditDialogOptions
}