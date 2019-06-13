using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="TreeBindings"/> model.
    /// </summary>
    public class TreeBindingsWrapper
    {
        #region Properties

        /// <summary>
        /// Gets or sets the tree model.
        /// </summary>
        /// <value>The tree model.</value>
        public TreeBindings Model { get; set; }

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="TreeBindingsWrapper"/> class.
        /// </summary>
        /// <param name="model">The tree model.</param>
        public TreeBindingsWrapper(TreeBindings model)
        {
            this.Model = model;
        }

        #endregion

        #region Setters (for Chaining)

        /// <summary>
        /// Sets the tree bindings model <see cref="TreeBindings.ChildDataProperty"/>.
        /// </summary>
        /// <param name="childDataProperty">The child binding.</param>
        /// <returns>self</returns>
        public TreeBindingsWrapper ChildDataProperty(string childDataProperty)
        {
            this.Model.ChildDataProperty = childDataProperty;
            return this;
        }

        /// <summary>
        /// Sets the bindings model <see cref="TreeBindings.TextKey"/>.
        /// </summary>
        /// <param name="textKey">The text key.</param>
        /// <returns>self</returns>
        public TreeBindingsWrapper TextKey(string textKey)
        {
            this.Model.TextKey = textKey;
            return this;
        }

        /// <summary>
        /// Sets the bindings model <see cref="TreeBindings.ExpandedKey"/>.
        /// </summary>
        /// <param name="expandedKey">The expanded key.</param>
        /// <returns>self</returns>
        public TreeBindingsWrapper ExpandedKey(string expandedKey)
        {
            this.Model.ExpandedKey = expandedKey;
            return this;
        }

        /// <summary>
        /// Sets the bindings model <see cref="TreeBindings.CheckedKey"/>.
        /// </summary>
        /// <param name="checkedKey">The checked key.</param>
        /// <returns>self</returns>
        public TreeBindingsWrapper CheckedKey(string checkedKey)
        {
            this.Model.CheckedKey = checkedKey;
            return this;
        }

        /// <summary>
        /// Sets the tree bindings model <see cref="TreeBindings.ValueKey"/>.
        /// </summary>
        /// <param name="valueKey">The value key.</param>
        /// <returns>self</returns>
        public TreeBindingsWrapper ValueKey(string valueKey)
        {
            this.Model.ValueKey = valueKey;
            return this;
        }

        /// <summary>
        /// Sets the tree bindings model <see cref="TreeBindings.ImageUrlKey"/>.
        /// </summary>
        /// <param name="imgUrlKey">The img URL key.</param>
        /// <returns>self</returns>
        public TreeBindingsWrapper ImageUrlKey(string imgUrlKey)
        {
            this.Model.ImageUrlKey = imgUrlKey;
            return this;
        }

        /// <summary>
        /// Sets the tree bindings model <see cref="TreeBindings.NavigateUrlKey"/>.
        /// </summary>
        /// <param name="navigateUrlKey">The navigate URL key.</param>
        /// <returns>self</returns>
        public TreeBindingsWrapper NavigateUrlKey(string navigateUrlKey)
        {
            this.Model.NavigateUrlKey = navigateUrlKey;
            return this;
        }

        /// <summary>
        /// Sets the tree bindings model <see cref="TreeBindings.TargetKey"/>.
        /// </summary>
        /// <param name="targetKey">The target key.</param>
        /// <returns>self</returns>
        public TreeBindingsWrapper TargetKey(string targetKey)
        {
            this.Model.TargetKey = targetKey;
            return this;
        }

        /// <summary>
        /// Sets the tree bindings model <see cref="TreeBindings.PrimaryKey"/>.
        /// </summary>
        /// <param name="primaryKey">The primary key.</param>
        /// <returns>self</returns>
        public TreeBindingsWrapper PrimaryKey(string primaryKey)
        {
            this.Model.PrimaryKey = primaryKey;
            return this;
        }

        /// <summary>
        /// Sets the tree bindings model <see cref="TreeBindings.NodeContentTemplate"/>.
        /// </summary>
        /// <param name="nodeContentTemplate">The node content template.</param>
        /// <returns>self</returns>
        public TreeBindingsWrapper NodeContentTemplate(string nodeContentTemplate)
        {
            this.Model.NodeContentTemplate = nodeContentTemplate;
            return this;
        }

        /// <summary>
        /// Sets the child bindings for the current bindings model <see cref="TreeBindings.Bindings"/>.
        /// </summary>
        /// <param name="childBindings">The child bindings.</param>
        /// <returns>self</returns>
        public TreeBindingsWrapper Bindings(Action<TreeBindingsWrapper> childBindings)
        {
            TreeBindingsWrapper childBindingsWrapper = new TreeBindingsWrapper(this.Model.Bindings);
            childBindings(childBindingsWrapper);
            return this;
        }

        #endregion
    }
}