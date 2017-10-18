using Infragistics.Web.Mvc.TagHelpers.Editors.Editor.Constants;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Editors.DatePickerEditor.Constants
{
    internal class DatePickerEditorTagHelper : Editor.Constants.BaseTextEditorClientEvents
    {
        internal new const string ElementName = "ig-date-picker-editor";

        internal const string DropDownListOpeningEventAttributeName = "event-drop-down-list-opening";

        internal const string DropDownListOpenedEventAttributeName = "event-drop-down-list-opened";

        internal const string DropDownListClosedEventAttributeName = "event-drop-down-list-closed";

        internal const string ItemSelectedEventAttributeName = "event-item-selected";
    }
}
