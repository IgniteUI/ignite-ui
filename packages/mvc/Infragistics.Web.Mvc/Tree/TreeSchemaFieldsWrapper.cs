using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for the <see cref="TreeSchemaFields"/> model.
    /// </summary>
    public class TreeSchemaFieldsWrapper
    {
        #region Properties

        /// <summary>
        /// Gets or sets the <see cref="TreeSchemaFields"/> model.
        /// </summary>
        /// <value>The model.</value>
        public TreeSchemaFields Model { get; set; }

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="TreeSchemaFieldsWrapper"/> class.
        /// </summary>
        /// <param name="model">The <see cref="TreeSchemaFields"/> model.</param>
        public TreeSchemaFieldsWrapper(TreeSchemaFields model)
        {
            this.Model = model;
        }

        #endregion

        #region Setters (for Chaining)

        /// <summary>
        /// Sets the <see cref="TreeSchemaFields.Name"/>.
        /// </summary>
        /// <param name="name">The name.</param>
        /// <returns>self</returns>
        public TreeSchemaFieldsWrapper Name(string name)
        {
            this.Model.Name = name;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="TreeSchemaFields.Type"/>.
        /// </summary>
        /// <param name="type">The type.</param>
        /// <returns>self</returns>
        public TreeSchemaFieldsWrapper Type(string type)
        {
            this.Model.Type = type;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="TreeSchemaFields.XPath"/>
        /// </summary>
        /// <param name="xpath">The xpath.</param>
        /// <returns>self</returns>
        public TreeSchemaFieldsWrapper XPath(string xpath)
        {
            this.Model.XPath = xpath;
            return this;
        }

        #endregion
    }
}