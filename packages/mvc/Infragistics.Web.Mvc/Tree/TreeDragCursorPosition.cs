using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model for the igTree dragCursorAt option of the dragAndDropSettings.
    /// </summary>
    public class TreeDragCursorPosition : ModelBase
    {
        #region Constructors

        /// <summary>
        /// Initializes a new default instance of the <see cref="TreeDragCursorPosition"/> class.
        /// </summary>
        public TreeDragCursorPosition()
        {

        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the top relative position of the curson corresponding to the drag helper.
        /// </summary>
        /// <value>
        /// The top position.
        /// </value>
        public int? Top
        {
            get
            {
                return GetInt("top");
            }
            set
            {
                SetInt("top", value);
            }
        }

        /// <summary>
        /// Gets or sets the left relative position of the curson corresponding to the drag helper.
        /// </summary>
        /// <value>
        /// The left position.
        /// </value>
        public int? Left
        {
            get
            {
                return GetInt("left");
            }
            set
            {
                SetInt("left", value);
            }
        }

        #endregion
    }
}