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
    /// Wrapper for <see cref="CurrencyEditorModel"/> model.
    /// </summary>
    public class PercentEditorWrapper : PercentEditorWrapperBase<PercentEditorModel, PercentEditorWrapper>
    {
        #region Constructor
        /// <summary>
        /// Wrapper for <see cref="CurrencyEditorModel"/> model.
        /// </summary>
        /// <param name="helper"></param>
        public PercentEditorWrapper(IHtmlHelper helper) : base(helper) { }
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
    /// Internal generic wrapper for <see cref="PercentEditorModel"/> model.
	/// </summary>
    public class PercentEditorWrapperBase<T, TOut> : NumericEditorWrapperBase<T, TOut>
        where T : PercentEditorModel, new()
        where TOut : PercentEditorWrapperBase<T, TOut>
	{
        #region Constructor
        internal PercentEditorWrapperBase(IHtmlHelper helper) : base(helper) { }
        #endregion //Overrides

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="PercentEditorModel.PositivePattern"/>
		/// </summary>
		/// <param name="positivePattern"></param>
		/// <returns></returns>
		public TOut PositivePattern(string positivePattern)
		{
			this.Model.PositivePattern = positivePattern;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="PercentEditorModel.PercentSymbol"/>
		/// </summary>
        /// <param name="percentSymbol"></param>
		/// <returns></returns>
        public TOut PercentSymbol(string percentSymbol)
		{
            this.Model.PercentSymbol = percentSymbol;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="PercentEditorModel.DisplayFactor"/>
		/// </summary>
		/// <param name="displayFactor"></param>
		/// <returns></returns>
		public TOut DisplayFactor(int? displayFactor)
		{
			this.Model.DisplayFactor = displayFactor;
			return this as TOut;
		}
		#endregion //Setters (Chaining)

        #region Public Methods
        internal override HtmlString RenderInternal(bool useExistingElement = false)
        {
            return new HtmlString(new BaseEditorRenderer<PercentEditorModel>(this._helper, this.Model).Render(useExistingElement));
        }
        #endregion // Public Methods
	}
}