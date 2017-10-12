using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="NotifierModel" />
    /// </summary>
    public class NotifierWrapper : NotifierWrapperBase<NotifierModel, NotifierWrapper>
    {
        #region Constructors
        /// <summary>
        /// Creates a new instance of the NotifierWrapper class
        /// </summary>
        /// <param name="helper"></param>
        public NotifierWrapper(IHtmlHelper helper) : base(helper) { }
		#endregion Constructors

        #region Public Methods
        /// <summary>
        /// Render the popover widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>Html String</returns>
        public HtmlString Render()
        {
            return new HtmlString(new NotifierRenderer(this.h, this.m).Render());
        }
        #endregion Public Methods
    }

    /// <summary>
    /// Options wrapper for <see cref="NotifierModel" />
    /// </summary>
    public class NotifierOptionsWrapper : NotifierWrapperBase<NotifierModel, NotifierOptionsWrapper>
    {
        #region Constructors
        /// <summary>
        /// Creates a new instance of the NotifierWrapper class with model settings
        /// </summary>
        /// <param name="model"></param>
        public NotifierOptionsWrapper(NotifierModel model) : base(null) 
        {
            this.m = model;
        }
        #endregion Constructors
    }

    /// <summary>
    /// Internal implementation of the wrapper for <see cref="NotifierModel" />
    /// </summary>
    public class NotifierWrapperBase<T, TOut> : PopoverWrapperBase<T, TOut>
        where T : NotifierModel, new()
        where TOut : NotifierWrapperBase<T, TOut>
    {
        #region Constructors
        internal NotifierWrapperBase(IHtmlHelper helper) : base(helper) {}
		#endregion Constructors


        #region Setters (Chaining)
        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.NotifierModel.State"/>
        /// </summary>
        /// <param name="state"></param>
        /// <returns></returns>
        public TOut State(NotifierState state)
        {
            this.m.State = state;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.NotifierModel.NotifyLevel"/>
        /// </summary>
        /// <param name="notifyLevel"></param>
        /// <returns></returns>
        public TOut NotifyLevel(NotifierState notifyLevel)
        {
            this.m.NotifyLevel = notifyLevel;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.NotifierModel.AppendTo"/>
        /// </summary>
        /// <param name="appendTo"></param>
        /// <returns></returns>
        public TOut AppendTo(string appendTo)
        {
            this.m.AppendTo = appendTo;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.NotifierModel.Mode"/>
        /// </summary>
        /// <param name="mode"></param>
        /// <returns></returns>
        public TOut Mode(NotifierMode mode)
        {
            this.m.Mode = mode;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.NotifierModel.AllowCSSOnTarget"/>
        /// </summary>
        /// <param name="allowCSSOnTarget"></param>
        /// <returns></returns>
        public TOut AllowCSSOnTarget(bool allowCSSOnTarget)
        {
            this.m.AllowCSSOnTarget = allowCSSOnTarget;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.NotifierModel.Messages"/>
        /// </summary>
        /// <param name="success"></param>
        /// <param name="info"></param>
        /// <param name="warning"></param>
        /// <param name="error"></param>
        /// <returns></returns>
        public TOut Messages(string success, string info, string warning, string error)
        {
            this.m.Messages = new NotifierMessages(success, info, warning, error);
            return this as TOut;
        }

        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.NotifierModel.Messages"/>
        /// </summary>
        /// <param name="messages"></param>
        /// <returns></returns>
        public TOut Messages(NotifierMessages messages)
        {
            this.m.Messages = messages;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.NotifierModel.ShowIcon"/>
        /// </summary>
        /// <param name="showIcon"></param>
        /// <returns></returns>
        public TOut ShowIcon(bool showIcon)
        {
            this.m.ShowIcon = showIcon;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.NotifierModel.AnimationSlideDistance"/>
        /// </summary>
        /// <param name="animationSlideDistance"></param>
        /// <returns></returns>
        public TOut AnimationSlideDistance(int animationSlideDistance)
        {
            this.m.AnimationSlideDistance = animationSlideDistance;
            return this as TOut;
        }

        #endregion Setters (Chaining)
    }
}