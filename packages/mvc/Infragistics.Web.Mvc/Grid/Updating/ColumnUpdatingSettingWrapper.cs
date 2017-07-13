#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// class used to wrap the ColumnUpdatingSetting, so that methods with the same names as props can be exposed
	/// and we can configure the MVC igGrid via Lambda expressions in the View
	/// </summary>
	public class ColumnUpdatingSettingWrapper
	{
		#region Members
		private ColumnUpdatingSetting s = new ColumnUpdatingSetting();
		#endregion

		#region Setting
		/// <summary>
		/// returns the wrapped ColumnFilteringSetting object
		/// </summary>
		public ColumnUpdatingSetting Setting
		{
			get
			{
				return this.s;
			}
		}
		#endregion

		#region Wrapped methods
		/// <summary>
		/// the custom type of editor for cells in column
		/// </summary>
		/// <param name="type">type of editor</param>
		/// <returns>this</returns>
		public ColumnUpdatingSettingWrapper EditorType(ColumnEditorType type)
		{
			this.s.EditorType = type;
			return this;
		}
		/// <summary>
		/// <see cref="ColumnUpdatingSetting.EditorProvider"/>
		/// </summary>
		/// <param name="provider">provider instance to use</param>
		/// <returns></returns>
		public ColumnUpdatingSettingWrapper EditorProvider(string provider)
		{
			this.s.EditorProvider = provider;
			return this;
		}
		/// <summary>
		/// sets default value of cell in column when add new row is started
		/// </summary>
		/// <param name="value">default value</param>
		/// <returns>this</returns>
		public ColumnUpdatingSettingWrapper DefaultValue(int? value)
		{
			this.s.DefaultValue = value;
			return this;
		}
		/// <summary>
		/// sets default value of cell in column when add new row is started
		/// </summary>
		/// <param name="value">default value</param>
		/// <returns>this</returns>
		public ColumnUpdatingSettingWrapper DefaultValue(string value)
		{
			this.s.DefaultValue = value;
			return this;
		}
		/// <summary>
		/// sets default value of cell in column when add new row is started
		/// </summary>
		/// <param name="value">default value</param>
		/// <returns>this</returns>
		public ColumnUpdatingSettingWrapper DefaultValue(bool? value)
		{
			this.s.DefaultValue = value;
			return this;
		}
		/// <summary>
		/// sets default value of cell in column when add new row is started
		/// </summary>
		/// <param name="value">default value</param>
		/// <returns>this</returns>
		public ColumnUpdatingSettingWrapper DefaultValue(DateTime value)
		{
			this.s.DefaultValue = value;
			return this;
		}
		/// <summary>
		/// enables validation of cells in column
		/// </summary>
		/// <param name="enable"></param>
		/// <returns>this</returns>
		public ColumnUpdatingSettingWrapper Validation(bool? enable)
		{
			this.s.Validation = enable;
			return this;
		}
		/// <summary>
		/// enables validation of cells in column for required entry
		/// </summary>
		/// <param name="enable"></param>
		/// <returns>this</returns>
		public ColumnUpdatingSettingWrapper Required(bool? enable)
		{
			this.s.Required = enable;
			return this;
		}
		/// <summary>
		/// disables ability to edit cells in column
		/// </summary>
		/// <param name="enable"></param>
		/// <returns>this</returns>
		public ColumnUpdatingSettingWrapper ReadOnly(bool? enable)
		{
			this.s.ReadOnly = enable;
			return this;
		}
		/// <summary>
		/// <see cref="ColumnUpdatingSetting.TextEditorOptions"/>
		/// </summary>
		/// <param name="wrapperAction"></param>
		/// <returns></returns>
		public ColumnUpdatingSettingWrapper TextEditorOptions(Action<ColumnUpdatingTextEditorOptionsWrapper> wrapperAction)
		{
			ColumnUpdatingTextEditorOptionsWrapper wrapper = new ColumnUpdatingTextEditorOptionsWrapper(this.s.TextEditorOptions);
			wrapperAction(wrapper);
			return this;
		}
		/// <summary>
		/// <see cref="ColumnUpdatingSetting.MaskEditorOptions"/>
		/// </summary>
		/// <param name="wrapperAction"></param>
		/// <returns></returns>
		public ColumnUpdatingSettingWrapper MaskEditorOptions(Action<ColumnUpdatingMaskEditorOptionsWrapper> wrapperAction)
		{
			ColumnUpdatingMaskEditorOptionsWrapper wrapper = new ColumnUpdatingMaskEditorOptionsWrapper(this.s.MaskEditorOptions);
			wrapperAction(wrapper);
			return this;
		}
		/// <summary>
		/// <see cref="ColumnUpdatingSetting.DateEditorOptions"/>
		/// </summary>
		/// <param name="wrapperAction"></param>
		/// <returns></returns>
		public ColumnUpdatingSettingWrapper DateEditorOptions(Action<ColumnUpdatingDateEditorOptionsWrapper> wrapperAction)
		{
			ColumnUpdatingDateEditorOptionsWrapper wrapper = new ColumnUpdatingDateEditorOptionsWrapper(this.s.DateEditorOptions);
			wrapperAction(wrapper);
			return this;
		}
		/// <summary>
		/// <see cref="ColumnUpdatingSetting.NumericEditorOptions"/>
		/// </summary>
		/// <param name="wrapperAction"></param>
		/// <returns></returns>
		public ColumnUpdatingSettingWrapper NumericEditorOptions(Action<ColumnUpdatingNumericEditorOptionsWrapper> wrapperAction)
		{
			ColumnUpdatingNumericEditorOptionsWrapper wrapper = new ColumnUpdatingNumericEditorOptionsWrapper(this.s.NumericEditorOptions);
			wrapperAction(wrapper);
			return this;
		}
		/// <summary>
		/// <see cref="ColumnUpdatingSetting.CheckBoxEditorOptions"/>
		/// </summary>
		/// <param name="wrapperAction"></param>
		/// <returns></returns>
		public ColumnUpdatingSettingWrapper CheckBoxEditorOptions(Action<ColumnUpdatingCheckBoxEditorOptionsWrapper> wrapperAction)
		{
			ColumnUpdatingCheckBoxEditorOptionsWrapper wrapper = new ColumnUpdatingCheckBoxEditorOptionsWrapper(this.s.CheckBoxEditorOptions);
			wrapperAction(wrapper);
			return this;
		}
#if !FREE
		/// <summary>
		/// <see cref="ColumnUpdatingSetting.RatingEditorOptions"/>
		/// </summary>
		/// <param name="wrapperAction"></param>
		/// <returns></returns>
		public ColumnUpdatingSettingWrapper RatingEditorOptions(Action<ColumnUpdatingRatingEditorOptionsWrapper> wrapperAction)
		{
			ColumnUpdatingRatingEditorOptionsWrapper wrapper = new ColumnUpdatingRatingEditorOptionsWrapper(this.s.RatingEditorOptions);
			wrapperAction(wrapper);
			return this;
		}
#endif
		/// <summary>
		/// <see cref="ColumnUpdatingSetting.ComboEditorOptions"/>
		/// </summary>
		/// <param name="wrapperAction"></param>
		/// <returns></returns>
		public ColumnUpdatingSettingWrapper ComboEditorOptions(Action<ColumnUpdatingComboEditorOptionsWrapper> wrapperAction)
		{
			ColumnUpdatingComboEditorOptionsWrapper wrapper = new ColumnUpdatingComboEditorOptionsWrapper(this.s.ComboEditorOptions);
			wrapperAction(wrapper);
			return this;
		}
		/// <summary>
		/// The options for editor. That should include pairs of specific option and its value in javascript format for an object. Name of option and value should be separated by the ":" character and pairs should be separated by the "," character.
		/// </summary>
		/// <param name="options">Options for editor.<br></br>
		/// Example for mask editor: "inputMask:'(000) 000-0000'"<br></br>
		/// Example for numeric editor: "button:'spin',maxValue:1000,minValue:0"
		/// </param>
		/// <returns></returns>
		public ColumnUpdatingSettingWrapper EditorOptions(string options)
		{
			this.s.EditorOptions = options;
			return this;
		}
		/// <summary>
		/// see ColumnUpdatingSetting.ColumnKey
		/// </summary>
		/// <param name="key"></param>
		/// <returns></returns>
		public ColumnUpdatingSettingWrapper ColumnKey(string key)
		{
			this.s.ColumnKey = key;
			return this;
		}
		#endregion
	}
}