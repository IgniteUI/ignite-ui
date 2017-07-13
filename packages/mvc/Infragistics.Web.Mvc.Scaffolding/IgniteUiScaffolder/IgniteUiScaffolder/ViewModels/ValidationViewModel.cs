namespace IgniteUiScaffolder.ViewModels
{
    using System;
    using System.Collections;
    using System.Collections.Generic;
    using System.ComponentModel;
    using System.ComponentModel.DataAnnotations;
    using System.Linq;
    using System.Runtime.CompilerServices;


    /// <summary>
    /// Base class for validation
    /// </summary>
    public abstract class ValidationViewModel : BaseViewModel, INotifyDataErrorInfo
    {
        private Dictionary<string, List<string>> errors = new Dictionary<string, List<string>>();

        /// <summary>
        /// Event raised when errors are changed
        /// </summary>
        public event EventHandler<DataErrorsChangedEventArgs> ErrorsChanged;

        private object threadLock = new object();

        /// <summary>
        /// Is the model view valid
        /// </summary>
        public bool IsValid
        {
            get
            {
                return !this.HasErrors;
            }
        }

        /// <summary>
        /// Handler for errors changed event
        /// </summary>
        /// <param name="propertyName">The name of the property</param>
        public void OnErrorsChanged(string propertyName)
        {
            this.OnPropertyChanged("IsValid");

            if (this.ErrorsChanged != null)
            {
                this.ErrorsChanged(this, new DataErrorsChangedEventArgs(propertyName));
            }
        }

        /// <summary>
        /// Method for crearing the errors for specific field
        /// </summary>
        /// <param name="propertyName">The field name</param>
        protected void ClearError(string propertyName)
        {
            lock (this.threadLock)
            {
                if (!this.errors.ContainsKey(propertyName))
                {
                    return;
                }


                this.errors.Remove(propertyName);
            }

            this.OnErrorsChanged(propertyName);
        }

        /// <summary>
        /// IEnumerable of the name of the errors 
        /// </summary>
        /// <param name="propertyName"></param>
        /// <returns>
        /// If there is no property name specified, returns all errors. 
        /// If there is a property name specified, returns all errors for the property.
        /// If the no such property name returns null.
        /// </returns>
        public IEnumerable GetErrors(string propertyName)
        {
            if (string.IsNullOrEmpty(propertyName))
            {
                return this.errors.SelectMany(err => err.Value.ToList());
            }

            if (this.errors.ContainsKey(propertyName) &&
                this.errors[propertyName] != null &&
                this.errors[propertyName].Count > 0)
            {
                return this.errors[propertyName].ToList();
            }

            return null;
        }

        /// <summary>
        /// Gets if there are any errors
        /// </summary>
        public bool HasErrors
        {
            get
            {
                return this.errors.Any(propErrors => propErrors.Value != null &&
                                                     propErrors.Value.Count > 0);
            }
        }

        /// <summary>
        /// Validating specific property
        /// </summary>
        /// <param name="value">The property value</param>
        /// <param name="propertyName">The name of property</param>
        public void ValidateProperty(object value, [CallerMemberName] string propertyName = null)
        {
            lock (this.threadLock)
            {
                var validationContext = new ValidationContext(this, null, null);
                validationContext.MemberName = propertyName;

                var validationResults = new List<ValidationResult>();
                Validator.TryValidateProperty(value, validationContext, validationResults);

                // clear previous errors from tested property
                if (this.errors.ContainsKey(propertyName))
                {
                    this.errors.Remove(propertyName);
                }

                this.OnErrorsChanged(propertyName);
                this.HandleValidationResults(validationResults);
            }
        }

        /// <summary>
        /// Validate all properties in the ViewModel
        /// </summary>
        public void Validate()
        {
            lock (this.threadLock)
            {
                var validationContext = new ValidationContext(this, null, null);
                var validationResults = new List<ValidationResult>();
                Validator.TryValidateObject(this, validationContext, validationResults, true);

                // clear all previous errors
                var propNames = this.errors.Keys.ToList();
                this.errors.Clear();
                propNames.ForEach(this.OnErrorsChanged);
                this.HandleValidationResults(validationResults);
            }
        }

        private void HandleValidationResults(List<ValidationResult> validationResults)
        {
            // Group validation results by property names
            var resultsByPropNames = from res in validationResults
                                     from mname in res.MemberNames
                                     group res by mname
                                         into g
                                         select g;

            // add errors to dictionary and inform  binding engine about errors
            foreach (var prop in resultsByPropNames)
            {
                var messages = prop.Select(r => r.ErrorMessage).ToList();
                this.errors.Add(prop.Key, messages);
                this.OnErrorsChanged(prop.Key);
            }
        }
    }
}
