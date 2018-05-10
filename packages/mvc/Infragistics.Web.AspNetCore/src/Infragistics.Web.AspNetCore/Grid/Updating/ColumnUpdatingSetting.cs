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
	public class ColumnUpdatingSetting : ColumnEditingSettingBase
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