using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Builder for <see cref="ValidatorField"/> model.
    /// </summary>
    public class ValidatorFieldBuilder
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this builder.
        /// </summary>
        public List<ValidatorField> Model = new List<ValidatorField>();
        #endregion
        
        #region Setters (Chaining)
        /// <summary>
        /// Adds a new <see cref="ValidatorField"/> to the collection
        /// </summary>
        /// <returns></returns>
        public ValidatorFieldWrapper Field()
        {
            ValidatorField item = new ValidatorField();
            this.Model.Add(item);
            return new ValidatorFieldWrapper(item);
        }
        /// <summary>
        /// Adds a new <see cref="ValidatorField"/> to the collection with <see cref="ValidatorField.FieldSelector"/>
        /// </summary>
        /// <returns></returns>
        public ValidatorFieldWrapper Field(string selector)
        {
            ValidatorField item = new ValidatorField();
            item.FieldSelector = selector;
            this.Model.Add(item);
            return new ValidatorFieldWrapper(item);
        }
        #endregion //Setters (Chaining)
    }
}