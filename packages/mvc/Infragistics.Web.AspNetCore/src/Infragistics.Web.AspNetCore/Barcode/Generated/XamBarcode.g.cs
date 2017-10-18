using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
#if DNX
using Microsoft.AspNetCore.Mvc;
#else
using System.Web.Mvc;
#endif
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	///<summary>
	///wrapper around XamBarcodeModel class
	///</summary>
	public abstract partial class XamBarcode<T, M, A>
		where T : class
		where M : XamBarcodeModel, new()
		where A : XamBarcode<T, M, A>
	{
		///<summary>
		///Sets the scaling value used to affect the pixel density of the control.
		///</summary>
		///<remarks>
		///A higher scaling ratio will produce crisper visuals at the expense of memory.  Lower values will cause the control
		///to appear blurry.
		///</remarks>
		public A PixelScalingRatio(Double pixelScalingRatio)
		{
			this.Model.PixelScalingRatio = pixelScalingRatio;
			return (A)this;
		}
		///<summary>
		///Sets the brush to use to fill the backing of the barcode.
		///</summary>
		public A BackingBrush(string backingBrush)
		{
			this.Model.BackingBrush = backingBrush;
			return (A)this;
		}
		///<summary>
		///Sets the brush to use to fill the backing of the barcode.
		///</summary>
		public A BackingBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.BackingBrush = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the brush to use for the outline of the backing.
		///</summary>
		public A BackingOutline(string backingOutline)
		{
			this.Model.BackingOutline = backingOutline;
			return (A)this;
		}
		///<summary>
		///Sets the brush to use for the outline of the backing.
		///</summary>
		public A BackingOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.BackingOutline = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the stroke thickness of the backing outline.
		///</summary>
		public A BackingStrokeThickness(Double backingStrokeThickness)
		{
			this.Model.BackingStrokeThickness = backingStrokeThickness;
			return (A)this;
		}
		///<summary>
		///Sets the brush to use to fill the background of the bars.
		///</summary>
		public A BarBrush(string barBrush)
		{
			this.Model.BarBrush = barBrush;
			return (A)this;
		}
		///<summary>
		///Sets the brush to use to fill the background of the bars.
		///</summary>
		public A BarBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.BarBrush = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the brush to use for the label font.
		///</summary>
		public A FontBrush(string fontBrush)
		{
			this.Model.FontBrush = fontBrush;
			return (A)this;
		}
		///<summary>
		///Sets the brush to use for the label font.
		///</summary>
		public A FontBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.FontBrush = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the font of the text displayed by the control.
		///</summary>
		public A Font(string font)
		{
			this.Model.Font = font;
			return (A)this;
		}
		///<summary>
		///Sets the data value.
		///</summary>
		///<value>The data value.</value>
		public A Data(string data)
		{
			this.Model.Data = data;
			return (A)this;
		}
		///<summary>
		///Sets the message text displayed when some error occurs.
		///</summary>
		///<value>The error message text.</value>
		public A ErrorMessageText(string errorMessageText)
		{
			this.Model.ErrorMessageText = errorMessageText;
			return (A)this;
		}
		///<summary>
		///Sets the stretch.
		///</summary>
		///<value>The stretch.</value>
		public A Stretch(Stretch stretch)
		{
			this.Model.Stretch = stretch;
			return (A)this;
		}
	}
}
