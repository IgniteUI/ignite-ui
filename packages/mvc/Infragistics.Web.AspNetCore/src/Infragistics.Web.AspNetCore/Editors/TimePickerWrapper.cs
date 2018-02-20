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
    /// Wrapper for <see cref="TimePickerModel"/> model.
    /// </summary>
    public class TimePickerWrapper : TimePickerWrapperBase<TimePickerModel, TimePickerWrapper>
    {
        #region Constructor
        /// <summary>
        /// Wrapper for <see cref="TimePickerModel"/> model.
        /// </summary>
        /// <param name="helper"></param>
        public TimePickerWrapper(IHtmlHelper helper) : base(helper) { }
        #endregion //Constructor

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
        #endregion //Methods
    }

    /// <summary>
    /// Internal generic wrapper for the <see cref="TimePickerModel"/> model.
	/// </summary>
    public class TimePickerWrapperBase<T, TOut> : DateEditorWrapperBase<T, TOut>
        where T : TimePickerModel, new()
        where TOut : TimePickerWrapperBase<T, TOut>
    {
        #region Constructor
        internal TimePickerWrapperBase(IHtmlHelper helper) : base(helper) { }
        #endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// <see cref="TimePickerModel.TimeDisplayFormat"/>
        /// </summary>
        /// <param name="timeDisplayFormat"></param>
        /// <returns></returns>
        public TOut TimeDisplayFormat(string timeDisplayFormat)
        {
            this.Model.DateDisplayFormat = timeDisplayFormat;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="TimePickerModel.TimeInputFormat"/>
        /// </summary>
        /// <param name="timeInputFormat"></param>
        /// <returns></returns>
        public TOut TimeInputFormat(string timeInputFormat)
        {
            this.Model.TimeInputFormat = timeInputFormat;
            return this as TOut;
        }

        /// <summary>
		/// <see cref="TimePickerModel.ItemsDeltaObject"/>
		/// </summary>
		/// <param name="action"></param>
		/// <returns></returns>
		public TOut ItemsDelta(Action<TimePickerItemsDeltaWrapper> action)
        {
            if (action != null)
            {
                TimePickerItemsDeltaWrapper wrapper = new TimePickerItemsDeltaWrapper(this.Model.ItemsDeltaObject);
                action(wrapper);
            }
            return this as TOut;
        }
        #endregion //Setters (Chaining)

        #region Methods
        internal override HtmlString RenderInternal(bool useExistingElement = false)
        {
            return new HtmlString(new BaseEditorRenderer<TimePickerModel>(this._helper, this.Model).Render(useExistingElement));
        }
        #endregion //Methods
    }
}