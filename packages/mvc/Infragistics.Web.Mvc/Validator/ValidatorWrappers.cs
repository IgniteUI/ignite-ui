#region using
using System.Web.Mvc;
using System;
using System.Collections.Generic;
#endregion

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	/// <summary>
	/// Wrapper for <see cref="ValidatorModel"/> model.
	/// </summary>
#if MOBILE
	internal class ValidatorWrapper : ValidatorWrapperBase<ValidatorWrapper>
#else
    public class ValidatorWrapper : ValidatorOptionsBaseWrapper<ValidatorModel, ValidatorWrapper>

#endif
    {
        #region Constructor
		/// <summary>
        /// Base class for Editor MVC Chaining helpers.
		/// </summary>
		/// <param name="helper"></param>
        public ValidatorWrapper(HtmlHelper helper) : base(helper) { }
		#endregion


        #region Public Methods
        /// <summary>
        /// <see cref="ValidatorModel.ID"/>
        /// </summary>
        /// <param name="id"></param>
        /// <returns></returns>
        public ValidatorWrapper ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// A list of validator <see cref="ValidatorModel.Fields"/> with options
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public ValidatorWrapper Fields(Action<ValidatorFieldBuilder> builder)
        {
            var b = new ValidatorFieldBuilder();
            builder(b);
            this.Model.Fields = b.Model;
            return this;
        }
        /// <summary>
        /// Render the validator widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>A HTML script tag that adds the validator widget.</returns>
        public MvcHtmlString Render()
        {
            return MvcHtmlString.Create(new ValidatorRenderer(this._helper, this.Model).Render());
        }
        #endregion // Public Methods
    }

    /// <summary>
    /// Options wrapper for <see cref="EditorValidatorOptions" /> used to intialize validator in other controls.
    /// </summary>
    public class EditorValidatorOptionsWrapper : ValidatorOptionsBaseWrapper<EditorValidatorOptions, EditorValidatorOptionsWrapper>
    {
         #region Constructors
        /// <summary>
        /// Creates a new instance of the ValidatorOptionsWrapper class
        /// </summary>
        /// <param name="model"></param>
        public EditorValidatorOptionsWrapper(EditorValidatorOptions model) : base(null) 
        {
            this.Model = model;
        }
        #endregion Constructors
    }

    /// <summary>
    /// Internal options wrapper for <see cref="EditorValidatorOptions" />
    /// </summary>
    public class ValidatorOptionsBaseWrapper<T, TOut> : ValidatorWrapperBase<T, TOut>
        where T : EditorValidatorOptions, new()
        where TOut : ValidatorOptionsBaseWrapper<T, TOut>
    {
        #region Constructors
        /// <summary>
        /// Creates a new instance of the ValidatorOptionsWrapper class
        /// </summary>
        /// <param name="helper"></param>
        internal ValidatorOptionsBaseWrapper(HtmlHelper helper) : base(helper) { }
        #endregion Constructors

        #region Setters (Chaining)
        /// <summary>
        /// <see cref="EditorValidatorOptions.RequiredIndication"/>
        /// </summary>
        /// <param name="requiredIndication"></param>
        /// <returns></returns>
        public TOut RequiredIndication(bool? requiredIndication)
        {
            this.Model.RequiredIndication = requiredIndication;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="EditorValidatorOptions.OptionalIndication"/>
        /// </summary>
        /// <param name="optionalIndication"></param>
        /// <returns></returns>
        public TOut OptionalIndication(bool? optionalIndication)
        {
            this.Model.OptionalIndication = optionalIndication;
            return this as TOut;
        }
        #endregion Setters (Chaining)
    }

    /// <summary>
    /// Internal implementation of the wrapper for <see cref="ValidatorModel"/> model.
    /// </summary>
    public class ValidatorWrapperBase<T, TOut>
        where T : ValidatorOptionsBase, new()
        where TOut : ValidatorWrapperBase<T, TOut>
    {
        #region Members
        internal HtmlHelper _helper;
        #endregion

        #region Properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public T Model { get; set; }
        #endregion

        #region Constructor
        internal ValidatorWrapperBase(HtmlHelper helper)
		{
			this._helper = helper;
            this.Model = new T();
		}
		#endregion

		#region Setters (Chaining)
        /// <summary>
        /// <see cref="ValidatorOptionsBase.ValueRange"/>
        /// </summary>
        /// <param name="minValue">Minimum value. This value can be null</param>
        /// <param name="errorMessage">Optional error message</param>
        /// <returns></returns>
        public TOut ValueRange(DateTime? minValue, string errorMessage = "")
        {
            this.Model.ValueRange = new ValueRangeValidatorRule(minValue, null, errorMessage);
            return this as TOut;
        }

        /// <summary>
        /// <see cref="ValidatorOptionsBase.ValueRange"/>
        /// </summary>
        /// <param name="minValue">Minimum value. This value can be null</param>
        /// <param name="maxValue">Maximum value</param>
        /// <param name="errorMessage">Optional error message</param>
        /// <returns></returns>
        public TOut ValueRange(DateTime? minValue, DateTime? maxValue, string errorMessage = "")
        {
            this.Model.ValueRange = new ValueRangeValidatorRule(minValue, maxValue, errorMessage);
            return this as TOut;
        }

		/// <summary>
        /// <see cref="ValidatorOptionsBase.ValueRange"/>
        /// </summary>
        /// <param name="minValue">Minimum value. This value can be null</param>
        /// <param name="errorMessage">Optional error message</param>
		/// <returns></returns>
        public TOut ValueRange(double? minValue, string errorMessage = "")
		{
            this.Model.ValueRange = new ValueRangeValidatorRule(minValue, null, errorMessage);
			return this as TOut;
		}

        /// <summary>
        /// <see cref="ValidatorOptionsBase.ValueRange"/>
        /// </summary>
        /// <param name="minValue">Minimum value. This value can be null</param>
        /// <param name="maxValue">Maximum value</param>
        /// <param name="errorMessage">Optional error message</param>
        /// <returns></returns>
        public TOut ValueRange(double? minValue, double? maxValue, string errorMessage = "")
        {
            this.Model.ValueRange = new ValueRangeValidatorRule(minValue, maxValue, errorMessage);
            return this as TOut;
        }

        /// <summary>
        /// <see cref="ValidatorOptionsBase.LengthRange"/>
        /// </summary>
        /// <param name="minLength">Minimum length or number of selected items</param>
        /// <param name="errorMessage">Optional error message</param>
        /// <returns></returns>
        public TOut LengthRange(int? minLength, string errorMessage = "")
        {
            this.Model.LengthRange = new LengthRangeValidatorRule(minLength, null, errorMessage);
            return this as TOut;
        }

        /// <summary>
        /// <see cref="ValidatorOptionsBase.LengthRange"/>
        /// </summary>
        /// <param name="minLength">Minimum length or number of selected items. This value can be null</param>
        /// <param name="maxLength">Maximum length or number of selected items</param>
        /// <param name="errorMessage">Optional error message</param>
        /// <returns></returns>
        public TOut LengthRange(int? minLength, int? maxLength, string errorMessage = "")
        {
            this.Model.LengthRange = new LengthRangeValidatorRule(minLength, maxLength, errorMessage);
            return this as TOut;
        }


		/// <summary>
		/// <see cref="ValidatorOptionsBase.Required"/>
		/// </summary>
        /// <param name="required"></param>
        /// <param name="errorMessage"></param>
		/// <returns></returns>
        public TOut Required(bool? required, string errorMessage = "")
		{
            this.Model.Required = required == true ? new ValidatorRule(errorMessage) : null;
			return this as TOut;
		}

        /// <summary>
        /// <see cref="ValidatorOptionsBase.Threshold"/>
        /// </summary>
        /// <param name="threshold"></param>
        /// <returns></returns>
        public TOut Threshold(int? threshold)
        {
            this.Model.Threshold = threshold;
            return this as TOut;
        }

		/// <summary>
		/// <see cref="ValidatorOptionsBase.ErrorMessage"/>
		/// </summary>
		/// <param name="errorMessage"></param>
		/// <returns></returns>
		public TOut ErrorMessage(string errorMessage)
		{
			this.Model.ErrorMessage = errorMessage;
			return this as TOut;
		}

        /// <summary>
        /// <see cref="ValidatorOptionsBase.SuccessMessage"/>
        /// </summary>
        /// <param name="successMessage"></param>
        /// <returns></returns>
        public TOut SuccessMessage(string successMessage)
        {
            this.Model.SuccessMessage = successMessage;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="ValidatorOptionsBase.MessageTarget"/>
        /// </summary>
        /// <param name="messageTarget"></param>
        /// <returns></returns>
        public TOut MessageTarget(string messageTarget)
        {
            this.Model.MessageTarget = messageTarget;
            return this as TOut;
        }

		/// <summary>
        /// <see cref="ValidatorOptionsBase.Pattern"/>
		/// </summary>
        /// <param name="pattern"></param>
        /// <param name="errorMessage"></param>
		/// <returns></returns>
        public TOut Pattern(string pattern, string errorMessage = "")
		{
			this.Model.Pattern = new PatternValidatorRule(pattern, errorMessage);
			return this as TOut;
		}

        /// <summary>
        /// <see cref="ValidatorOptionsBase.EqualTo"/>
        /// </summary>
        /// <param name="selector"></param>
        /// <param name="errorMessage"></param>
        /// <returns></returns>
        public TOut EqualTo(string selector, string errorMessage = "")
        {
            this.Model.EqualTo = new EqualToValidatorRule(selector, errorMessage);
            return this as TOut;
        }

        /// <summary>
        /// <see cref="ValidatorOptionsBase.Custom"/>
        /// </summary>
        /// <param name="method"></param>
        /// <param name="errorMessage"></param>
        /// <returns></returns>
        public TOut Custom(string method, string errorMessage = "")
        {
            this.Model.Custom = new CustomValidatorRule(method, errorMessage);
            return this as TOut;
        }

        /// <summary>
        /// <see cref="ValidatorOptionsBase.Number"/>
        /// </summary>
        /// <param name="isNumber"></param>
        /// <param name="errorMessage"></param>
        /// <returns></returns>
        public TOut Number(bool? isNumber, string errorMessage = "")
        {
            this.Model.Number = isNumber == true ? new NumberValidatorRule(errorMessage) : null;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="ValidatorOptionsBase.Number"/>
        /// </summary>
        /// <param name="isNumber"></param>
        /// <param name="errorMessage"></param>
        /// <param name="decimalSeparator"></param>
        /// <param name="thousandsSeparator"></param>
        /// <returns></returns>
        public TOut Number(bool? isNumber, char? decimalSeparator, char? thousandsSeparator, string errorMessage = "")
        {
            this.Model.Number = isNumber == true ? new NumberValidatorRule(decimalSeparator, thousandsSeparator, errorMessage) : null;
            return this as TOut;
        }

		/// <summary>
        /// <see cref="ValidatorOptionsBase.Date"/>
		/// </summary>
        /// <param name="isDate"></param>
        /// <param name="errorMessage"></param>
		/// <returns></returns>
		public TOut Date(bool? isDate, string errorMessage = "")
		{
            this.Model.Date = isDate == true ? new ValidatorRule(errorMessage) : null;
			return this as TOut;
		}

        /// <summary>
        /// <see cref="ValidatorOptionsBase.Email"/>
        /// </summary>
        /// <param name="isEmail"></param>
        /// <param name="errorMessage"></param>
        /// <returns></returns>
        public TOut Email(bool? isEmail, string errorMessage = "")
        {
            this.Model.Email = isEmail == true ? new ValidatorRule(errorMessage) : null;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="ValidatorOptionsBase.CreditCard"/>
        /// </summary>
		/// <param name="isCreditCard"></param>
        /// <param name="errorMessage"></param>
        /// <returns></returns>
		public TOut CreditCard(bool? isCreditCard, string errorMessage = "")
        {
			this.Model.CreditCard = isCreditCard == true ? new ValidatorRule(errorMessage) : null;
            return this as TOut;
        }

		/// <summary>
		/// <see cref="ValidatorOptionsBase.ExecuteAllRules"/>
		/// </summary>
		/// <param name="executeAllRules"></param>
		/// <returns></returns>
		public TOut ExecuteAllRules(bool? executeAllRules)
		{
			this.Model.ExecuteAllRules = executeAllRules;
			return this as TOut;
		}

		/// <summary>
        /// <see cref="ValidatorOptionsBase.OnBlur"/>
		/// </summary>
		/// <param name="onBlur"></param>
		/// <returns></returns>
        public TOut OnBlur(bool? onBlur)
		{
			this.Model.OnBlur = onBlur;
			return this as TOut;
		}

		/// <summary>
        /// <see cref="ValidatorOptionsBase.OnChange"/>
		/// </summary>
		/// <param name="onChange"></param>
		/// <returns></returns>
        public TOut OnChange(bool? onChange)
		{
			this.Model.OnChange = onChange;
			return this as TOut;
		}

		/// <summary>
        /// <see cref="ValidatorOptionsBase.OnSubmit"/>
		/// </summary>
		/// <param name="onSubmit"></param>
		/// <returns></returns>
        public TOut OnSubmit(bool? onSubmit)
		{
			this.Model.OnSubmit = onSubmit;
			return this as TOut;
		}

        /// <summary>
        /// <see cref="ValidatorOptionsBase.NotificationOptions"/>
        /// </summary>
        /// <param name="action"></param>
        /// <returns></returns>
        public TOut NotificationOptions(Action<NotifierOptionsWrapper> action)
        {
            if (action != null)
            {
                NotifierOptionsWrapper wrapper = new NotifierOptionsWrapper(this.Model.NotificationOptions);
                action(wrapper);
            }
            return this as TOut;
        }
		#endregion //Setters (Chaining)
    }
}