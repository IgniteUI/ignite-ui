using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using Microsoft.AspNetCore.Mvc.Rendering;

namespace Infragistics.Web.Mvc.TagHelpers.Validator
{
    [HtmlTargetElement(Constants.ValidatorTagHelper.ElementName)]
    [RestrictChildren(Constants.CreditCardValidatorRuleTagHelper.ElementName,
        Constants.CustomValidatorRuleTagHelper.ElementName,
        Constants.DateValidatorRuleTagHelper.ElementName,
        Constants.EmailValidatorRuleTagHelper.ElementName,
        Constants.EqualToValidatorRuleTagHelper.ElementName,
        Constants.LengthRangeValidatorRuleTagHelper.ElementName,
        Constants.NumberValidatorRuleTagHelper.ElementName,
        Constants.PatternValidatorRuleTagHelper.ElementName,
        Constants.RequiredValidatorRuleTagHelper.ElementName,
        Constants.ValueRangeValidatorRuleTagHelper.ElementName,
        Constants.NotificationOptionsTagHelper.ElementName)]
    public class ValidatorTagHelper : ValidatorModel
    {
        public ValidatorTagHelper(IHtmlHelper hmtlHelper) :
            base(hmtlHelper)
        {

        }

        private string _validating;

        /// <summary>
        /// Event which is raised on validation before default validation logic is applied.
        /// Return false in order to cancel the event and consider the field valid.
        /// Function takes arguments evt and ui. <br></br>
        /// Use ui.owner to get reference to the igValidator widget.
        /// Use ui.value to get current value in target. 
        /// Use ui.fieldOptions is populated with options for the specific field in the collection or null. 
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.ValidatingEventAttributeName)]
        public string Validating
        {
            get
            {
                return _validating;
            }
            set
            {
                _validating = value;
                ClientEvents.Add(ValidatorClientEvents.Validating, _validating);
            }
        }

        private string _validated;

        /// <summary>
        /// Event which is raised after value was validated but before any action takes effect.
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.<br></br>
        /// Use ui.valid to get state.
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.ValidatedEventAttributeName)]
        public string Validated
        {
            get
            {
                return _validated;
            }
            set
            {
                _validated = value;
                ClientEvents.Add(ValidatorClientEvents.Validated, _validated);
            }
        }

        private string _error;

        /// <summary>
        /// Event raised for invalid field after value was validated but before any action takes effect.
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.<br></br>
        /// Use ui.valid to get state.
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.ErrorEventAttributeName)]
        public string Error
        {
            get
            {
                return _error;
            }
            set
            {
                _error = value;
                ClientEvents.Add(ValidatorClientEvents.Error, _error);
            }
        }

        private string _success;

        /// <summary>
        /// Event raised for valid field  after value was validated but before any action takes effect.
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.<br></br>
        /// Use ui.valid to get state.
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.SuccessEventAttributeName)]
        public string Success
        {
            get
            {
                return _success;
            }
            set
            {
                _success = value;
                ClientEvents.Add(ValidatorClientEvents.Success, _success);
            }
        }

        private string _errorShowing;

        /// <summary>
        /// Event which is raised before error message is displayed.<br></br>
        /// Return false in order to prevent error message display.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.ErrorShowingEventAttributeName)]
        public string ErrorShowing
        {
            get
            {
                return _errorShowing;
            }
            set
            {
                _errorShowing = value;
                ClientEvents.Add(ValidatorClientEvents.ErrorShowing, _errorShowing);
            }
        }

        private string _errorHiding;

        /// <summary>
        /// Event which is raised before error message is hidden.<br></br>
        /// Return false in order to keep error message displayed.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.ErrorHidingEventAttributeName)]
        public string ErrorHiding
        {
            get
            {
                return _errorHiding;
            }
            set
            {
                _errorHiding = value;
                ClientEvents.Add(ValidatorClientEvents.ErrorHiding, _errorHiding);
            }
        }

        private string _errorShown;

        /// <summary>
        /// Event which is raised after error message was displayed.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.ErrorShownEventAttributeName)]
        public string ErrorShown
        {
            get
            {
                return _errorShown;
            }
            set
            {
                _errorShown = value;
                ClientEvents.Add(ValidatorClientEvents.ErrorShown, _errorShown);
            }
        }

        private string _errorHidden;

        /// <summary>
        /// Event which is raised after error message was hidden.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.ErrorHiddenEventAttributeName)]
        public string ErrorHidden
        {
            get
            {
                return _errorHidden;
            }
            set
            {
                _errorHidden = value;
                ClientEvents.Add(ValidatorClientEvents.ErrorHidden, _errorHidden);
            }
        }

        private string _successShowing;

        /// <summary>
        /// Event which is raised before success message is displayed.<br></br>
        /// Return false in order to prevent success message display.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.SuccessShowingEventAttributeName)]
        public string SuccessShowing
        {
            get
            {
                return _successShowing;
            }
            set
            {
                _successShowing = value;
                ClientEvents.Add(ValidatorClientEvents.SuccessShowing, _successShowing);
            }
        }

        private string _successHiding;

        /// <summary>
        /// Event which is raised before success message is hidden.<br></br>
        /// Return false in order to keep success message displayed.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.SuccessHidingEventAttributeName)]
        public string SuccessHiding
        {
            get
            {
                return _successHiding;
            }
            set
            {
                _successHiding = value;
                ClientEvents.Add(ValidatorClientEvents.SuccessHiding, _successHiding);
            }
        }

        private string _successShown;

        /// <summary>
        /// Event which is raised after success message was displayed.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.SuccessShownEventAttributeName)]
        public string SuccessShown
        {
            get
            {
                return _successShown;
            }
            set
            {
                _successShown = value;
                ClientEvents.Add(ValidatorClientEvents.SuccessShown, _successShown);
            }
        }

        private string _successHidden;

        /// <summary>
        /// Event which is raised after success message was hidden.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.SuccessHiddenEventAttributeName)]
        public string SuccessHidden
        {
            get
            {
                return _successHidden;
            }
            set
            {
                _successHidden = value;
                ClientEvents.Add(ValidatorClientEvents.SuccessHidden, _successHidden);
            }
        }


        private string _formValidating;

        /// <summary>
        ///Event triggered on Validator instance level before handling a form submit event. 
        ///Return false to cancel to skip validating and potentially allow the submit if no other other validators return erros.
        ///Function takes arguments evt and ui.
        ///Use ui.owner to get reference to the igValidator widget.
        ///Use ui.target to get reference of the event target form. */
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.FormValidatingEventAttributeName)]
        public string FormValidating
        {
            get
            {
                return _formValidating;
            }
            set
            {
                _formValidating = value;
                ClientEvents.Add(ValidatorClientEvents.FormValidating, _formValidating);
            }
        }

        private string _formValidated;

        /// <summary>
        ///Event triggered on Validator instance level as it is about to handle a form submit event
        ///Function takes arguments evt and ui.
        ///Use ui.owner to get reference to the igValidator widget.
        ///Use ui.target to get reference of the event target form. */
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.FormValidatedEventAttributeName)]
        public string FormValidated
        {
            get
            {
                return _formValidated;
            }
            set
            {
                _formValidated = value;
                ClientEvents.Add(ValidatorClientEvents.FormValidated, _formValidated);
            }
        }

        private string _formError;

        /// <summary>
        ///Event triggered on Validator instance level as it is about to handle a form submit event
        ///Function takes arguments evt and ui.
        ///Use ui.owner to get reference to the igValidator widget.
        ///Use ui.target to get reference of the event target form. */
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.FormErrorEventAttributeName)]
        public string FormError
        {
            get
            {
                return _formError;
            }
            set
            {
                _formError = value;
                ClientEvents.Add(ValidatorClientEvents.FormError, _formError);
            }
        }

        private string _formSuccess;

        /// <summary>
        ///Event triggered on Validator instance level as it is about to handle a form submit event
        ///Function takes arguments evt and ui.
        ///Use ui.owner to get reference to the igValidator widget.
        ///Use ui.target to get reference of the event target form. */
        /// </summary>
        [HtmlAttributeName(Constants.ValidatorTagHelper.FormSuccessEventAttributeName)]
        public string FormSuccess
        {
            get
            {
                return _formSuccess;
            }
            set
            {
                _formSuccess = value;
                ClientEvents.Add(ValidatorClientEvents.FormSuccess, _formSuccess);
            }
        }

        public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            this.ContextualizeViewContext();

            context.Items.Add<EditorValidatorOptions>(this);
            await output.GetChildContentAsync();

            var renderer = new ValidatorRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }

    }
}
