using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="ValidatorField"/> model.
    /// </summary>
    public class ValidatorFieldWrapper : ValidatorWrapperBase<ValidatorField, ValidatorFieldWrapper>
    {
        #region Constructor
        /// <summary>
        /// Constructor with a ValidatorField model
        /// </summary>
        /// <param name="model"></param>
        public ValidatorFieldWrapper(ValidatorField model) : base(null)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// <see cref="ValidatorField.FieldSelector"/>
        /// </summary>
        /// <param name="selector"></param>
        /// <returns></returns>
        public ValidatorFieldWrapper Selector(string selector)
        {
            this.Model.FieldSelector = selector;
            return this;
        }
        /// <summary>
        /// Provide field ID for <see cref="ValidatorField.FieldSelector"/>
        /// </summary>
        /// <param name="id"></param>
        /// <returns></returns>
        public ValidatorFieldWrapper ID(string id)
        {
            this.Model.FieldSelector = "#" + id;
            return this;
        }
        #endregion //Setters (Chaining)
    }
}