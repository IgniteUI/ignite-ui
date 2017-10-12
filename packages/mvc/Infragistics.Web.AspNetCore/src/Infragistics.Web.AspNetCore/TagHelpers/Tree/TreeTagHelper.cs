using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Tree
{
    [HtmlTargetElement(Constants.TreeTagHelper.ElementName)]
    [RestrictChildren(Constants.TreeDragAndDropSettingsTagHelper.ElementName,
        Constants.TreeBindingsTagHelper.ElementName)]
    public class TreeTagHelper : TreeModel
    {
        public TreeTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }

        private string _dataBinding;

        /// <summary>
        /// Event fired prior to databinding.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get a reference to the tree performing databinding.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.DataBindingEventAttributeName)]
        public string DataBinding
        {
            get { return _dataBinding; }
            set
            {
                _dataBinding = value;
                ClientEvents.Add(TreeClientEvents.DataBinding, _dataBinding);
            }
        }

        private string _dataBound;

        /// <summary>
        /// Event fired after databinding is complete but rendering has not yet started.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get a reference to the tree performing databinding.
        /// Use ui.dataView to get a reference to the data the tree has been databound to.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.DataBoundEventAttributeName)]
        public string DataBound
        {
            get { return _dataBound; }
            set
            {
                _dataBound = value;
                ClientEvents.Add(TreeClientEvents.DataBound, _dataBound);
            }
        }

        private string _rendering;

        /// <summary>
        /// Event fired prior to starting the rendering of the widget, item descriptions should be present at this point if they are not provided by the user but are generated internally.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get a reference to the tree performing rendering.
        /// Use ui.dataView to get a reference to the data the tree is going to render.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.RenderingEventAttributeName)]
        public string Rendering
        {
            get { return _rendering; }
            set
            {
                _rendering = value;
                ClientEvents.Add(TreeClientEvents.Rendering, _rendering);
            }
        }

        private string _rendered;

        /// <summary>
        /// Event fired after the widget has built and attach all the DOM it is rendering.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get a reference to the tree.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.RenderedEventAttributeName)]
        public string Rendered
        {
            get { return _rendered; }
            set
            {
                _rendered = value;
                ClientEvents.Add(TreeClientEvents.Rendered, _rendered);
            }
        }

        private string _selectionChanging;

        /// <summary>
        /// Event fired prior to changing the selected node in the tree.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.selectedNodes to get a reference to currently selected nodes.
        /// Use ui.newNodes to get a reference to the new nodes getting selected.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.SelectionChangingEventAttributeName)]
        public string SelectionChanging
        {
            get { return _selectionChanging; }
            set
            {
                _selectionChanging = value;
                ClientEvents.Add(TreeClientEvents.SelectionChanging, _selectionChanging);
            }
        }

        private string _selectionChanged;

        /// <summary>
        /// Fired prior to changing the checkbox state of a node
		/// Function takes arguments evt and ui.
		/// Use ui.owner to get a reference to the tree.
		/// Use ui.node to get a reference to the node object the checkbox of which is being interacted with.
		/// Use ui.currentState to get the current state of the checkbox.
		/// Use ui.newState to get the new future state of the checkbox.
		/// Use ui.currentCheckedNodes to get the collection of all checked nodes before the new state is applied.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.SelectionChangedEventAttributeName)]
        public string SelectionChanged
        {
            get { return _selectionChanged; }
            set
            {
                _selectionChanged = value;
                ClientEvents.Add(TreeClientEvents.SelectionChanged, _selectionChanged);
            }
        }

        private string _nodeCheckstateChanging;

        /// <summary>
        /// Fired prior to changing the checkbox state of a node
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.node to get a reference to the node object the checkbox of which is being interacted with.
        /// Use ui.currentState to get the current state of the checkbox.
        /// Use ui.newState to get the new future state of the checkbox.
        /// Use ui.currentCheckedNodes to get the collection of all checked nodes before the new state is applied.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.NodeCheckstateChangingEventAttributeName)]
        public string NodeCheckstateChanging
        {
            get { return _nodeCheckstateChanging; }
            set
            {
                _nodeCheckstateChanging = value;
                ClientEvents.Add(TreeClientEvents.NodeCheckstateChanging, _nodeCheckstateChanging);
            }
        }

        private string _nodeCheckstateChanged;

        /// <summary>
        /// Fired after the checkbox state of a node has changed
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.node to get a reference to the node object the checkbox of which is being interacted with.
        /// Use ui.newState to get the new current state of the checkbox.
        /// Use ui.newCheckedNodes to get the collection of all checked nodes.
        /// Use ui.newPartiallyCheckedNodes to get the collection of all partially checked nodes.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.NodeCheckstateChangedEventAttributeName)]
        public string NodeCheckstateChanged
        {
            get { return _nodeCheckstateChanged; }
            set
            {
                _nodeCheckstateChanged = value;
                ClientEvents.Add(TreeClientEvents.NodeCheckstateChanged, _nodeCheckstateChanged);
            }
        }

        private string _nodePopulating;

        /// <summary>
        /// Fired prior to the children of a node being populated in the case of load on demand 
        /// Use ui.path to get a reference to the path of the node being populated.
        /// Use ui.element to get a reference to the jQuery element of the node being populated.
        /// Use ui.data to get the node data.
        /// Use ui.binding to get a reference to the bindings object for the level at which the populating node is located.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.NodePopulatingEventAttributeName)]
        public string NodePopulating
        {
            get { return _nodePopulating; }
            set
            {
                _nodePopulating = value;
                ClientEvents.Add(TreeClientEvents.NodePopulating, _nodePopulating);
            }
        }

        private string _nodePopulated;

        /// <summary>
        /// Fired after the children of a node are populated in the case of load on demand
        /// Use ui.path to get a reference to the path of the populated node.
        /// Use ui.element to get a reference to the jQuery element of the populated node.
        /// Use ui.data to get the node data.
        /// Use ui.binding to get a reference to the bindings object for the level at which the populated node is located.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.NodePopulatedEventAttributeName)]
        public string NodePopulated
        {
            get { return _nodePopulated; }
            set
            {
                _nodePopulated = value;
                ClientEvents.Add(TreeClientEvents.NodePopulated, _nodePopulated);
            }
        }

        private string _nodeCollapsing;

        /// <summary>
        /// Fired prior to a node being collapsed
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.node to get a reference to the node object about to collapse.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.NodeCollapsingEventAttributeName)]
        public string NodeCollapsing
        {
            get { return _nodeCollapsing; }
            set
            {
                _nodeCollapsing = value;
                ClientEvents.Add(TreeClientEvents.NodeCollapsing, _nodeCollapsing);
            }
        }

        private string _nodeCollapsed;

        /// <summary>
        /// Fired prior to a node being collapsed
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.node to get a reference to the node object about to collapse.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.NodeCollapsedEventAttributeName)]
        public string NodeCollapsed
        {
            get { return _nodeCollapsed; }
            set
            {
                _nodeCollapsed = value;
                ClientEvents.Add(TreeClientEvents.NodeCollapsed, _nodeCollapsed);
            }
        }

        private string _nodeExpanding;

        /// <summary>
        /// Fired prior to a node being expanded 
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.node to get a reference to the node object about to expand.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.NodeExpandingEventAttributeName)]
        public string NodeExpanding
        {
            get { return _nodeExpanding; }
            set
            {
                _nodeExpanding = value;
                ClientEvents.Add(TreeClientEvents.NodeExpanding, _nodeExpanding);
            }
        }

        private string _nodeExpanded;

        /// <summary>
        /// Fired after a node is expanded
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.node to get a reference to the expanded node object.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.NodeExpandedEventAttributeName)]
        public string NodeExpanded
        {
            get { return _nodeExpanded; }
            set
            {
                _nodeExpanded = value;
                ClientEvents.Add(TreeClientEvents.NodeExpanded, _nodeExpanded);
            }
        }

        private string _nodeClick;

        /// <summary>
        /// Fired on node click.
        /// Use ui.owner to get a reference to the tree.
        /// Use ui.node to get a reference to the node object being clicked.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.NodeClickEventAttributeName)]
        public string NodeClick
        {
            get { return _nodeClick; }
            set
            {
                _nodeClick = value;
                ClientEvents.Add(TreeClientEvents.NodeClick, _nodeClick);
            }
        }

        private string _nodeDoubleClick;

        /// <summary>
        /// Fired on node double click
        /// Use ui.path to get a reference to the path of the double clicked node.
        /// Use ui.element to get a reference to the jQuery element of the double clicked node.
        /// Use ui.data to get the node data.
        /// Use ui.binding to get a reference to the bindings object for the level at which the double clicked node is located.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.NodeDoubleClickEventAttributeName)]
        public string NodeDoubleClick
        {
            get { return _nodeDoubleClick; }
            set
            {
                _nodeDoubleClick = value;
                ClientEvents.Add(TreeClientEvents.NodeDoubleClick, _nodeDoubleClick);
            }
        }

        private string _dragStart;

        /// <summary>
        /// Fired on node drag start
        /// Use ui.binding to gets a reference to the binding.
        /// Use ui.data	to get a reference to the data.
        /// Use ui.element to get a reference to the element.
        /// Use ui.helper to get a reference to the helper.
        /// Use ui.offset to get a reference to the offset.
        /// Use ui.orginalPosition to get a reference to the original position of the draggable element (the node).
        /// Use ui.path	to get a reference to the node path.
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.DragStartEventAttributeName)]
        public string DragStart
        {
            get { return _dragStart; }
            set
            {
                _dragStart = value;
                ClientEvents.Add(TreeClientEvents.DragStart, _dragStart);
            }
        }

        private string _drag;

        /// <summary>
        /// Fired on node drag
        /// Use ui.binding to gets a reference to the binding.
        /// Use ui.data	to get a reference to the data.
        /// Use ui.element to get a reference to the element.
        /// Use ui.helper to get a reference to the helper.
        /// Use ui.offset to get a reference to the offset.
        /// Use ui.orginalPosition to get a reference to the original position of the draggable element (the node).
        /// Use ui.path	to get a reference to the node path.
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.DragEventAttributeName)]
        public string Drag
        {
            get { return _drag; }
            set
            {
                _drag = value;
                ClientEvents.Add(TreeClientEvents.Drag, _drag);
            }
        }

        private string _dragStop;

        /// <summary>
        /// Fired after a drag operation has completed
        /// Use ui.helper to get a reference to the helper.
        /// Use ui.offset to get a reference to the offset.
        /// Use ui.orginalPosition to get a reference to the original position of the draggable element (the node).
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.DragStopEventAttributeName)]
        public string DragStop
        {
            get { return _dragStop; }
            set
            {
                _dragStop = value;
                ClientEvents.Add(TreeClientEvents.DragStop, _dragStop);
            }
        }

        private string _nodeDropping;

        /// <summary>
        /// Fired after a drag operation has completed
        /// Use ui.helper to get a reference to the helper.
        /// Use ui.offset to get a reference to the offset.
        /// Use ui.orginalPosition to get a reference to the original position of the draggable element (the node).
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.NodeDroppingEventAttributeName)]
        public string NodeDropping
        {
            get { return _nodeDropping; }
            set
            {
                _nodeDropping = value;
                ClientEvents.Add(TreeClientEvents.NodeDropping, _nodeDropping);
            }
        }

        private string _nodeDropped;

        /// <summary>
        /// Fired after a node drop
        /// Use ui.binding to gets a reference to the binding.
        /// Use ui.data	to get a reference to the data.
        /// Use ui.draggable to get a reference to the draggable element (the node).
        /// Use ui.element to get a reference to the element.
        /// Use ui.helper to get a reference to the helper.
        /// Use ui.offset to get a reference to the offset.
        /// Use ui.path	to get a reference to the node path.
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        [HtmlAttributeName(Constants.TreeTagHelper.NodeDroppedEventAttributeName)]
        public string NodeDropped
        {
            get { return _nodeDropped; }
            set
            {
                _nodeDropped = value;
                ClientEvents.Add(TreeClientEvents.NodeDropped, _nodeDropped);
            }
        }

        public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            this.ContextualizeViewContext();
            context.Items.Add<TreeTagHelper>(this);
            await output.GetChildContentAsync();

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new TreeRenderer(this.HtmlHelper, this);
            this.DataBind();

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}