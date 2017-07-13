using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="TreeModel" /> model
    /// </summary>
    public class TreeWrapper
    {
        #region Members

        IHtmlHelper _helper;

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the igTree model.
        /// </summary>
        /// <value>The igTree model.</value>
        public TreeModel Model { get; set; }

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="TreeWrapper"/> class.
        /// </summary>
        /// <param name="helper">The helper.</param>
        public TreeWrapper(IHtmlHelper helper)
        {
            this._helper = helper;
            this.Model = new TreeModel();
        }

        #endregion

        #region Setters (for Chaining)

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.ID"/>.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <returns>self</returns>
        public TreeWrapper ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.HtmlAttributes"/>.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes dictionary.</param>
        /// <returns>self</returns>
        public TreeWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.Width"/>.
        /// </summary>
        /// <param name="width">The width.</param>
        /// <returns>self</returns>
        public TreeWrapper Width(string width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.Height"/>.
        /// </summary>
        /// <param name="height">The height.</param>
        /// <returns>self</returns>
        public TreeWrapper Height(string height)
        {
            this.Model.Height = height;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.CheckboxMode"/>.
        /// </summary>
        /// <param name="mode">The mode.</param>
        /// <returns>self</returns>
        public TreeWrapper CheckboxMode(CheckboxMode? mode)
        {
            this.Model.CheckboxMode = mode;
            return this;
        }

        /// <summary>
        /// Enables <see cref="TreeModel.SingleBranchExpand"/>.
        /// </summary>
        /// <param name="singleBranchExpand">The single branch expand.</param>
        /// <returns>self</returns>
        public TreeWrapper SingleBranchExpand(bool? singleBranchExpand)
        {
            this.Model.SingleBranchExpand = singleBranchExpand;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.AnimationDuration"/>.
        /// </summary>
        /// <param name="animationDuration">Duration of the animation.</param>
        /// <returns>self</returns>
        public TreeWrapper AnimationDuration(int? animationDuration)
        {
            this.Model.AnimationDuration = animationDuration;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.ParentNodeImageUrl"/>.
        /// </summary>
        /// <param name="parentNodeImgUrl">The parent node img URL.</param>
        /// <returns>self</returns>
        public TreeWrapper ParentNodeImageUrl(string parentNodeImgUrl)
        {
            this.Model.ParentNodeImageUrl = parentNodeImgUrl;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.ParentNodeImageClass"/>.
        /// </summary>
        /// <param name="parentNodeImgClass">The parent node img class.</param>
        /// <returns>self</returns>
        public TreeWrapper ParentNodeImageClass(string parentNodeImgClass)
        {
            this.Model.ParentNodeImageClass = parentNodeImgClass;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.ParentNodeImageTooltip"/>.
        /// </summary>
        /// <param name="parentNodeImgTooltip">The parent node img tooltip.</param>
        /// <returns>self</returns>
        public TreeWrapper ParentNodeImageTooltip(string parentNodeImgTooltip)
        {
            this.Model.ParentNodeImageTooltip = parentNodeImgTooltip;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.LeafNodeImageUrl"/>.
        /// </summary>
        /// <param name="leafNodeImgUrl">The leaf node img URL.</param>
        /// <returns>self</returns>
        public TreeWrapper LeafNodeImageUrl(string leafNodeImgUrl)
        {
            this.Model.LeafNodeImageUrl = leafNodeImgUrl;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.LeafNodeImageClass"/>.
        /// </summary>
        /// <param name="leafNodeImgClass">The leaf node img class.</param>
        /// <returns>self</returns>
        public TreeWrapper LeafNodeImageClass(string leafNodeImgClass)
        {
            this.Model.LeafNodeImageClass = leafNodeImgClass;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.LeafNodeImageTooltip"/>.
        /// </summary>
        /// <param name="leafNodeImgTooltip">The leaf node img tooltip.</param>
        /// <returns>self</returns>
        public TreeWrapper LeafNodeImageTooltip(string leafNodeImgTooltip)
        {
            this.Model.LeafNodeImageTooltip = leafNodeImgTooltip;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.PathSeparator"/>.
        /// </summary>
        /// <param name="pathSeparator">The path separator.</param>
        /// <returns>self</returns>
        public TreeWrapper PathSeparator(char pathSeparator)
        {
            this.Model.PathSeparator = pathSeparator;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.DataSourceUrl"/>.
        /// </summary>
        /// <param name="dataSourceUrl">The data source URL.</param>
        /// <returns>self</returns>
        public TreeWrapper DataSourceUrl(string dataSourceUrl)
        {
            this.Model.DataSourceUrl = dataSourceUrl;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.DataSourceType"/>.
        /// </summary>
        /// <param name="dataSourceType">Type of the data source.</param>
        /// <returns>self</returns>
        public TreeWrapper DataSourceType(string dataSourceType)
        {
            this.Model.DataSourceType = dataSourceType;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.HotTracking"/>.
        /// </summary>
        /// <param name="hotTracking">if set to <c>false</c> nodes would not get hover style applied on hover.</param>
        /// <returns>self</returns>
        public TreeWrapper HotTracking(bool hotTracking)
        {
            this.Model.HotTracking = hotTracking;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.DataSource"/>.
        /// </summary>
        /// <param name="dataSource">The data source.</param>
        /// <returns>self</returns>
        public TreeWrapper DataSource(object dataSource)
        {
            this.Model.DataSource = dataSource;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.ResponseDataKey"/>.
        /// </summary>
        /// <param name="responseDataKey">The response data key.</param>
        /// <returns>self</returns>
        public TreeWrapper ResponseDataKey(string responseDataKey)
        {
            this.Model.ResponseDataKey = responseDataKey;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.ResponseDataType"/>.
        /// </summary>
        /// <param name="responseDataType">Type of the response data.</param>
        /// <returns>self</returns>
        public TreeWrapper ResponseDataType(string responseDataType)
        {
            this.Model.ResponseDataType = responseDataType;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.InitialExpandDepth"/>.
        /// </summary>
        /// <param name="initialExpandDepth">The initial expand depth.</param>
        /// <returns>self</returns>
        public TreeWrapper InitialExpandDepth(int? initialExpandDepth)
        {
            this.Model.InitialExpandDepth = initialExpandDepth;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.LoadOnDemand"/>.
        /// </summary>
        /// <param name="loadOnDemand">The load on demand.</param>
        /// <returns>self</returns>
        public TreeWrapper LoadOnDemand(bool? loadOnDemand)
        {
            this.Model.LoadOnDemand = loadOnDemand;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.Bindings"/>.
        /// </summary>
        /// <param name="treeBindings">The tree bindings.</param>
        /// <returns>self</returns>
        public TreeWrapper Bindings(Action<TreeBindingsWrapper> treeBindings)
        {
            TreeBindingsWrapper bindingsWrapper = new TreeBindingsWrapper(this.Model.Bindings);
            treeBindings(bindingsWrapper);
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.DefaultNodeTarget"/>.
        /// </summary>
        /// <param name="defaultNodeTarget">The default node target.</param>
        /// <returns>self</returns>
        public TreeWrapper DefaultNodeTarget(string defaultNodeTarget)
        {
            this.Model.DefaultNodeTarget = defaultNodeTarget;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.DragAndDrop"/>.
        /// </summary>
        /// <param name="dragAndDrop">The drag and drop.</param>
        /// <returns></returns>
        public TreeWrapper DragAndDrop(bool? dragAndDrop)
        {
            this.Model.DragAndDrop = dragAndDrop;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.UpdateUrl"/>.
        /// </summary>
        /// <param name="updateUrl">The update URL.</param>
        /// <returns>self</returns>
        public TreeWrapper UpdateUrl(string updateUrl)
        {
            this.Model.UpdateUrl = updateUrl;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="TreeModel.DragAndDropSettings"/>.
        /// </summary>
        /// <param name="dragAndDropSettings">The drag and drop settings.</param>
        /// <returns>self</returns>
        public TreeWrapper DragAndDropSettings(Action<TreeDragAndDropSettingsWrapper> dragAndDropSettings)
        {
            TreeDragAndDropSettingsWrapper wrapper = new TreeDragAndDropSettingsWrapper(this.Model.DragAndDropSettings);
            dragAndDropSettings(wrapper);
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="clientEvents">The client events.</param>
        /// <returns>self</returns>
        public TreeWrapper ClientEvents(Dictionary<string, string> clientEvents)
        {
            this.Model.ClientEvents = clientEvents;
            return this;
        }

        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
        /// </summary>
        /// <param name="eventName">Name of the event.</param>
        /// <param name="eventHandler">The event handler.</param>
        /// <returns>self</returns>
        public TreeWrapper AddClientEvent(string eventName, string eventHandler)
        {
            this.Model.AddClientEvent(eventName, eventHandler);
            return this;
        }

        /// <summary>
        /// Performs databinding for the tree model <see cref="TreeModel.DataBind()"/>.
        /// </summary>
        /// <returns>self</returns>
        public TreeWrapper DataBind()
        {
            this.Model.DataBind();
            return this;
        }

        #endregion

        #region Public Methods

        /// <summary>
        /// Render the tree widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>Html String</returns>
        public HtmlString Render()
        {
            return new HtmlString(new TreeRenderer(this._helper, this.Model).Render());
        }

        #endregion
    }
}