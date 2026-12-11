using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Enum for the checkbox modes of the igTree
    /// </summary>
    public enum CheckboxMode
    {
        /// <summary>
        /// Checkboxes are turned off
        /// </summary>
        Off = 0,
        /// <summary>
        /// Checkboxes are on, have two states and are not cascading
        /// </summary>
        BiState = 1,
        /// <summary>
        /// Checkboxes are on, have three states and are cascading
        /// </summary>
        TriState = 2
    }

    /// <summary>
    /// Enum for the drag and drop modes of the igTree
    /// </summary>
    public enum DragAndDropMode
    {
        /// <summary>
        /// Dropping while holding the ctrl key would perform copy, and dropping without the ctrl key would perform move
        /// </summary>
        Default = 0,
        /// <summary>
        /// Dropping would always perform copy
        /// </summary>
        Copy = 1,
        /// <summary>
        /// Dropping would always perform move
        /// </summary>
        Move = 2
    }
}