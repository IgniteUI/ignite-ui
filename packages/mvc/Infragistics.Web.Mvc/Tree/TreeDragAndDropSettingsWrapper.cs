using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="TreeDragAndDropSettings"/> model.
    /// </summary>
    public class TreeDragAndDropSettingsWrapper
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="TreeDragAndDropSettingsWrapper"/> class.
        /// </summary>
        /// <param name="model">The tree drag and drop settings model.</param>
        public TreeDragAndDropSettingsWrapper(TreeDragAndDropSettings model)
        {
            this.Model = model;
        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the drag and drop settings model.
        /// </summary>
        /// <value>
        /// The drag and drop settings model.
        /// </value>
        public TreeDragAndDropSettings Model { get; set; }

        #endregion

        #region Setters (for chaining)

        /// <summary>
        /// Sets the drag and drop settings model <see cref="TreeDragAndDropSettings.AllowDrop"/>.
        /// </summary>
        /// <param name="allowDrop">The allow drop.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper AllowDrop(bool? allowDrop)
        {
            this.Model.AllowDrop = allowDrop;
            return this;
        }

        /// <summary>
        /// Sets the drag and drop settings model <see cref="TreeDragAndDropSettings.DragAndDropMode"/>.
        /// </summary>
        /// <param name="mode">The drag and drop mode.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper DragAndDropMode(DragAndDropMode? mode)
        {
            this.Model.DragAndDropMode = mode;
            return this;
        }

        /// <summary>
        /// Sets the drag and drop settings model <see cref="TreeDragAndDropSettings.DragOpacity"/>.
        /// </summary>
        /// <param name="dragOpacity">The drag opacity.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper DragOpacity(double? dragOpacity)
        {
            this.Model.DragOpacity = dragOpacity;
            return this;
        }

        /// <summary>
        /// Sets the drag and drop settings model <see cref="TreeDragAndDropSettings.Revert"/>.
        /// </summary>
        /// <param name="revert">The revert.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper Revert(bool? revert)
        {
            this.Model.Revert = revert;
            return this;
        }

        /// <summary>
        /// Sets the drag and drop settings model <see cref="TreeDragAndDropSettings.RevertDuration"/>.
        /// </summary>
        /// <param name="revertDuration">Duration of the revert.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper RevertDuration(int? revertDuration)
        {
            this.Model.RevertDuration = revertDuration;
            return this;
        }

        /// <summary>
        /// Sets the drag and drop settings model <see cref="TreeDragAndDropSettings.ZIndex"/>.
        /// </summary>
        /// <param name="zIndex">The z-index.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper ZIndex(int? zIndex)
        {
            this.Model.ZIndex = zIndex;
            return this;
        }

        /// <summary>
        /// Sets the drag and drop settings model <see cref="TreeDragAndDropSettings.DragStartDelay"/>.
        /// </summary>
        /// <param name="dragStartDelay">The drag start delay.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper DragStartDelay(int? dragStartDelay)
        {
            this.Model.DragStartDelay = dragStartDelay;
            return this;
        }

        /// <summary>
        /// Sets the drag and drop settings model <see cref="TreeDragAndDropSettings.ExpandDelay"/>.
        /// </summary>
        /// <param name="expandDelay">The expand delay.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper ExpandDelay(int? expandDelay)
        {
            this.Model.ExpandDelay = expandDelay;
            return this;
        }

        /// <summary>
        /// Sets the tree drag and drop settings model <see cref="TreeDragAndDropSettings.Helper"/>.
        /// </summary>
        /// <param name="helper">The helper.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper Helper(string helper)
        {
            this.Model.Helper = helper;
            return this;
        }

        ///// <summary>
        ///// Sets the tree drag and drop settings model <see cref="TreeDragAndDropSettings.DragCursorAt"/>.
        ///// </summary>
        ///// <param name="dragCursorAt">The drag cursor at.</param>
        ///// <returns></returns>
        //public TreeDragAndDropSettingsWrapper DragCursorAt(Action<TreeDragCursorPositionWrapper> dragCursorAt)
        //{
        //    TreeDragCursorPositionWrapper wrapper = new TreeDragCursorPositionWrapper(this.Model.DragCursorAt);
        //    dragCursorAt(wrapper);
        //    return this;
        //}

        /// <summary>
        /// Sets the tree drag and drop settings model <see cref="TreeDragAndDropSettings.InvalidMoveToMarkup"/>.
        /// </summary>
        /// <param name="invalidMoveToMarkup">The invalid move markup.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper InvalidMoveToMarkup(string invalidMoveToMarkup)
        {
            this.Model.InvalidMoveToMarkup = invalidMoveToMarkup;
            return this;
        }

        /// <summary>
        /// Sets the tree drag and drop settings model <see cref="TreeDragAndDropSettings.MoveToMarkup"/>.
        /// </summary>
        /// <param name="moveToMarkup">The move to markup.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper MoveToMarkup(string moveToMarkup)
        {
            this.Model.MoveToMarkup = moveToMarkup;
            return this;
        }

        /// <summary>
        /// Sets the tree drag and drop settings model <see cref="TreeDragAndDropSettings.MoveBetweenMarkup"/>.
        /// </summary>
        /// <param name="moveBetweenMarkup">The move between markup.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper MoveBetweenMarkup(string moveBetweenMarkup)
        {
            this.Model.MoveBetweenMarkup = moveBetweenMarkup;
            return this;
        }

        /// <summary>
        /// Sets the tree drag and drop settings model <see cref="TreeDragAndDropSettings.MoveAfterMarkup"/>.
        /// </summary>
        /// <param name="moveAfterMarkup">The move after markup.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper MoveAfterMarkup(string moveAfterMarkup)
        {
            this.Model.MoveAfterMarkup = moveAfterMarkup;
            return this;
        }

        /// <summary>
        /// Sets the tree drag and drop settings model <see cref="TreeDragAndDropSettings.MoveBeforeMarkup"/>.
        /// </summary>
        /// <param name="moveBeforeMarkup">The move before markup.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper MoveBeforeMarkup(string moveBeforeMarkup)
        {
            this.Model.MoveBeforeMarkup = moveBeforeMarkup;
            return this;
        }

        /// <summary>
        /// Sets the tree drag and drop settings model <see cref="TreeDragAndDropSettings.CopyToMarkup"/>.
        /// </summary>
        /// <param name="copyToMarkup">The copy to markup.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper CopyToMarkup(string copyToMarkup)
        {
            this.Model.CopyToMarkup = copyToMarkup;
            return this;
        }

        /// <summary>
        /// Sets the tree drag and drop settings model <see cref="TreeDragAndDropSettings.CopyBetweenMarkup"/>.
        /// </summary>
        /// <param name="copyBetweenMarkup">The copy between markup.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper CopyBetweenMarkup(string copyBetweenMarkup)
        {
            this.Model.CopyBetweenMarkup = copyBetweenMarkup;
            return this;
        }

        /// <summary>
        /// Sets the tree drag and drop settings model <see cref="TreeDragAndDropSettings.CopyAfterMarkup"/>.
        /// </summary>
        /// <param name="copyAfterMarkup">The copy after markup.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper CopyAfterMarkup(string copyAfterMarkup)
        {
            this.Model.CopyAfterMarkup = copyAfterMarkup;
            return this;
        }

        /// <summary>
        /// Sets the tree drag and drop settings model <see cref="TreeDragAndDropSettings.CopyBeforeMarkup"/>.
        /// </summary>
        /// <param name="copyBeforeMarkup">The copy before markup.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper CopyBeforeMarkup(string copyBeforeMarkup)
        {
            this.Model.CopyBeforeMarkup = copyBeforeMarkup;
            return this;
        }

        /// <summary>
        /// Sets the tree drag and drop settings model <see cref="TreeDragAndDropSettings.CustomDropValidation"/>.
        /// </summary>
        /// <param name="customDropValidation">The custom drop validation function name.</param>
        /// <returns>self</returns>
        public TreeDragAndDropSettingsWrapper CustomDropValidation(string customDropValidation)
        {
            this.Model.CustomDropValidation = customDropValidation;
            return this;
        }

        #endregion
    }
}