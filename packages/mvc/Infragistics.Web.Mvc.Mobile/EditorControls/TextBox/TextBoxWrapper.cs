#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.TextBoxModel"/> model.
	/// </summary>
	public class TextBoxWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public TextBoxModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public TextBoxWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new TextBoxModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// Gets/sets the ID of the TextBox model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public TextBoxWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public TextBoxWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Mini"/>
		/// </summary>
		/// <param name="mini"></param>
		/// <returns></returns>
		public TextBoxWrapper Mini(bool? mini)
		{
			this.Model.Mini = mini;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.UseNative"/>
		/// </summary>
		/// <param name="useNative"></param>
		/// <returns></returns>
		public TextBoxWrapper UseNative(bool useNative)
		{
			this.Model.UseNative = useNative;
			return this;
		}

		/// <summary>
		/// <see cref="TextBoxModel.Text"/>
		/// </summary>
		/// <param name="text"></param>
		/// <returns></returns>
		public TextBoxWrapper Text(string text)
		{
			this.Model.Text = text;
			return this;
		}

		/// <summary>
		/// <see cref="TextBoxModel.Mode"/>
		/// </summary>
		/// <param name="textEditorTextMode"></param>
		/// <returns></returns>
		public TextBoxWrapper Mode(TextEditorTextMode textEditorTextMode)
		{
			this.Model.Mode = textEditorTextMode;
			return this;
		}

		/// <summary>
		/// <see cref="FormWidgetBase.Label"/>
		/// </summary>
		/// <param name="label"></param>
		/// <returns></returns>
		public TextBoxWrapper Label(string label)
		{
			this.Model.Label = label;
			return this;
		}

		/// <summary>
		/// <see cref="FormWidgetBase.HideLabel"/>
		/// </summary>
		/// <param name="hideLabel"></param>
		/// <returns></returns>
		public TextBoxWrapper HideLabel(bool hideLabel)
		{
			this.Model.HideLabel = hideLabel;
			return this;
		}

		/// <summary>
		/// <see cref="TextBoxModel.Disabled"/>
		/// </summary>
		/// <param name="disabled"></param>
		/// <returns></returns>
		public TextBoxWrapper Disabled(bool disabled)
		{
			this.Model.Disabled = disabled;
			return this;
		}

		/// <summary>
		/// <see cref="TextBoxModel.ClearSearchButtonText"/>
		/// </summary>
		/// <param name="clearSearchButtonText"></param>
		/// <returns></returns>
		public TextBoxWrapper ClearSearchButtonText(string clearSearchButtonText)
		{
			this.Model.ClearSearchButtonText = clearSearchButtonText;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public TextBoxWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

		#endregion //Setters (Chaining)

		#region Public Methods
		/// <summary>
		/// Render the TextBox widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public MvcHtmlString Render()
		{
			return MvcHtmlString.Create(new TextBoxRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods
	}
}