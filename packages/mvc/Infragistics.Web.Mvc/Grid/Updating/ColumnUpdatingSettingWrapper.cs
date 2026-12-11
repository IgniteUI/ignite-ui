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
	public class ColumnUpdatingSettingWrapper : ColumnEditingSettingWrapperBase<ColumnUpdatingSetting, ColumnUpdatingSettingWrapper>
	{
		#region Wrapped methods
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

#if !FREE
		/// <summary>
		/// <see cref="ColumnUpdatingSetting.RatingEditorOptions"/>
		/// </summary>
		/// <param name="wrapperAction"></param>
		/// <returns></returns>
		public ColumnUpdatingSettingWrapper RatingEditorOptions(Action<ColumnUpdatingRatingEditorOptionsWrapper> wrapperAction)
		{
		    return this.ExecuteWrapperAction(wrapperAction, this.s.RatingEditorOptions);
        }
#endif

        /// <summary>
        /// <see cref="ColumnEditingSettingBase.TextEditorOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ColumnUpdatingSettingWrapper TextEditorOptions(Action<ColumnUpdatingTextEditorOptionsWrapper> wrapperAction)
        {
            return this.ExecuteWrapperAction(wrapperAction, this.s.TextEditorOptions);
        }

        /// <summary>
        /// <see cref="ColumnEditingSettingBase.MaskEditorOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ColumnUpdatingSettingWrapper MaskEditorOptions(Action<ColumnUpdatingMaskEditorOptionsWrapper> wrapperAction)
        {
            return this.ExecuteWrapperAction(wrapperAction, this.s.MaskEditorOptions);
        }

        /// <summary>
        /// <see cref="ColumnEditingSettingBase.DateEditorOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ColumnUpdatingSettingWrapper DateEditorOptions(Action<ColumnUpdatingDateEditorOptionsWrapper> wrapperAction)
        {
            return this.ExecuteWrapperAction(wrapperAction, this.s.DateEditorOptions);
        }

        /// <summary>
        /// <see cref="ColumnEditingSettingBase.TimePickerOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ColumnUpdatingSettingWrapper TimePickerOptions(Action<ColumnUpdatingTimePickerOptionsWrapper> wrapperAction)
        {
            return this.ExecuteWrapperAction(wrapperAction, this.s.TimePickerOptions);
        }

        /// <summary>
        /// <see cref="ColumnEditingSettingBase.NumericEditorOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ColumnUpdatingSettingWrapper NumericEditorOptions(Action<ColumnUpdatingNumericEditorOptionsWrapper> wrapperAction)
        {
            return this.ExecuteWrapperAction(wrapperAction, this.s.NumericEditorOptions);
        }

        /// <summary>
        /// <see cref="ColumnEditingSettingBase.CheckBoxEditorOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ColumnUpdatingSettingWrapper CheckBoxEditorOptions(Action<ColumnUpdatingCheckBoxEditorOptionsWrapper> wrapperAction)
        {
            return this.ExecuteWrapperAction(wrapperAction, this.s.CheckBoxEditorOptions);
        }

        /// <summary>
        /// <see cref="ColumnEditingSettingBase.ComboEditorOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ColumnUpdatingSettingWrapper ComboEditorOptions(Action<ColumnUpdatingComboEditorOptionsWrapper> wrapperAction)
        {
            return this.ExecuteWrapperAction(wrapperAction, this.s.ComboEditorOptions);
        }
        #endregion
    }
}