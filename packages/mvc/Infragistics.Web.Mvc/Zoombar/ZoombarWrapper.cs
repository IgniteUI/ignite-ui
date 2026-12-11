#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Infragistics.Web.Mvc.Framework;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region ZoombarWrapper
	/// <summary>
	/// Wrapper for <see cref="ZoombarModel" />
	/// </summary>
    public class ZoombarWrapper : LocalizationBaseWrapper<ZoombarModel, ZoombarWrapper>
	{
		#region Members
		private HtmlHelper h;
		#endregion Members

		#region Constructors
		/// <summary>
		/// Creates a new instance of the ZoombarWrapper class
		/// </summary>
		/// <param name="helper"></param>
		public ZoombarWrapper(HtmlHelper helper)
		{
			this.Model = new ZoombarModel();
			this.h = helper;
		}
		#endregion Constructors

		#region Chained Methods
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.ID"/>
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public ZoombarWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.Type"/>
		/// </summary>
		/// <param name="type"></param>
		/// <returns></returns>
		[Obsolete("The option is obsolete and will be removed. Please use the Provider option instead")]
		public ZoombarWrapper Type(ZoomableWidgetType type)
		{
			this.Model.Type = type;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.Provider"/>
		/// </summary>
		/// <param name="providerName"></param>
		/// <returns></returns>
		public ZoombarWrapper Provider(string providerName)
		{
			this.Model.Provider = providerName;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.Target"/>
		/// </summary>
		/// <returns></returns>
		public ZoombarWrapper Target(string target)
		{
			this.Model.Target = target;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.Clone"/>
		/// </summary>
		/// <param name="config"></param>
		/// <returns></returns>
		public ZoombarWrapper SetZoombarCloneAuto(ZoombarCloneConfig config)
		{
			this.Model.Clone = config;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.Clone"/>
		/// </summary>
		/// <param name="model"></param>
		/// <returns></returns>
		public ZoombarWrapper SetZoombarCloneByModel(IModel model)
		{
			this.Model.Clone = model;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.Width"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public ZoombarWrapper Width(string width)
		{
			this.Model.Width = width;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.Height"/>
		/// </summary>
		/// <param name="height"></param>
		/// <returns></returns>
		public ZoombarWrapper Height(string height)
		{
			this.Model.Height = height;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.ZoomAction"/>
		/// </summary>
		/// <param name="action"></param>
		/// <returns></returns>
		public ZoombarWrapper ZoomAction(ZoomActionType action)
		{
			this.Model.ZoomAction = action;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.DefaultZoomWindow"/>
		/// </summary>
		/// <param name="defaultZoomWindow"></param>
		/// <returns></returns>
		public ZoombarWrapper DefaultZoomWindow(Action<ZoomWindowWrapper> defaultZoomWindow)
		{
			var zww = new ZoomWindowWrapper();
			defaultZoomWindow(zww);
			this.Model.DefaultZoomWindow = zww.ZoomWindow;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.HoverStyleAnimationDuration"/>
		/// </summary>
		/// <param name="dur"></param>
		/// <returns></returns>
		public ZoombarWrapper HoverStyleAnimationDuration(int dur)
		{
			this.Model.HoverStyleAnimationDuration = dur;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.WindowPanDuration"/>
		/// </summary>
		/// <param name="dur"></param>
		/// <returns></returns>
		public ZoombarWrapper WindowPanDuration(int dur)
		{
			this.Model.WindowPanDuration = dur;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.TabIndex"/>
		/// </summary>
		/// <param name="index"></param>
		/// <returns></returns>
		public ZoombarWrapper TabIndex(int index)
		{
			this.Model.TabIndex = index;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public ZoombarWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}
		#endregion Chained Methods

		#region Public Methods
		/// <summary>
		/// Render the zoombar widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns>Html String</returns>
		public MvcHtmlString Render()
		{
			return MvcHtmlString.Create(new ZoombarRenderer(this.h, this.Model).Render());
		}
		#endregion Public Methods

		#region Reference to ZoombarModel
		/// <summary>
		/// <see cref="ZoombarModel"/>
		/// </summary>
		public ZoombarModel ZoombarModel
		{
			get
			{
				return this.Model;
			}
		}
		#endregion Reference to ZoombarModel
	}

	#endregion
}