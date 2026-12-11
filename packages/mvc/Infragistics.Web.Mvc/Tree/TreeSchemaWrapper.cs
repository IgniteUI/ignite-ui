using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="TreeSchema"/> model.
    /// </summary>
    public class TreeSchemaWrapper
    {
        #region Properties

        /// <summary>
        /// Gets or sets the tree schema model.
        /// </summary>
        /// <value>The model.</value>
        public TreeSchema Model { get; set; }

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="TreeSchemaWrapper"/> class.
        /// </summary>
        /// <param name="model">The model.</param>
        public TreeSchemaWrapper(TreeSchema model)
        {
            this.Model = model;
        }

        #endregion

        #region Setters (for Chaining)

        /// <summary>
        /// Adds a field to the <see cref="TreeSchemaFields.Fields"/>.
        /// </summary>
        /// <param name="builderAction">The builder action.</param>
        /// <returns>self</returns>
        public TreeSchemaWrapper Fields(Action<TreeSchemaFieldsBuilder> builderAction)
        {
            this.Model.Fields.Clear();
            TreeSchemaFieldsBuilder builder = new TreeSchemaFieldsBuilder(this.Model.Fields);
            builderAction(builder);
            return this;
        }

        /// <summary>
        /// Sets the <see cref="TreeSchema.SearchField"/>.
        /// </summary>
        /// <param name="searchField">The search field.</param>
        /// <returns>self</returns>
        public TreeSchemaWrapper SearchField(string searchField)
        {
            this.Model.SearchField = searchField;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="TreeSchema.TextKey"/>.
        /// </summary>
        /// <param name="textKey">The text key.</param>
        /// <returns>self</returns>
        public TreeSchemaWrapper TextKey(string textKey)
        {
            this.Model.TextKey = textKey;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="TreeSchema.ValueKey"/>.
        /// </summary>
        /// <param name="valueKey">The value key.</param>
        /// <returns>self</returns>
        public TreeSchemaWrapper ValueKey(string valueKey)
        {
            this.Model.ValueKey = valueKey;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="TreeSchema.ImageUrlKey"/>.
        /// </summary>
        /// <param name="imageUrlKey">The image URL key.</param>
        /// <returns>self</returns>
        public TreeSchemaWrapper ImageUrlKey(string imageUrlKey)
        {
            this.Model.ImageUrlKey = imageUrlKey;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="TreeSchema.NavigateUrlKey"/>.
        /// </summary>
        /// <param name="navigateUrlKey">The navigate URL key.</param>
        /// <returns>self</returns>
        public TreeSchemaWrapper NavigateUrlKey(string navigateUrlKey)
        {
            this.Model.NavigateUrlKey = navigateUrlKey;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="TreeSchema.ChildDataProperty"/>.
        /// </summary>
        /// <param name="childDataProperty">The child data property.</param>
        /// <returns>self</returns>
        public TreeSchemaWrapper ChildDataProperty(string childDataProperty)
        {
            this.Model.ChildDataProperty = childDataProperty;
            return this;
        }

        #endregion
    }
}