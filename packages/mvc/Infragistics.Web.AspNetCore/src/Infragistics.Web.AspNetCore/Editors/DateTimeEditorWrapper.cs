#region using
using System;
using System.Text;
using System.Collections;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;
#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="DateEditorModel"/> model.
    /// </summary>
    public class DateEditorWrapper : DateEditorWrapperBase<DateEditorModel, DateEditorWrapper>
    {
        #region Constructor
        /// <summary>
        /// Wrapper for <see cref="DateEditorModel"/> model.
        /// </summary>
        /// <param name="helper"></param>
        public DateEditorWrapper(IHtmlHelper helper) : base(helper) { }
        #endregion

        #region Methods
        /// <summary>
        /// Render the editor with the accumulated model changes in the wrapper.
        /// </summary>
        /// <param name="useExistingElement">Flag to skip rendering the HTML element to initialize the control on.</param>
        /// <returns>HTML which creates the widget.</returns>
        public HtmlString Render(bool useExistingElement = false)
        {
            return base.RenderInternal(useExistingElement);
        }
        #endregion
    }

	/// <summary>
    /// Internal generic wrapper for the <see cref="DateEditorModel"/> model.
	/// </summary>
	public class DateEditorWrapperBase<T, TOut>: MaskEditorWrapperBase<T,TOut>
        where T : DateEditorModel, new()
        where TOut : DateEditorWrapperBase<T, TOut>
    {
        #region Constructor
        internal DateEditorWrapperBase(IHtmlHelper helper) : base(helper) { }
        #endregion //Overrides

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="DateEditorModel.DateDisplayFormat"/>
		/// </summary>
		/// <param name="dateDisplayFormat"></param>
		/// <returns></returns>
		public TOut DateDisplayFormat(string dateDisplayFormat)
		{
			this.Model.DateDisplayFormat = dateDisplayFormat;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="DateEditorModel.DateInputFormat"/>
		/// </summary>
		/// <param name="dateInputFormat"></param>
		/// <returns></returns>
		public TOut DateInputFormat(string dateInputFormat)
		{
			this.Model.DateInputFormat = dateInputFormat;
			return this as TOut;
		}

		/// <summary>
		/// Sets <see cref="DateEditorModel.MinValue"/> which can be entered by user.
		/// </summary>
		/// <param name="minValue">The minimum date. Can be a DateTime, DateTimeOffset or a valid client date string/number representation.</param>
		/// <returns></returns>
		public TOut MinValue(object minValue)
		{
			this.Model.MinValue = minValue;
			return this as TOut;
		}

		/// <summary>
		/// Sets <see cref="DateEditorModel.MaxValue"/> which can be entered by user.
		/// </summary>
		/// <param name="maxValue">The maximum date. Can be a DateTime, DateTimeOffset or a valid client date string/number representation.</param>
		/// <returns></returns>
		public TOut MaxValue(object maxValue)
		{
			this.Model.MaxValue = maxValue;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="DateEditorModel.DataMode"/>
		/// </summary>
		/// <param name="dataMode"></param>
		/// <returns></returns>
		public TOut DataMode(DateEditorDataMode? dataMode)
		{
			this.Model.DataMode = dataMode;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="DateEditorModel.HideMaskOnFocus"/>
		/// </summary>
		/// <param name="hideMaskOnFocus"></param>
		/// <returns></returns>
		public TOut HideMaskOnFocus(bool? hideMaskOnFocus)
		{
			this.Model.HideMaskOnFocus = hideMaskOnFocus;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="DateEditorModel.CenturyThreshold"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public TOut CenturyThreshold(int? value)
		{
			this.Model.CenturyThreshold = value;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="DateEditorModel.YearShift"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public TOut YearShift(int? value)
		{
			this.Model.YearShift = value;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="DateEditorModel.EnableUTCDates"/>
		/// </summary>
		/// <param name="enable"></param>
		/// <returns></returns>
		public TOut EnableUTCDates(bool? enable)
		{
			this.Model.EnableUTCDates = enable;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="DateEditorModel.DisplayTimeOffset"/>
		/// </summary>
		/// <param name="timeOffset"></param>
		/// <returns></returns>
		public TOut DisplayTimeOffset(double? timeOffset)
		{
			this.Model.DisplayTimeOffset = timeOffset;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="DateEditorModel.DisplayTimeOffset"/>
		/// </summary>
		/// <param name="timeOffset"></param>
		/// <returns></returns>
		public TOut DisplayTimeOffset(TimeSpan timeOffset)
		{
			this.Model.DisplayTimeOffset = timeOffset.TotalMinutes;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="DateEditorModel.UseLastGoodDate"/>
		/// </summary>
		/// <param name="enable"></param>
		/// <returns></returns>
		public TOut UseLastGoodDate(bool? enable)
		{
			this.Model.UseLastGoodDate = enable;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="DateEditorModel.SpinDelta"/>
		/// </summary>
		/// <param name="spinDelta"></param>
		/// <returns></returns>
		public TOut SpinDelta(double spinDelta)
		{
			this.Model.SpinDelta = spinDelta;
			return this as TOut;
		}
		
		
		/// <summary>
		/// <see cref="DateEditorModel.SpinDeltaObject"/>
		/// </summary>
		/// <param name="action"></param>
		/// <returns></returns>
		public TOut SpinDelta(Action<EditorSpinDeltaWrapper> action)
		{
			if (action != null)
			{
				EditorSpinDeltaWrapper wrapper = new EditorSpinDeltaWrapper(this.Model.SpinDeltaObject);
				action(wrapper);
			}
			return this as TOut;
		}

		/// <summary>
        /// <see cref="DateEditorModel.LimitSpinToCurrentField"/>
		/// </summary>
		/// <param name="limitSpinToCurrentField"></param>
		/// <returns></returns>
        public TOut LimitSpinToCurrentField(bool? limitSpinToCurrentField)
		{
            this.Model.LimitSpinToCurrentField = limitSpinToCurrentField;
			return this as TOut;
		}
		#endregion //Setters (Chaining)

        #region Methods
        internal override HtmlString RenderInternal(bool useExistingElement = false)
        {
            return new HtmlString(new BaseEditorRenderer<DateEditorModel>(this._helper, this.Model).Render(useExistingElement));
        }
        #endregion
	}
}