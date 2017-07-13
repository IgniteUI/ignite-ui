#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region ZoombarWrapper
	/// <summary>
	/// Wrapper for <see cref="ZoombarModel" />
	/// </summary>
	public class ZoombarWrapper
	{
		#region Members
		private ZoombarModel m;
		private HtmlHelper h;
		#endregion Members

		#region Constructors
		/// <summary>
		/// Creates a new instance of the ZoombarWrapper class
		/// </summary>
		/// <param name="helper"></param>
		public ZoombarWrapper(HtmlHelper helper)
		{
			this.m = new ZoombarModel();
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
			this.m.ID = id;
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
			this.m.Type = type;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.Provider"/>
		/// </summary>
		/// <param name="providerName"></param>
		/// <returns></returns>
		public ZoombarWrapper Provider(string providerName)
		{
			this.m.Provider = providerName;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.Target"/>
		/// </summary>
		/// <returns></returns>
		public ZoombarWrapper Target(string target)
		{
			this.m.Target = target;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.Clone"/>
		/// </summary>
		/// <param name="config"></param>
		/// <returns></returns>
		public ZoombarWrapper SetZoombarCloneAuto(ZoombarCloneConfig config)
		{
			this.m.Clone = config;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.Clone"/>
		/// </summary>
		/// <param name="model"></param>
		/// <returns></returns>
		public ZoombarWrapper SetZoombarCloneByModel(IModel model)
		{
			this.m.Clone = model;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.Width"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public ZoombarWrapper Width(string width)
		{
			this.m.Width = width;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.Height"/>
		/// </summary>
		/// <param name="height"></param>
		/// <returns></returns>
		public ZoombarWrapper Height(string height)
		{
			this.m.Height = height;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.ZoomAction"/>
		/// </summary>
		/// <param name="action"></param>
		/// <returns></returns>
		public ZoombarWrapper ZoomAction(ZoomActionType action)
		{
			this.m.ZoomAction = action;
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
			this.m.DefaultZoomWindow = zww.ZoomWindow;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.HoverStyleAnimationDuration"/>
		/// </summary>
		/// <param name="dur"></param>
		/// <returns></returns>
		public ZoombarWrapper HoverStyleAnimationDuration(int dur)
		{
			this.m.HoverStyleAnimationDuration = dur;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.WindowPanDuration"/>
		/// </summary>
		/// <param name="dur"></param>
		/// <returns></returns>
		public ZoombarWrapper WindowPanDuration(int dur)
		{
			this.m.WindowPanDuration = dur;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.TabIndex"/>
		/// </summary>
		/// <param name="index"></param>
		/// <returns></returns>
		public ZoombarWrapper TabIndex(int index)
		{
			this.m.TabIndex = index;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoombarModel.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public ZoombarWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.m.HtmlAttributes = htmlAttributes;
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
			return MvcHtmlString.Create(new ZoombarRenderer(this.h, this.m).Render());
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
				return this.m;
			}
		}
		#endregion Reference to ZoombarModel
	}

	#endregion
}