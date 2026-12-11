#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
#endregion

namespace Infragistics.Web.Mvc
{    
	/// <summary>
	/// Wrapper for <see cref="CurrencyEditorModel"/> model.
	/// </summary>
    public class CurrencyEditorWrapper : CurrencyEditorWrapperBase<CurrencyEditorModel, CurrencyEditorWrapper>
    {
        #region Constructor
        /// <summary>
        /// Wrapper for <see cref="CurrencyEditorModel"/> model.
        /// </summary>
        /// <param name="helper"></param>
        public CurrencyEditorWrapper(HtmlHelper helper) : base(helper) { }
        #endregion

        #region Methods
        /// <summary>
        /// Render the editor with the accumulated model changes in the wrapper.
        /// </summary>
        /// <param name="useExistingElement">Flag to skip rendering the HTML element to initialize the control on.</param>
        /// <returns>HTML which creates the widget.</returns>
        public MvcHtmlString Render(bool useExistingElement = false)
        {
            return base.RenderInternal(useExistingElement);
        }
        #endregion
    }

    /// <summary>
    /// Internal generic wrapper for <see cref="CurrencyEditorModel"/> model.
    /// </summary>
    public class CurrencyEditorWrapperBase<T, TOut> : NumericEditorWrapperBase<T, TOut>
        where T : CurrencyEditorModel, new()
        where TOut : CurrencyEditorWrapperBase<T, TOut>
	{
        #region Constructor
        internal CurrencyEditorWrapperBase(HtmlHelper helper) : base(helper) { }
        #endregion //Overrides

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="CurrencyEditorModel.PositivePattern"/>
		/// </summary>
		/// <param name="positivePattern"></param>
		/// <returns></returns>
        public TOut PositivePattern(string positivePattern)
		{
			this.Model.PositivePattern = positivePattern;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="CurrencyEditorModel.CurrencySymbol"/>
		/// </summary>
		/// <param name="currencySymbol"></param>
		/// <returns></returns>
        public TOut CurrencySymbol(string currencySymbol)
		{
			this.Model.CurrencySymbol = currencySymbol;
			return this as TOut;
		}
		#endregion //Setters (Chaining)

		#region Public Methods
        internal override MvcHtmlString RenderInternal(bool useExistingElement = false)
        {
            return MvcHtmlString.Create(new BaseEditorRenderer<CurrencyEditorModel>(this._helper, this.Model).Render(useExistingElement));
        }
		#endregion // Public Methods
	}
}