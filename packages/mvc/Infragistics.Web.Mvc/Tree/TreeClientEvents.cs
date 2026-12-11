using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Client events exposed by the igTree widget.
    /// </summary>
    public static class TreeClientEvents
    {
        /// <summary>
        /// Event fired prior to databinding.
        /// Function takes arguments evt and ui.
		/// Use ui.owner to get a reference to the tree performing databinding.
        /// </summary>
        public const string DataBinding = "dataBinding";

        /// <summary>
        /// Event fired after databinding is complete but rendering has not yet started.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get a reference to the tree performing databinding.
        /// Use ui.dataView to get a reference to the data the tree has been databound to.
        /// </summary>
        public const string DataBound = "dataBound";

        /// <summary>
        /// Event fired prior to starting the rendering of the widget, item descriptions should be present at this point if they are not provided by the user but are generated internally.
        /// Function takes arguments evt and ui.
		/// Use ui.owner to get a reference to the tree performing rendering.
	    /// Use ui.dataView to get a reference to the data the tree is going to render.
        /// </summary>
        public const string Rendering = "rendering";

        /// <summary>
        /// Event fired after the widget has built and attach all the DOM it is rendering.
        /// Function takes arguments evt and ui.
		/// Use ui.owner to get a reference to the tree.
        /// </summary>
        public const string Rendered = "rendered";

        /// <summary>
        /// Event fired prior to changing the selected node in the tree.
        /// Function takes arguments evt and ui.
		/// Use ui.owner to get a reference to the tree.
		/// Use ui.selectedNodes to get a reference to currently selected nodes.
	    /// Use ui.newNodes to get a reference to the new nodes getting selected.
        /// </summary>
        public const string SelectionChanging = "selectionChanging";

        /// <summary>
        /// Event fired after changing the selected node in the tree has finished.
        /// Function takes arguments evt and ui.
		/// Use ui.owner to get a reference to the tree.
		/// Use ui.selectedNodes to get a reference to the selected nodes.
		/// Use ui.newNodes to get a reference to the newly added nodes to the selection.
        /// </summary>
        public const string SelectionChanged = "selectionChanged";

        /// <summary>
        /// Fired prior to changing the checkbox state of a node
		/// Function takes arguments evt and ui.
		/// Use ui.owner to get a reference to the tree.
		/// Use ui.node to get a reference to the node object the checkbox of which is being interacted with.
		/// Use ui.currentState to get the current state of the checkbox.
		/// Use ui.newState to get the new future state of the checkbox.
		/// Use ui.currentCheckedNodes to get the collection of all checked nodes before the new state is applied.
        /// </summary>
        public const string NodeCheckstateChanging = "nodeCheckstateChanging";

        /// <summary>
        /// Fired after the checkbox state of a node has changed
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.node to get a reference to the node object the checkbox of which is being interacted with.
        /// Use ui.newState to get the new current state of the checkbox.
        /// Use ui.newCheckedNodes to get the collection of all checked nodes.
        /// Use ui.newPartiallyCheckedNodes to get the collection of all partially checked nodes.
        /// </summary>
        public const string NodeCheckstateChanged = "nodeCheckstateChanged";

        
        /// <summary>
        /// Fired prior to the children of a node being populated in the case of load on demand 
        /// Use ui.path to get a reference to the path of the node being populated.
        /// Use ui.element to get a reference to the jQuery element of the node being populated.
        /// Use ui.data to get the node data.
        /// Use ui.binding to get a reference to the bindings object for the level at which the populating node is located.
        /// </summary>
        public const string NodePopulating = "nodePopulating";

        /// <summary>
        /// Fired after the children of a node are populated in the case of load on demand
        /// Use ui.path to get a reference to the path of the populated node.
        /// Use ui.element to get a reference to the jQuery element of the populated node.
        /// Use ui.data to get the node data.
        /// Use ui.binding to get a reference to the bindings object for the level at which the populated node is located.
        /// </summary>
        public const string NodePopulated = "nodePopulated";

        /// <summary>
        /// Fired prior to a node being collapsed
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.node to get a reference to the node object about to collapse.
        /// </summary>
        public const string NodeCollapsing = "nodeCollapsing";

        /// <summary>
        /// Fired after a node is collapsed 
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.node to get a reference to the collapsed node object.
        /// </summary>
        public const string NodeCollapsed = "nodeCollapsed";

        /// <summary>
        /// Fired prior to a node being expanded 
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.node to get a reference to the node object about to expand.
        /// </summary>
        public const string NodeExpanding = "nodeExpanding";

        /// <summary>
        /// Fired after a node is expanded
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.node to get a reference to the expanded node object.
        /// </summary>
        public const string NodeExpanded = "nodeExpanded";

        /// <summary>
        /// Fired on node click.
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.node to get a reference to the node object being clicked.
        /// </summary>
        public const string NodeClick = "nodeClick";

        /// <summary>
        /// Fired on node double click
        /// Use ui.path to get a reference to the path of the double clicked node.
        /// Use ui.element to get a reference to the jQuery element of the double clicked node.
        /// Use ui.data to get the node data.
        /// Use ui.binding to get a reference to the bindings object for the level at which the double clicked node is located.
        /// </summary>
        public const string NodeDoubleClick = "nodeDoubleClick";

        /// <summary>
        /// Fired on node drag start
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.binding to gets a reference to the binding.
		/// Use ui.data	to get a reference to the data.
        /// Use ui.element to get a reference to the element.
        /// Use ui.helper to get a reference to the helper.
        /// Use ui.offset to get a reference to the offset.
        /// Use ui.orginalPosition to get a reference to the original position of the draggable element (the node).
        /// Use ui.path	to get a reference to the node path.
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        public const string DragStart = "dragStart";

        /// <summary>
        /// Fired on node drag
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.binding to gets a reference to the binding.
        /// Use ui.data	to get a reference to the data.
        /// Use ui.element to get a reference to the element.
        /// Use ui.helper to get a reference to the helper.
        /// Use ui.offset to get a reference to the offset.
        /// Use ui.orginalPosition to get a reference to the original position of the draggable element (the node).
        /// Use ui.path	to get a reference to the node path.
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        public const string Drag = "drag";

        /// <summary>
        /// Fired after a drag operation has completed
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.helper to get a reference to the helper.
        /// Use ui.offset to get a reference to the offset.
        /// Use ui.orginalPosition to get a reference to the original position of the draggable element (the node).
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        public const string DragStop = "dragStop";

        /// <summary>
        /// Fired before a node drop
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.binding to gets a reference to the binding.
        /// Use ui.data	to get a reference to the data.
        /// Use ui.draggable to get a reference to the draggable element (the node).
        /// Use ui.element to get a reference to the element.
        /// Use ui.helper to get a reference to the helper.
        /// Use ui.offset to get a reference to the offset.
        /// Use ui.path	to get a reference to the node path.
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// Use ui.sourceNode to get a reference to the source node object about to be dropped.
        /// </summary>
        public const string NodeDropping = "nodeDropping";

        /// <summary>
        /// Fired after a node drop
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.binding to gets a reference to the binding.
        /// Use ui.data	to get a reference to the data.
        /// Use ui.draggable to get a reference to the draggable element (the node).
        /// Use ui.element to get a reference to the element.
        /// Use ui.helper to get a reference to the helper.
        /// Use ui.offset to get a reference to the offset.
        /// Use ui.path	to get a reference to the node path.
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// Use ui.sourceNode to get a reference to the dropped source node object.
        /// </summary>
        public const string NodeDropped = "nodeDropped";
    }
}