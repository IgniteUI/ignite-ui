#region using
using System;
using Microsoft.AspNetCore.Mvc;
using System.Text;

using System.Collections;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;
#endregion

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	/// <summary>
	/// Wrapper for <see cref="LoaderModel"/> model.
	/// </summary>
	public class LoaderWrapper
	{
		#region Members
		private IHtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public LoaderModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public LoaderWrapper(IHtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new LoaderModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="LoaderModel.ID"/>
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public LoaderWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="LoaderModel.ScriptPath"/>
		/// </summary>
		/// <param name="scriptPath"></param>
		/// <returns></returns>
		public LoaderWrapper ScriptPath(string scriptPath)
		{
			this.Model.ScriptPath = scriptPath;
			return this;
		}

		/// <summary>
		/// <see cref="LoaderModel.CssPath"/>
		/// </summary>
		/// <param name="cssPath"></param>
		/// <returns></returns>
		public LoaderWrapper CssPath(string cssPath)
		{
			this.Model.CssPath = cssPath;
			return this;
		}

		/// <summary>
		/// <see cref="LoaderModel.Resources"/>
		/// </summary>
		/// <param name="resources"></param>
		/// <returns></returns>
		public LoaderWrapper Resources(string resources)
		{
			this.Model.Resources = resources;
			string[] ress = resources.Split(',');
            
			foreach (string res in ress)
				RendererBase.RequestResource(res, this._helper);
			return this;
		}

		/// <summary>
		/// <see cref="LoaderModel.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public LoaderWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="LoaderModel.Locale"/>
		/// </summary>
		/// <param name="locale"></param>
		/// <returns></returns>
		public LoaderWrapper Locale(string locale)
		{
			this.Model.Locale = locale;
			return this;
		}

		/// <summary>
		/// <see cref="LoaderModel.LocalePath"/>
		/// </summary>
		/// <param name="localePath"></param>
		/// <returns></returns>
		public LoaderWrapper LocalePath(string localePath)
		{
			this.Model.LocalePath = localePath;
			return this;
		}

        /// <summary>
        /// <see cref="LoaderModel.AutoDetectLocale"/>
        /// </summary>
        /// <param name="autoDetectLocale"></param>
        /// <returns></returns>
        public LoaderWrapper AutoDetectLocale(bool autoDetectLocale)
        {
            this.Model.AutoDetectLocale = autoDetectLocale;
            return this;
        }

		/// <summary>
		/// <see cref="LoaderModel.Regional"/>
		/// </summary>
		/// <param name="regional"></param>
		/// <returns></returns>
		public LoaderWrapper Regional(string regional)
		{
			this.Model.Regional = regional;
			return this;
		}
		
		#endregion

		#region Public Methods
		/// <summary>
		/// Render the loader widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns>A HTML div with an input inside it and a script tag bellow the div that adds the video player widget to the div.</returns>
		public HtmlString Render()
		{
			return new HtmlString(new LoaderRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods
	}
}