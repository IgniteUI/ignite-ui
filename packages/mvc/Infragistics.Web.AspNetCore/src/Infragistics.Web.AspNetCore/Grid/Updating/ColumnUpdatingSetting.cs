#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// custom settings per column (igGrid Updating)
	/// </summary>
	public class ColumnUpdatingSetting : ColumnSetting
	{
		#region Constructor
		/// <summary>
		/// default constructor
		/// </summary>
		public ColumnUpdatingSetting()
			: base()
		{
		}
		#endregion

		#region Properties
		/// <summary>
		/// the custom type of editor for cells in column
		/// </summary>
		public ColumnEditorType? EditorType
		{
			get
			{
				//S.S. May 23, Enum.TryParse is only available in CLR4.0+
				//ColumnEditorType result;
				//bool valid = Enum.TryParse(this.GetString("editorType"), true, out result);
				//return valid ? result : (ColumnEditorType?)null;
				return GetString("editorType") == null ?
					null : (ColumnEditorType?)Enum.Parse(typeof(ColumnEditorType), GetString("editorType"), true);
			}
			set { this.SetString("editorType", value == null ? null : value.ToString().ToLower()); }
		}
		/// <summary>
		/// The name of аn existing variable holding a custom editor provider instance to be used for this column.
		/// </summary>
		public string EditorProvider
		{
			get { return GetJSLiteral("editorProvider"); }
			set { SetJSLiteral("editorProvider", value); }
		}
		/*public ColumnEditorType? EditorType
		{
			get { return (ColumnEditorType?)Enum.Parse(typeof(ColumnEditorType?), this.GetString("editorType"), true); }
			set { this.SetString("editorType", value == null ? null : value.ToString().ToLower()); }
		}*/
		/// <summary>
		/// The options for text editor.<br></br>
		/// That property should be used when EditorType is Text or actual/dynamic type of editor for grid-column is text-editor.
		/// </summary>
		[HtmlAttributeNotBound]
		public TextEditorModel TextEditorOptions
		{
			get { return GetModel<TextEditorModel>("editorOptions"); }
			set { SetModel("editorOptions", value); }
		}

		/// <summary>
		/// The options for mask editor.<br></br>
		/// That property should be used when EditorType is Mask.
		/// </summary>
		[HtmlAttributeNotBound]
		public MaskEditorModel MaskEditorOptions
		{
			get { return GetModel<MaskEditorModel>("editorOptions"); }
			set { SetModel("editorOptions", value); }
		}

		/// <summary>
		/// The options for date-time editor and date-picker.<br></br>
		/// That property should be used when EditorType is Date, or DatePicker, or when actual/dynamic type of editor for grid-column is date-editor.
		/// </summary>
		[HtmlAttributeNotBound]
		public DateEditorModel DateEditorOptions
		{
			get { return GetModel<DateEditorModel>("editorOptions"); }
			set { SetModel("editorOptions", value); }
		}

		/// <summary>
		/// The options for numeric editor.<br></br>
		/// That property should be used when EditorType is Numeric, or Currency, or Percent, or when actual/dynamic type of editor for grid-column is numeric-editor.
		/// </summary>
		[HtmlAttributeNotBound]
		public NumericEditorModel NumericEditorOptions
		{
			get { return GetModel<NumericEditorModel>("editorOptions"); }
			set { SetModel("editorOptions", value); }
		}

		/// <summary>
		/// The options for checkbox editor.<br></br>
		/// This property should be used when EditorType is Checkbox.
		/// </summary>
		[HtmlAttributeNotBound]
		public CheckBoxEditorModel CheckBoxEditorOptions
		{
			get { return GetModel<CheckBoxEditorModel>("editorOptions"); }
			set { SetModel("editorOptions", value); }
		}

#if !FREE
		/// <summary>
		/// The options for rating editor.<br></br>
		/// That property should be used when EditorType is Rating.
		/// </summary>
		[HtmlAttributeNotBound]
		public ColumnUpdatingRatingEditorOptions RatingEditorOptions
		{
			get { return GetModel<ColumnUpdatingRatingEditorOptions>("editorOptions"); }
			set { SetModel("editorOptions", value); }
		}
#endif

		/// <summary>
		/// The options for combo editor.<br></br>
		/// That property should be used when EditorType is Combo.
		/// </summary>
		[HtmlAttributeNotBound]
		public ComboModel ComboEditorOptions
		{
			get { return GetModel<ComboModel>("editorOptions"); }
			set { SetModel("editorOptions", value); }
		}

		/// <summary>
		/// The options for editor. That should include pairs of specific option and its value in javascript format for an object. Name of option and value should be separated by the ":" character and pairs should be separated by the "," character.<br></br>
		/// Example for mask editor: "inputMask:'(000) 000-0000'"<br></br>
		/// Example for numeric editor: "button:'spin',maxValue:1000,minValue:0"
		/// </summary>
		public string EditorOptions
		{
			get
			{
				string str = this.GetJSLiteral("editorOptions");
				if (str != null && str.Length > 1)
					return str.Substring(1, str.Length - 2);
				return null;
			}
			set
			{
				if (value == null || value.Length < 4)
					value = null;
				else
				{
					if (value[value.Length - 1] == ',')
						value = value.Substring(0, value.Length - 1);
					value = "{" + value + "}";
				}
				this.SetJSLiteral("editorOptions", value);
			}
		}

		/// <summary>
		/// sets default value of cell in column when add new row is started
		/// </summary>
		public object DefaultValue
		{
			get { return this.GetValue<object>("defaultValue"); }
			set { this.SetValue<object>("defaultValue", value); }
		}

		/// <summary>
		/// enables/disables validation of cells in column
		/// </summary>
		public bool? Validation
		{
			get { return this.GetBool("validation"); }
			set { this.SetBool("validation", value); }
		}

		/// <summary>
		/// enables/disables validation for required value of cells in column
		/// </summary>
		public bool? Required
		{
			get { return this.GetBool("required"); }
			set { this.SetBool("required", value); }
		}

		/// <summary>
		/// enables/disables ability to edit cells in column
		/// </summary>
		public bool? ReadOnly
		{
			get { return this.GetBool("readOnly"); }
			set { this.SetBool("readOnly", value); }
		}
		#endregion
	}
}