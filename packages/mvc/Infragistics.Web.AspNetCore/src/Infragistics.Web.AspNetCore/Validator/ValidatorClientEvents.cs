namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Names of client events exposed by Validator (igValidator widget)
	/// </summary>
	public static class ValidatorClientEvents
	{
		/// <summary>
		/// Event which is raised on validation before default validation logic is applied.
        /// Return false in order to cancel the event and consider the field valid.
        /// Function takes arguments evt and ui. <br></br>
        /// Use ui.owner to get reference to the igValidator widget.
        /// Use ui.value to get current value in target. 
        /// Use ui.fieldOptions is populated with options for the specific field in the collection or null. 
		/// </summary>
        public const string Validating = "validating";
		/// <summary>
        /// Event which is raised after value was validated but before any action takes effect.
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.<br></br>
        /// Use ui.valid to get state.
		/// </summary>
        public const string Validated = "validated";
        /// <summary>
        /// Event raised for invalid field after value was validated but before any action takes effect.
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.<br></br>
        /// Use ui.valid to get state.
        /// </summary>
        public const string Error = "error";
        /// <summary>
        /// Event raised for valid field  after value was validated but before any action takes effect.
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.<br></br>
        /// Use ui.valid to get state.
        /// </summary>
        public const string Success = "success";
		/// <summary>
		/// Event which is raised before error message is displayed.<br></br>
		/// Return false in order to prevent error message display.<br></br>
		/// Function takes arguments evt and ui.<br></br>
		/// Use ui.message to get text of message.
		/// </summary>
		public const string ErrorShowing = "errorShowing";
		/// <summary>
		/// Event which is raised before error message is hidden.<br></br>
		/// Return false in order to keep error message displayed.<br></br>
		/// Function takes arguments evt and ui.<br></br>
		/// Use ui.message to get text of message.
		/// </summary>
		public const string ErrorHiding = "errorHiding";
		/// <summary>
		/// Event which is raised after error message was displayed.<br></br>
		/// Function takes arguments evt and ui.<br></br>
		/// Use ui.message to get text of message.
		/// </summary>
		public const string ErrorShown = "errorShown";
		/// <summary>
		/// Event which is raised after error message was hidden.<br></br>
		/// Function takes arguments evt and ui.<br></br>
		/// Use ui.message to get text of message.
		/// </summary>
		public const string ErrorHidden = "errorHidden";
        /// <summary>
        /// Event which is raised before success message is displayed.<br></br>
        /// Return false in order to prevent success message display.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.
        /// </summary>
        public const string SuccessShowing = "successShowing";
        /// <summary>
        /// Event which is raised before success message is hidden.<br></br>
        /// Return false in order to keep success message displayed.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.
        /// </summary>
        public const string SuccessHiding = "successHiding";
        /// <summary>
        /// Event which is raised after success message was displayed.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.
        /// </summary>
        public const string SuccessShown = "successShown";
        /// <summary>
        /// Event which is raised after success message was hidden.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.message to get text of message.
        /// </summary>
        public const string SuccessHidden = "successHidden";

        /// <summary>
        ///Event triggered on Validator instance level before handling a form submit event. 
        ///Return false to cancel to skip validating and potentially allow the submit if no other other validators return erros.
        ///Function takes arguments evt and ui.
        ///Use ui.owner to get reference to the igValidator widget.
        ///Use ui.target to get reference of the event target form. */
        /// </summary>
        public const string FormValidating = "formValidating";
        /// <summary>
        ///Event triggered on Validator instance level as it is about to handle a form submit event
        ///Function takes arguments evt and ui.
        ///Use ui.owner to get reference to the igValidator widget.
        ///Use ui.target to get reference of the event target form. */
        /// </summary>
        public const string FormValidated = "formValidated";
        /// <summary>
        ///Event triggered on Validator instance level as it is about to handle a form submit event
        ///Function takes arguments evt and ui.
        ///Use ui.owner to get reference to the igValidator widget.
        ///Use ui.target to get reference of the event target form. */
        /// </summary>
        public const string FormError = "formError";
        /// <summary>
        ///Event triggered on Validator instance level as it is about to handle a form submit event
        ///Function takes arguments evt and ui.
        ///Use ui.owner to get reference to the igValidator widget.
        ///Use ui.target to get reference of the event target form. */
        /// </summary>
        public const string FormSuccess = "formSuccess";
	}
}