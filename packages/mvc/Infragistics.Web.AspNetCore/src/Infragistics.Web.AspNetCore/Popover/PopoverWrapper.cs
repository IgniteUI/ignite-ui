using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="PopoverModel" />
	/// </summary>
	public class PopoverWrapper : PopoverWrapperBase<PopoverModel, PopoverWrapper>
	{
		#region Constructors
		/// <summary>
		/// Creates a new instance of the PopoverWrapper class
		/// </summary>
		/// <param name="helper"></param>
		public PopoverWrapper(IHtmlHelper helper) : base(helper) { }
		#endregion Constructors

		#region Public Methods
		/// <summary>
		/// Render the popover widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns>Html String</returns>
		public HtmlString Render()
		{
			return new HtmlString(new PopoverRenderer(this.h, this.m).Render());
		}
		#endregion Public Methods
	}
	/// <summary>
	/// Internal implementation of the wrapper for <see cref="PopoverModel" />
	/// </summary>
	public class PopoverWrapperBase<T, TOut>
		where T : PopoverModel, new()
		where TOut : PopoverWrapperBase<T, TOut>
	{
		#region Members
		internal T m;
		internal IHtmlHelper h;
		#endregion Members

		#region Constructors
		internal PopoverWrapperBase(IHtmlHelper helper)
		{
			this.m = new T();
			this.h = helper;
		}
		#endregion Constructors

		#region Chained Methods
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.ID"/>
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public TOut ID(string id)
		{
			this.m.ID = id;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.CloseOnBlur"/>
		/// </summary>
		/// <param name="closeOnBlur"></param>
		/// <returns></returns>
		public TOut CloseOnBlur(bool closeOnBlur)
		{
			this.m.CloseOnBlur = closeOnBlur;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.Direction"/>
		/// </summary>
		/// <param name="direction"></param>
		/// <returns></returns>
		public TOut Direction(PopoverDirection direction)
		{
			this.m.Direction = direction;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.DirectionPriority"/>
		/// </summary>
		/// <param name="directionPriority"></param>
		/// <returns></returns>
		public TOut DirectionPriority(List<PopoverDirectionPriority> directionPriority)
		{
			this.m.DirectionPriority = directionPriority;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.Position"/>
		/// </summary>
		/// <param name="position"></param>
		/// <returns></returns>
		public TOut Position(PopoverPosition position)
		{
			this.m.Position = position;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.Width"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public TOut Width(int width)
		{
			this.m.Width = width;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.Height"/>
		/// </summary>
		/// <param name="height"></param>
		/// <returns></returns>
		public TOut Height(int height)
		{
			this.m.Height = height;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.MaxWidth"/>
		/// </summary>
		/// <param name="maxWidth"></param>
		/// <returns></returns>
		public TOut MaxWidth(string maxWidth)
		{
			this.m.MaxWidth = maxWidth;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.MaxHeight"/>
		/// </summary>
		/// <param name="maxHeight"></param>
		/// <returns></returns>
		public TOut MaxHeight(string maxHeight)
		{
			this.m.MaxHeight = maxHeight;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.AnimationDuration"/>
		/// </summary>
		/// <param name="animationDuration"></param>
		/// <returns></returns>
		public TOut AnimationDuration(int animationDuration)
		{
			this.m.AnimationDuration = animationDuration;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.ContentTemplate"/>
		/// </summary>
		/// <param name="contentTemplate"></param>
		/// <returns></returns>
		public TOut ContentTemplate(string contentTemplate)
		{
			this.m.ContentTemplate = contentTemplate;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.HeaderTemplate"/>
		/// </summary>
		/// <param name="headerTemplate"></param>
		/// <returns></returns>
		public TOut HeaderTemplate(Action<HeaderTemplateWrapper> headerTemplate)
		{
			var ht = new HeaderTemplateWrapper();
			headerTemplate(ht);
			this.m.HeaderTemplate = ht.HeaderTemplate;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.Selectors"/>
		/// </summary>
		/// <param name="selectors"></param>
		/// <returns></returns>
		public TOut Selectors(string selectors)
		{
			this.m.Selectors = selectors;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.ShowOn"/>
		/// </summary>
		/// <param name="showOn"></param>
		/// <returns></returns>
		public TOut ShowOn(ShowOn showOn)
		{
			this.m.ShowOn = showOn;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.Containment"/>
		/// </summary>
		/// <param name="containment"></param>
		/// <returns></returns>
		public TOut Containment(string containment)
		{
			this.m.Containment = containment;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.PopoverModel.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public TOut HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.m.HtmlAttributes = htmlAttributes;
			return this as TOut;
		}
		#endregion Chained Methods

		#region Setters: ClientEvents
#if MOBILE
		/// <summary>
		/// <see cref="MobileModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="events"></param>
		/// <returns></returns>
#else
		/// <summary>
		/// <see cref="ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="events"></param>
		/// <returns></returns>
#endif
		public TOut ClientEvents(Dictionary<string, string> events)
		{
			this.m.ClientEvents = events;
			return this as TOut;
		}
#if MOBILE
		/// <summary>
		/// <see cref="MobileModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="jsFunction"></param>
		/// <returns></returns>
#else
		/// <summary>
		/// <see cref="ModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="jsFunction"></param>
		/// <returns></returns>
#endif
		public TOut AddClientEvent(string eventName, string jsFunction)
		{
			this.m.AddClientEvent(eventName, jsFunction);
			return this as TOut;
		}
		#endregion

		#region Reference to PopoverModel
		/// <summary>
		/// <see cref="PopoverModel"/>
		/// </summary>
		public PopoverModel PopoverModel
		{
			get
			{
				return this.m;
			}
		}
		#endregion Reference to PopoverModel
	}
}