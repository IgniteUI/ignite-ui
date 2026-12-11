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
    /// Wrapper for <see cref="NumericEditorModel"/> model.
    /// </summary>
    public class NumericEditorWrapper : NumericEditorWrapperBase<NumericEditorModel, NumericEditorWrapper>
    { 
        #region Constructor
        /// <summary>
        /// Wrapper for <see cref="NumericEditorModel"/> model.
        /// </summary>
        /// <param name="helper"></param>
        public NumericEditorWrapper(IHtmlHelper helper) : base(helper) { }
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
    /// Internal generic wrapper for <see cref="TextEditorModel"/> model.
    /// </summary>
    public class NumericEditorWrapperBase<T, TOut> : TextEditorWrapperBase<T, TOut> 
        where T : NumericEditorModel, new()
        where TOut : NumericEditorWrapperBase<T, TOut>
    {
        #region Constructor
        internal NumericEditorWrapperBase(IHtmlHelper helper) : base(helper) { }
        #endregion //Overrides

        #region Setters (Chaining)
		/// <summary>
		/// <see cref="NumericEditorModel.Regional"/>
		/// </summary>
		/// <param name="regional"></param>
		/// <returns></returns>
        public TOut Regional(object regional)
		{
			this.Model.Regional = regional;
            return this as TOut;
		}

		/// <summary>
		/// <see cref="NumericEditorModel.NegativePattern"/>
		/// </summary>
		/// <param name="negativePattern"></param>
		/// <returns></returns>
		public virtual TOut NegativePattern(string negativePattern)
		{
			this.Model.NegativePattern = negativePattern;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="NumericEditorModel.MinValue"/>
		/// </summary>
		/// <param name="minValue"></param>
		/// <returns></returns>
		public TOut MinValue(double? minValue)
		{
			this.Model.MinValue = minValue;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="NumericEditorModel.MaxValue"/>
		/// </summary>
		/// <param name="maxValue"></param>
		/// <returns></returns>
		public TOut MaxValue(double? maxValue)
		{
			this.Model.MaxValue = maxValue;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="NumericEditorModel.MaxDecimals"/>
		/// </summary>
		/// <param name="maxDecimals"></param>
		/// <returns></returns>
		public virtual TOut MaxDecimals(int? maxDecimals)
		{
			this.Model.MaxDecimals = maxDecimals;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="NumericEditorModel.MinDecimals"/>
		/// </summary>
		/// <param name="minDecimals"></param>
		/// <returns></returns>
		public virtual TOut MinDecimals(int? minDecimals)
		{
			this.Model.MinDecimals = minDecimals;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="NumericEditorModel.DataMode"/>
		/// </summary>
		/// <param name="dataMode"></param>
		/// <returns></returns>
		public TOut DataMode(NumericEditorDataMode? dataMode)
		{
			this.Model.DataMode = dataMode;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="NumericEditorModel.DecimalSeparator"/>
		/// </summary>
		/// <param name="decimalSeparator"></param>
		/// <returns></returns>
		public virtual TOut DecimalSeparator(char? decimalSeparator)
		{
			this.Model.DecimalSeparator = decimalSeparator;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="NumericEditorModel.GroupSeparator"/>
		/// </summary>
		/// <param name="groupSeparator"></param>
		/// <returns></returns>
		public virtual TOut GroupSeparator(char? groupSeparator)
		{
			if (groupSeparator != null)
			{
				this.Model.GroupSeparator = groupSeparator.ToString();
			}
			else
			{
				this.Model.GroupSeparator = null;
			}
			return this as TOut;
		}

		/// <summary>
		/// <see cref="NumericEditorModel.GroupSeparator"/>
		/// </summary>
		/// <param name="groupSeparator"></param>
		/// <returns></returns>
		public virtual TOut GroupSeparator(string groupSeparator)
		{
			this.Model.GroupSeparator = groupSeparator;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="NumericEditorModel.ScientificFormat"/>
		/// </summary>
		/// <param name="scientificFormat"></param>
		/// <returns></returns>
		public TOut ScientificFormat(NumericEditorScientificFormat? scientificFormat)
		{
			this.Model.ScientificFormat = scientificFormat;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="NumericEditorModel.SpinDelta"/>
		/// </summary>
		/// <param name="spinDelta"></param>
		/// <returns></returns>
        public TOut SpinDelta(double spinDelta)
		{
			this.Model.SpinDelta = spinDelta;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="NumericEditorModel.NegativeSign"/>
		/// </summary>
		/// <param name="negativeSign"></param>
		/// <returns></returns>
		public TOut NegativeSign(char negativeSign)
		{
			this.Model.NegativeSign = negativeSign;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="NumericEditorModel.Groups"/>
		/// </summary>
		/// <param name="groups"></param>
		/// <returns></returns>
		public virtual TOut Groups(int[] groups)
		{
			this.Model.Groups = groups;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="NumericEditorModel.RoundDecimals"/>
		/// </summary>
		/// <param name="roundDecimals"></param>
		/// <returns></returns>
		public virtual TOut RoundDecimals(bool roundDecimals)
		{
			this.Model.RoundDecimals = roundDecimals;
			return this as TOut;
		}
		#endregion //Setters (Chaining)

        #region Methods
        internal override HtmlString RenderInternal(bool useExistingElement = false)
        {
            return new HtmlString(new BaseEditorRenderer<NumericEditorModel>(this._helper, this.Model).Render(useExistingElement));
        }
        #endregion
	}
}