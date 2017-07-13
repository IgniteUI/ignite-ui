using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Builder for the <see cref="TreeSchemaFields"/> model.
    /// </summary>
    public class TreeSchemaFieldsBuilder
    {
        #region Properties

        /// <summary>
        /// Gets or sets the <see cref="TreeSchemaFields"/> model.
        /// </summary>
        /// <value>The <see cref="TreeSchemaFields"/> model.</value>
        public List<TreeSchemaFields> Model { get; set; }

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="TreeSchemaFieldsBuilder"/> class.
        /// </summary>
        /// <param name="model">The <see cref="TreeSchemaFields"/> model.</param>
        public TreeSchemaFieldsBuilder(List<TreeSchemaFields> model)
        {
            this.Model = model;
        }

        #endregion

        #region Setters (of Chaining)

        /// <summary>
        /// Adds a new <see cref="TreeSchemaFields"/> to the model collection.
        /// </summary>
        /// <returns>self</returns>
        public TreeSchemaFieldsWrapper AddSchemaField()
        {
            TreeSchemaFields field = new TreeSchemaFields();
            this.Model.Add(field);
            return new TreeSchemaFieldsWrapper(field);
        }

        #endregion
    }
}