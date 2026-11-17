using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model for the drag and drop settings for the igTree.
    /// </summary>
    public class TreeDragAndDropSettings : ModelBase
    {
        #region Constructors

        /// <summary>
        /// Initializes a new default instance of the <see cref="TreeDragAndDropSettings"/> class.
        /// </summary>
        public TreeDragAndDropSettings()
        {

        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the allow drop.
        /// </summary>
        /// <value>
        /// The allow drop.
        /// </value>
        public bool? AllowDrop
        {
            get
            {
                return GetBool("allowDrop");
            }
            set
            {
                SetBool("allowDrop", value);
            }
        }

        /// <summary>
        /// Gets or sets the drag and drop mode.
        /// </summary>
        /// <value>
        /// The drag and drop mode.
        /// </value>
        public DragAndDropMode? DragAndDropMode
        {
            get
            {
                return GetStringEnum<DragAndDropMode>("dragAndDropMode");
            }
            set
            {
                SetStringEnum<DragAndDropMode>("dragAndDropMode", value);
            }
        }

        /// <summary>
        /// Gets or sets the drag opacity for the drag and drop helper.
        /// </summary>
        /// <value>
        /// The drag opacity.
        /// </value>
        public double? DragOpacity
        {
            get
            {
                return GetDouble("dragOpacity");
            }
            set
            {
                SetDouble("dragOpacity", value);
            }
        }

        /// <summary>
        /// Gets or sets the revert option for the draggable.
        /// </summary>
        /// <value>
        /// The revert condition.
        /// </value>
        public bool? Revert
        {
            get
            {
                return GetBool("revert");
            }
            set
            {
                SetBool("revert", value);
            }
        }

        /// <summary>
        /// Gets or sets the duration of the revert animation in ms.
        /// </summary>
        /// <value>
        /// The duration of the revert animation in ms.
        /// </value>
        public int? RevertDuration
        {
            get
            {
                return GetInt("revertDuration");
            }
            set
            {
                SetInt("revertDuration", value);
            }
        }

        /// <summary>
        /// Gets or sets the z-index of the draggable helper.
        /// </summary>
        /// <value>
        /// The z-index of the draggable helper.
        /// </value>
        public int? ZIndex
        {
            get
            {
                return GetInt("zIndex");
            }
            set
            {
                SetInt("zIndex", value);
            }
        }

        /// <summary>
        /// Gets or sets the drag start delay in ms.
        /// </summary>
        /// <value>
        /// The drag start delay in ms.
        /// </value>
        public int? DragStartDelay
        {
            get
            {
                return GetInt("dragStartDelay");
            }
            set
            {
                SetInt("dragStartDelay", value);
            }
        }

        /// <summary>
        /// Gets or sets the expand delay in ms.
        /// </summary>
        /// <value>
        /// The expand delay in ms.
        /// </value>
        public int? ExpandDelay
        {
            get
            {
                return GetInt("expandDelay");
            }
            set
            {
                SetInt("expandDelay", value);
            }
        }

        /// <summary>
        /// Gets or sets the markup for the drag helper. "default" would render the default internal helper.
        /// </summary>
        /// <value>
        /// The helper markup.
        /// </value>
        public string Helper
        {
            get
            {
                return GetString("helper");
            }
            set
            {
                SetString("helper", value);
            }
        }

        ///// <summary>
        ///// Gets or sets the drag cursor at position coordinates.
        ///// </summary>
        ///// <value>
        ///// The drag cursor at.
        ///// </value>
        //public TreeDragCursorPosition DragCursorAt
        //{
        //    get
        //    {
        //        return GetModel<TreeDragCursorPosition>("dragCursorAt");
        //    }
        //    set
        //    {
        //        SetModel<TreeDragCursorPosition>("dragCursorAt", value);
        //    }
        //}

        /// <summary>
        /// Gets or sets the invalid move to markup.
        /// </summary>
        /// <value>
        /// The invalid move to markup.
        /// </value>
        public string InvalidMoveToMarkup
        {
            get
            {
                return GetString("invalidMoveToMarkup");
            }
            set
            {
                SetString("invalidMoveToMarkup", value);
            }
        }

        /// <summary>
        /// Gets or sets the move to markup.
        /// </summary>
        /// <value>
        /// The move to markup.
        /// </value>
        public string MoveToMarkup
        {
            get
            {
                return GetString("moveToMarkup");
            }
            set
            {
                SetString("moveToMarkup", value);
            }
        }

        /// <summary>
        /// Gets or sets the move between markup.
        /// </summary>
        /// <value>
        /// The move between markup.
        /// </value>
        public string MoveBetweenMarkup
        {
            get
            {
                return GetString("moveBetweenMarkup");
            }
            set
            {
                SetString("moveBetweenMarkup", value);
            }
        }

        /// <summary>
        /// Gets or sets the move after markup.
        /// </summary>
        /// <value>
        /// The move after markup.
        /// </value>
        public string MoveAfterMarkup
        {
            get
            {
                return GetString("moveAfterMarkup");
            }
            set
            {
                SetString("moveBetweenMarkup", value);
            }
        }

        /// <summary>
        /// Gets or sets the move before markup.
        /// </summary>
        /// <value>
        /// The move before markup.
        /// </value>
        public string MoveBeforeMarkup
        {
            get
            {
                return GetString("moveBeforeMarkup");
            }
            set
            {
                SetString("moveBeforeMarkup", value);
            }
        }

        /// <summary>
        /// Gets or sets the copy to markup.
        /// </summary>
        /// <value>
        /// The copy to markup.
        /// </value>
        public string CopyToMarkup
        {
            get
            {
                return GetString("copyToMarkup");
            }
            set
            {
                SetString("copyToMarkup", value);
            }
        }

        /// <summary>
        /// Gets or sets the copy between markup.
        /// </summary>
        /// <value>
        /// The copy between markup.
        /// </value>
        public string CopyBetweenMarkup
        {
            get
            {
                return GetString("copyBetweenMarkup");
            }
            set
            {
                SetString("copyBetweenMarkup", value);
            }
        }

        /// <summary>
        /// Gets or sets the copy after markup.
        /// </summary>
        /// <value>
        /// The copy after markup.
        /// </value>
        public string CopyAfterMarkup
        {
            get
            {
                return GetString("copyAfterMarkup");
            }
            set
            {
                SetString("copyAfterMarkup", value);
            }
        }

        /// <summary>
        /// Gets or sets the copy before markup.
        /// </summary>
        /// <value>
        /// The copy before markup.
        /// </value>
        public string CopyBeforeMarkup
        {
            get
            {
                return GetString("copyBeforeMarkup");
            }
            set
            {
                SetString("copyBeforeMarkup", value);
            }
        }

        /// <summary>
        /// Gets or sets the custom drop validation function name.
        /// </summary>
        /// <value>
        /// The custom drop validation function name.
        /// </value>
        public string CustomDropValidation
        {
            get
            {
                return GetString("customDropValidation");
            }
            set
            {
                SetString("customDropValidation", value);
            }
        }

        #endregion
    }
}