using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="TreeDragCursorPosition"/> model.
    /// </summary>
    public class TreeDragCursorPositionWrapper
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="TreeDragCursorPositionWrapper"/> class.
        /// </summary>
        /// <param name="model">The drag cursor position model.</param>
        public TreeDragCursorPositionWrapper(TreeDragCursorPosition model)
        {
            this.Model = model;
        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the tree drag cursor position model.
        /// </summary>
        /// <value>
        /// The model.
        /// </value>
        public TreeDragCursorPosition Model { get; set; }

        #endregion

        #region Setters (for chaining)

        /// <summary>
        /// Sets the tree drag cursor position model <see cref="TreeDragCursorPosition.Top"/>.
        /// </summary>
        /// <param name="top">The top offset.</param>
        /// <returns>self</returns>
        public TreeDragCursorPositionWrapper Top(int? top)
        {
            this.Model.Top = top;
            return this;
        }

        /// <summary>
        /// Sets the tree drag cursor position model <see cref="TreeDragCursorPosition.Left"/>.
        /// </summary>
        /// <param name="left">The left offset.</param>
        /// <returns>self</returns>
        public TreeDragCursorPositionWrapper Left(int? left)
        {
            this.Model.Left = left;
            return this;
        }

        #endregion
    }
}