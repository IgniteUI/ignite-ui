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
    /// Wrapper for <see cref="MaskEditorModel"/> model.
    /// </summary>
    public class MaskEditorWrapper : MaskEditorWrapperBase<MaskEditorModel, MaskEditorWrapper>
    {
        #region Constructor
        /// <summary>
        /// Wrapper for <see cref="MaskEditorModel"/> model.
        /// </summary>
        /// <param name="helper"></param>
        public MaskEditorWrapper(HtmlHelper helper) : base(helper) { }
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
    /// Internal generic wrapper for <see cref="MaskEditorModel"/> model.
    /// </summary>
    public class MaskEditorWrapperBase<T, TOut> : TextEditorWrapperBase<T, TOut> 
        where T : MaskEditorModel, new()
        where TOut : MaskEditorWrapperBase<T, TOut>
    {
        #region Constructor
        internal MaskEditorWrapperBase(HtmlHelper helper) : base(helper) { }
        #endregion //Overrides

        #region Setters (Chaining)
        /// <summary>
        /// <see cref="MaskEditorModel.Regional"/>
        /// </summary>
        /// <param name="regional"></param>
        /// <returns></returns>
        public TOut Regional(object regional)
        {
            this.Model.Regional = regional;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="MaskEditorModel.InputMask"/>
        /// </summary>
        /// <param name="inputMask"></param>
        /// <returns></returns>
        public virtual TOut InputMask(string inputMask)
        {
            this.Model.InputMask = inputMask;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="MaskEditorModel.DataMode"/>
        /// </summary>
        /// <param name="dataMode"></param>
        /// <returns></returns>
        public TOut DataMode(MaskEditorDataMode? dataMode)
        {
            this.Model.DataMode = dataMode;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="MaskEditorModel.UnfilledCharsPrompt"/>
        /// </summary>
        /// <param name="unfilledCharsPrompt"></param>
        /// <returns></returns>
        public virtual TOut UnfilledCharsPrompt(char? unfilledCharsPrompt)
        {
            this.Model.UnfilledCharsPrompt = unfilledCharsPrompt;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="MaskEditorModel.PadCharacter"/>
        /// </summary>
        /// <param name="padChar"></param>
        /// <returns></returns>
        public virtual TOut PadCharacter(char? padChar)
        {
            this.Model.PadCharacter = padChar;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="MaskEditorModel.EmptyCharacter"/>
        /// </summary>
        /// <param name="emptyChar"></param>
        /// <returns></returns>
        public virtual TOut EmptyCharacter(char? emptyChar)
        {
            this.Model.EmptyCharacter = emptyChar;
            return this as TOut;
        }
        #endregion //Setters (Chaining)

        #region Methods
        internal override MvcHtmlString RenderInternal(bool useExistingElement = false)
        {
            return MvcHtmlString.Create(new BaseEditorRenderer<MaskEditorModel>(this._helper, this.Model).Render(useExistingElement));
        }
        #endregion
    }
}