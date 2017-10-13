using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="CheckBoxEditorModel"/> model.
    /// </summary>
    public class CheckBoxEditorWrapper : CheckBoxEditorWrapperBase<CheckBoxEditorModel, CheckBoxEditorWrapper>
    {
		#region Constructor
        /// <summary>
        /// Wrapper for <see cref="CheckBoxEditorModel"/> model.
        /// </summary>
		/// <param name="helper"></param>
        public CheckBoxEditorWrapper(IHtmlHelper helper) : base(helper) { }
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
    /// Internal generic wrapper for <see cref="CurrencyEditorModel"/> model.
    /// </summary>
    public class CheckBoxEditorWrapperBase<T, TOut> : BaseEditorWrapper<T, TOut>
        where T : CheckBoxEditorModel, new()
        where TOut : CheckBoxEditorWrapperBase<T, TOut>
    { 
        #region Constructor
        internal CheckBoxEditorWrapperBase(IHtmlHelper helper) : base(helper) { }
        #endregion //Overrides

		#region Setters (Chaining): string

        /// <summary>
        /// <see cref="CheckBoxEditorModel.Checked"/>
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        public TOut Checked(bool value)
        {
            this.Model.Checked = value;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="CheckBoxEditorModel.Size"/>
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        public TOut Size(CheckBoxEditorSize value)
        {
            this.Model.Size = value;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="CheckBoxEditorModel.IconClass"/>
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        public TOut IconClass(string value)
        {
            this.Model.IconClass = value;
            return this as TOut;
        }

        #endregion //Setters (Chaining): string

        #region 
        internal override HtmlString RenderInternal(bool useExistingElement = false)
        {
            return new HtmlString(new BaseEditorRenderer<CheckBoxEditorModel>(this._helper, this.Model).Render(useExistingElement));
        }
        #endregion
    }
}