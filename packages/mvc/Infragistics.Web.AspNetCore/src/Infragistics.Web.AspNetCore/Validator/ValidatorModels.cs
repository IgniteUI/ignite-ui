using System;
using System.Collections.Generic;
using System.Text;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;
using Infragistics.Web.Mvc.Framework;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Class describing the options available for the Validator widget.
    /// </summary>
#if MOBILE
	internal class ValidatorModel : EditorValidatorOptions
	{
#else
    public class ValidatorModel : EditorValidatorOptions
    {
        #region Constructors
        /// <summary>
        /// Default constructor
        /// </summary>
        public ValidatorModel()
        {

        }

        /// <summary>
        /// Constructor for injecting IHtmlHelper dependency into TagHelper
        /// </summary>
        /// <param name="htmlHelper">The HtmlHelper</param>
        public ValidatorModel(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {

        }
        #endregion

        /// <summary>
        /// Sets the ID of the target control.
        /// </summary>
        public string ID { get; set; }
#endif
        /// <summary>
        /// The fields for the validator
        /// </summary>
        public List<ValidatorField> Fields
        {
            get { return GetIEnumerable<List<ValidatorField>>("fields"); }
            set { SetIEnumerable("fields", value); }
        }
    }

    #region ValidatorField
    /// <summary>
    /// Class describing the field options for the Validator widget.
    /// </summary>
#if MOBILE
	internal class ValidatorField : ValidatorOptionsBase
#else
    public class ValidatorField : ValidatorOptionsBase
#endif
    {
        /// <summary>
        /// Selector for the field target
        /// </summary>
        public string FieldSelector
        {
            get { return GetString("selector"); }
            set { SetString("selector", value); }
        }

    }
    #endregion ValidatorField

    #region EditorValidatorOptions
    /// <summary>
    /// Class describing the options available for the Validator when cofigured through another widget.
    /// </summary>
#if MOBILE
	internal class EditorValidatorOptions : ValidatorOptionsBase
#else
    public class EditorValidatorOptions : ValidatorOptionsBase
#endif
    {
        #region Constructors
        /// <summary>
        /// Default constructor
        /// </summary>
        public EditorValidatorOptions()
        {

        }

        /// <summary>
        /// Constructor for injecting IHtmlHelper dependency into TagHelper
        /// </summary>
        /// <param name="htmlHelper">The HtmlHelper</param>
        public EditorValidatorOptions(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {

        }
        #endregion

        /// <summary>
        /// Options to show an asterisks indication next to required fields. <br></br>
        /// Note: Indicators are not supported on grouped controls such as checkbox or radio button sets and the igRating control.
        /// </summary>
        public bool? RequiredIndication
        {
            get { return GetBool("requiredIndication"); }
            set { SetBool("requiredIndication", value); }
        }

        /// <summary>
        /// Options to show an optinal label indication next to optional fields. 
        /// Note: Indicators are not supported on grouped controls such as checkbox or radio button sets and the igRating control.
        /// </summary>
        public bool? OptionalIndication
        {
            get { return GetBool("optionalIndication"); }
            set { SetBool("optionalIndication", value); }
        }
#if !MOBILE
        /// <summary>
        /// Options for the igNotifier used to show error messages.
        /// </summary>
        [HtmlAttributeNotBound]
        public NotifierModel NotificationOptions
        {
            get { return GetModel<NotifierModel>("notificationOptions"); }
            set { SetModel("notificationOptions", value); }
        }
#endif
    }
    #endregion EditorValidatorOptions

    #region ValidatorOptionsBase
    /// <summary>
    /// Base options available for the Validator when cofigured through another widget.
    /// </summary>
#if DNX4
	[Serializable]
#endif
#if MOBILE
	internal class ValidatorOptionsBase : MobileModelWidgetBase
#else
    public class ValidatorOptionsBase : LocalizationBaseModel
#endif
	{
        #region Constructors
        /// <summary>
        /// Default constructor
        /// </summary>
        public ValidatorOptionsBase()
        {

        }

        /// <summary>
        /// Constructor for injecting IHtmlHelper dependency into TagHelper
        /// </summary>
        /// <param name="htmlHelper">The HtmlHelper</param>
        public ValidatorOptionsBase(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {

        }
        #endregion

        #region Public Properties
        /// <summary>
        /// Gets or sets validation minimum input length. Validation won't be triggered for input before that value is reached on change and blur. <br></br>
        /// Note: This will have no effect on required fields on form submit.
        /// </summary>
        public int? Threshold
        {
            get { return GetInt("threshold"); }
            set { SetInt("threshold", value); }
        }

        /// <summary>
        /// Sets the minimum and maximum value allowed in the target control.
        /// </summary>
        [HtmlAttributeNotBound]
        public ValueRangeValidatorRule ValueRange
        {
            get { return GetModel<ValueRangeValidatorRule>("valueRange"); }
            set { SetModel("valueRange", value); }
        }

        /// <summary>
        /// Gets or sets minimum and maximum length of text or number of selected items. Null or 0 values are ignored.
        /// </summary>
        /// <remarks>
        /// <p class="body">Maximum number of characters in the target element if target allows to enter text (INPUT, TEXTAREA), or maximum number of selected items when target is SELECT-multiple or checkboxes with same name.</p>
        /// </remarks>
        [HtmlAttributeNotBound]
        public LengthRangeValidatorRule LengthRange
        {
            get { return GetModel<LengthRangeValidatorRule>("lengthRange"); }
            set { SetModel("lengthRange", value); }
        }

        /// <summary>
        /// Requires the value in this field to be the same as another input element or editor control.
        /// </summary>
        [HtmlAttributeNotBound]
        public ValidatorRule Required
        {
            get { return GetModel<ValidatorRule>("required"); }
            set { SetModel("required", value); }
        }

        /// <summary>
        /// Sets validation for not empty value in target control. Default value is false and validation is disabled.
        /// </summary>
        [HtmlAttributeNotBound]
        public EqualToValidatorRule EqualTo
        {
            get { return GetModel<EqualToValidatorRule>("equalTo"); }
            set { SetModel("equalTo", value); }
        }

        /// <summary>
        /// Gets or sets a custom function to perform validation. <br></br>
        /// Use "this" to reference the calling validator and the value and optional field settings arguement to determine and return the state of the field.
        /// </summary>
        [HtmlAttributeNotBound]
        public CustomValidatorRule Custom
        {
            get { return GetModel<CustomValidatorRule>("custom"); }
            set { SetModel("custom", value); }
        }

        /// <summary>
        /// Sets the custom error message.
        /// </summary>
        public string ErrorMessage
        {
            get { return GetStringWithEscapeFilter("errorMessage"); }
            set { SetStringWithEscapeFilter("errorMessage", value); }
        }

        /// <summary>
        /// Sets text for success message.
        /// </summary>
        public string SuccessMessage
        {
            get { return GetStringWithEscapeFilter("successMessage"); }
            set { SetStringWithEscapeFilter("successMessage", value); }
        }

        /// <summary>
        /// Sets the javascript regular expression which method "test()" will be used for validation of value in control.
        /// </summary>
        [HtmlAttributeNotBound]
        public PatternValidatorRule Pattern
        {
            get { return GetModel<PatternValidatorRule>("pattern"); }
            set { SetModel("pattern", value); }
        }

        /// <summary>
        /// Gets or sets option to validate if value is a date. This can help guide the valueRange validation. <br></br>
        /// Note: Dependat on JavaScript Date parsing which will accept a wide range of values.
        /// </summary>
        [HtmlAttributeNotBound]
        public ValidatorRule Date
        {
            get { return GetModel<ValidatorRule>("date"); }
            set { SetModel("date", value); }
        }

        /// <summary>
        /// Gets or sets option to validate if value is an email.
        /// </summary>
        [HtmlAttributeNotBound]
        public ValidatorRule Email
        {
            get { return GetModel<ValidatorRule>("email"); }
            set { SetModel("email", value); }
        }

        /// <summary>
        /// Gets or sets option to validate if value is a Credit Card number. <br></br>
        /// Note: This rule will only validate the checksum of the number using Luhn algorithm irregardless of type.
        /// </summary>
        [HtmlAttributeNotBound]
        public ValidatorRule CreditCard
        {
            get { return GetModel<ValidatorRule>("creditCard"); }
            set { SetModel("creditCard", value); }
        }

        /// <summary>
        /// Gets or sets option to validate if value is a date. This can help guide the valueRange validation. <br></br>
        /// Note: Dependent on JavaScript Date parsing which will accept a wide range of values.
        /// </summary>
        [HtmlAttributeNotBound]
        public NumberValidatorRule Number
        {
            get { return GetModel<NumberValidatorRule>("number"); }
            set { SetModel("number", value); }
        }

        /// <summary>
        ///  Gets or sets custom jQuery element, which innerHTML will be used to show validation messages. That can be SPAN, LABEL or DIV.
        /// </summary>
        /// <remarks>
        /// </remarks>
        public string MessageTarget
        {
            get { return GetString("messageTarget"); }
            set { SetString("messageTarget", value); }
        }

        /// <summary>
        /// Gets/Sets if all rules for a field should be checked, so even if one fails the rest will continue executing.
        /// Note: This will not force checks on an empty field for rules that don't normally execute without a value.
        /// </summary>
        public bool? ExecuteAllRules
        {
            get { return GetBool("executeAllRules"); }
            set { SetBool("executeAllRules", value); }
        }

        /// <summary>
        /// Sets option to triggers validation when control loses focus.
        /// </summary>
        /// <remarks>
        /// <p class="body">True: validate onblur event of browser, false: do not validate on blur. Default value is true.</p>
        /// </remarks>
        public bool? OnBlur
        {
            get { return GetBool("onblur"); }
            set { SetBool("onblur", value); }
        }

        /// <summary>
        /// Sets option to triggers validation when value in control changes.
        /// </summary>
        /// <remarks>
        /// <p class="body">True: validate onchange, onkeydown, etc. events of browser, false: do not validate on change. Default value is false.</p>
        /// </remarks>
        public bool? OnChange
        {
            get { return GetBool("onchange"); }
            set { SetBool("onchange", value); }
        }

        /// <summary>
        /// Sets option to triggers validation when the onsubmit event is raised on client.
        /// </summary>
        /// <remarks>
        /// <p class="body">True: validate onsubmit event of browser, false: do not validate onsubmit. Default value is true.</p>
        /// </remarks>
        public bool? OnSubmit
        {
            get { return GetBool("onsubmit"); }
            set { SetBool("onsubmit", value); }
        }
        #endregion // Public Properties
    }
    #endregion ValidatorOptionsBase

}