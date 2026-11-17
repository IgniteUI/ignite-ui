using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Infragistics.Web.Mvc;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="ToolbarTextModel"/> model.
	/// </summary>
	public class ToolbarTextWrapper
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public ToolbarTextModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public ToolbarTextWrapper(ToolbarTextModel model)
		{
			this.Model = model;
		}
		#endregion

		#region Setters (Chaining)

		#region Bold
		/// <summary>
		/// <see cref="ToolbarTextModel.IsBold"/>
		/// </summary>
		/// <param name="isBold"></param>
		/// <returns></returns>
		public ToolbarTextWrapper IsBold(bool isBold)
		{
			this.Model.IsBold = isBold;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarTextModel.BoldButtonTooltip"/>
		/// </summary>
		/// <param name="boldButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarTextWrapper BoldButtonTooltip(string boldButtonTooltip)
		{
			this.Model.BoldButtonTooltip = boldButtonTooltip;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarTextModel.BoldButtonIcon"/>
		/// </summary>
		/// <param name="boldButtonIcon"></param>
		/// <returns></returns>
		public ToolbarTextWrapper BoldButtonIcon(string boldButtonIcon)
		{
			this.Model.BoldButtonIcon = boldButtonIcon;
			return this;
		}
		#endregion

		#region Italic
		/// <summary>
		/// <see cref="ToolbarTextModel.IsItalic"/>
		/// </summary>
		/// <param name="isItalic"></param>
		/// <returns></returns>
		public ToolbarTextWrapper IsItalic(bool isItalic)
		{
			this.Model.IsItalic = isItalic;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarTextModel.ItalicButtonTooltip"/>
		/// </summary>
		/// <param name="italicButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarTextWrapper ItalicButtonTooltip(string italicButtonTooltip)
		{
			this.Model.ItalicButtonTooltip = italicButtonTooltip;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarTextModel.ItalicButtonIcon"/>
		/// </summary>
		/// <param name="italicButtonIcon"></param>
		/// <returns></returns>
		public ToolbarTextWrapper ItalicButtonIcon(string italicButtonIcon)
		{
			this.Model.ItalicButtonIcon = italicButtonIcon;
			return this;
		}
		#endregion

		#region Underline
		/// <summary>
		/// <see cref="ToolbarTextModel.IsUnderline"/>
		/// </summary>
		/// <param name="isUnderline"></param>
		/// <returns></returns>
		public ToolbarTextWrapper IsUnderline(bool isUnderline)
		{
			this.Model.IsUnderline = isUnderline;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarTextModel.UnderlineButtonTooltip"/>
		/// </summary>
		/// <param name="underlineButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarTextWrapper UnderlineButtonTooltip(string underlineButtonTooltip)
		{
			this.Model.UnderlineButtonTooltip = underlineButtonTooltip;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarTextModel.UnderlineButtonIcon"/>
		/// </summary>
		/// <param name="underlineButtonIcon"></param>
		/// <returns></returns>
		public ToolbarTextWrapper UnderlineButtonIcon(string underlineButtonIcon)
		{
			this.Model.UnderlineButtonIcon = underlineButtonIcon;
			return this;
		}
		#endregion

		#region Strikethrough
		/// <summary>
		/// <see cref="ToolbarTextModel.IsStrikethrough"/>
		/// </summary>
		/// <param name="isStrikethrough"></param>
		/// <returns></returns>
		public ToolbarTextWrapper IsStrikethrough(bool isStrikethrough)
		{
			this.Model.IsStrikethrough = isStrikethrough;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarTextModel.StrikethroughButtonTooltip"/>
		/// </summary>
		/// <param name="strikethroughButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarTextWrapper StrikethroughButtonTooltip(string strikethroughButtonTooltip)
		{
			this.Model.StrikethroughButtonTooltip = strikethroughButtonTooltip;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarTextModel.StrikethroughButtonIcon"/>
		/// </summary>
		/// <param name="strikethroughButtonIcon"></param>
		/// <returns></returns>
		public ToolbarTextWrapper StrikethroughButtonIcon(string strikethroughButtonIcon)
		{
			this.Model.StrikethroughButtonIcon = strikethroughButtonIcon;
			return this;
		}
		#endregion

		#region Increase Font Size
		/// <summary>
		/// <see cref="ToolbarTextModel.IsIncreaseFont"/>
		/// </summary>
		/// <param name="isIncreaseFont"></param>
		/// <returns></returns>
		public ToolbarTextWrapper IsIncreaseFont(bool isIncreaseFont)
		{
			this.Model.IsIncreaseFont = isIncreaseFont;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarTextModel.IncreaseFontButtonTooltip"/>
		/// </summary>
		/// <param name="increaseFontButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarTextWrapper IncreaseFontButtonTooltip(string increaseFontButtonTooltip)
		{
			this.Model.IncreaseFontButtonTooltip = increaseFontButtonTooltip;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarTextModel.IncreaseFontButtonIcon"/>
		/// </summary>
		/// <param name="increaseFontButtonIcon"></param>
		/// <returns></returns>
		public ToolbarTextWrapper IncreaseFontButtonIcon(string increaseFontButtonIcon)
		{
			this.Model.IncreaseFontButtonIcon = increaseFontButtonIcon;
			return this;
		}
		#endregion

		#region Decrease Font Size
		/// <summary>
		/// <see cref="ToolbarTextModel.IsDecreaseFont"/>
		/// </summary>
		/// <param name="isDecreaseFont"></param>
		/// <returns></returns>
		public ToolbarTextWrapper IsDecreaseFont(bool isDecreaseFont)
		{
			this.Model.IsDecreaseFont = isDecreaseFont;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarTextModel.DecreaseFontButtonTooltip"/>
		/// </summary>
		/// <param name="decreaseFontButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarTextWrapper DecreaseFontButtonTooltip(string decreaseFontButtonTooltip)
		{
			this.Model.DecreaseFontButtonTooltip = decreaseFontButtonTooltip;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarTextModel.DecreaseFontButtonIcon"/>
		/// </summary>
		/// <param name="decreaseFontButtonIcon"></param>
		/// <returns></returns>
		public ToolbarTextWrapper DecreaseFontButtonIcon(string decreaseFontButtonIcon)
		{
			this.Model.DecreaseFontButtonIcon = decreaseFontButtonIcon;
			return this;
		}
		#endregion

		#region Font Family
		/// <summary>
		/// <see cref="ToolbarTextModel.FontFamilyComboWidth"/>
		/// </summary>
		/// <param name="fontFamilyComboWidth"></param>
		/// <returns></returns>
		public ToolbarTextWrapper FontFamilyComboWidth(int fontFamilyComboWidth)
		{
			this.Model.FontFamilyComboWidth = fontFamilyComboWidth;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarTextModel.FontFamilyComboHeight"/>
		/// </summary>
		/// <param name="fontFamilyComboHeight"></param>
		/// <returns></returns>
		public ToolbarTextWrapper FontFamilyComboHeight(int fontFamilyComboHeight)
		{
			this.Model.FontFamilyComboHeight = fontFamilyComboHeight;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarTextModel.FontFamilies"/>
		/// </summary>
		/// <param name="fontFamilies"></param>
		/// <returns></returns>
		public ToolbarTextWrapper FontFamilies(List<HtmlEditorFontNames> fontFamilies)
		{
			this.Model.FontFamilies = fontFamilies;
			return this;
		}
		#endregion

		#region Font Size
		/// <summary>
		/// <see cref="ToolbarTextModel.FontSizeComboWidth"/>
		/// </summary>
		/// <param name="fontSizeComboWidth"></param>
		/// <returns></returns>
		public ToolbarTextWrapper FontSizeComboWidth(int fontSizeComboWidth)
		{
			this.Model.FontSizeComboWidth = fontSizeComboWidth;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarTextModel.FontSizeComboHeight"/>
		/// </summary>
		/// <param name="fontSizeComboHeight"></param>
		/// <returns></returns>
		public ToolbarTextWrapper FontSizeComboHeight(int fontSizeComboHeight)
		{
			this.Model.FontSizeComboHeight = fontSizeComboHeight;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarTextModel.FontSizes"/>
		/// </summary>
		/// <param name="fontSizes"></param>
		/// <returns></returns>
		public ToolbarTextWrapper FontSizes(List<HtmlEditorFontSizes> fontSizes)
		{
			this.Model.FontSizes = fontSizes;
			return this;
		}
		#endregion

		#region Formats
		/// <summary>
		/// <see cref="ToolbarTextModel.FormatsListComboWidth"/>
		/// </summary>
		/// <param name="fontSizeComboWidth"></param>
		/// <returns></returns>
		public ToolbarTextWrapper FormatsListComboWidth(int fontSizeComboWidth)
		{
			this.Model.FormatsListComboWidth = fontSizeComboWidth;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarTextModel.FormatsListComboHeight"/>
		/// </summary>
		/// <param name="fontSizeComboHeight"></param>
		/// <returns></returns>
		public ToolbarTextWrapper FormatsListComboHeight(int fontSizeComboHeight)
		{
			this.Model.FormatsListComboHeight = fontSizeComboHeight;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarTextModel.FormatsList"/>
		/// </summary>
		/// <param name="formatsList"></param>
		/// <returns></returns>
		public ToolbarTextWrapper FormatsList(List<HtmlEditorFontFormats> formatsList)
		{
			this.Model.FormatsList = formatsList;
			return this;
		}
		#endregion
		#endregion
	}
}