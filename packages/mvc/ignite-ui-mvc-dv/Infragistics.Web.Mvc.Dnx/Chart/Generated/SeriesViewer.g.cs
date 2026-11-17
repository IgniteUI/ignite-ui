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
	///wrapper around SeriesViewerModel class
	///</summary>
	public abstract partial class SeriesViewer<T, M, A>
		where T : class
		where M : SeriesViewerModel, new()
		where A : SeriesViewer<T, M, A>
	{
		///<summary>
		///Sets whether the series animations should be allowed when a range change has been detected on an axis.
		///</summary>
		public A AnimateSeriesWhenAxisRangeChanges(bool animateSeriesWhenAxisRangeChanges)
		{
			this.Model.AnimateSeriesWhenAxisRangeChanges = animateSeriesWhenAxisRangeChanges;
			return (A)this;
		}
		///<summary>
		///Sets whether the series viewer should use cached tiles during zooms rather than the default live content.
		///</summary>
		public A UseTiledZooming(bool useTiledZooming)
		{
			this.Model.UseTiledZooming = useTiledZooming;
			return (A)this;
		}
		///<summary>
		///Sets whether the series viewer should prefer selecting higher resolution tiles over lower resolution tiles when performing tile zooming. Setting this to true will lower performance but increase quality.
		///</summary>
		public A PreferHigherResolutionTiles(bool preferHigherResolutionTiles)
		{
			this.Model.PreferHigherResolutionTiles = preferHigherResolutionTiles;
			return (A)this;
		}
		///<summary>
		///Sets the maximum number of zoom tiles that the series viewer should cache while in tiled zooming mode.
		///</summary>
		public A ZoomTileCacheSize(Int32 zoomTileCacheSize)
		{
			this.Model.ZoomTileCacheSize = zoomTileCacheSize;
			return (A)this;
		}
		///<summary>
		///Sets the duration the highlighting/de-highlighting effects.
		///<para>This is a dependency property.</para>
		///</summary>
		public A HighlightingTransitionDuration(Int32 highlightingTransitionDuration)
		{
			this.Model.HighlightingTransitionDuration = highlightingTransitionDuration;
			return (A)this;
		}
		///<summary>
		///Sets the whether the series viewer can allow the page to pan if a control pan is not possible in the requested direction.
		///</summary>
		public A IsPagePanningAllowed(bool isPagePanningAllowed)
		{
			this.Model.IsPagePanningAllowed = isPagePanningAllowed;
			return (A)this;
		}
		///<summary>
		///Determines the method of hit testing used when mousing over elements in the chart.
		///</summary>
		public A ContentHitTestMode(ChartHitTestMode contentHitTestMode)
		{
			this.Model.ContentHitTestMode = contentHitTestMode;
			return (A)this;
		}
		///<summary>
		///Sets whether all surface interactions with the plot area should be disabled.
		///</summary>
		public A IsSurfaceInteractionDisabled(bool isSurfaceInteractionDisabled)
		{
			this.Model.IsSurfaceInteractionDisabled = isSurfaceInteractionDisabled;
			return (A)this;
		}
		///<summary>
		///The response to user panning and zooming: whether to update the view immediately while the user action is happening, or to defer the update to after the user action is complete.  The user action will be an action such as a mouse drag which causes panning and/or zooming to occur.
		///</summary>
		public A WindowResponse(WindowResponse windowResponse)
		{
			this.Model.WindowResponse = windowResponse;
			return (A)this;
		}
		///<summary>
		///Sets the minimum width that the window rect is allowed to reach before being clamped.
		///Decrease this value if you want to allow for further zooming into the viewer.
		///If this value is lowered too much it can cause graphical corruption due to floating point arithmetic inaccuracy.
		///</summary>
		public A WindowRectMinWidth(Double windowRectMinWidth)
		{
			this.Model.WindowRectMinWidth = windowRectMinWidth;
			return (A)this;
		}
		///<summary>
		///Sets the Synchronization channel to use for the SeriesViewer.
		///</summary>
		public A SyncChannel(string syncChannel)
		{
			this.Model.SyncChannel = syncChannel;
			return (A)this;
		}
		///<summary>
		///The visibility of the OverviewPlusDetailPane.
		///</summary>
		public A OverviewPlusDetailPaneVisibility(Visibility overviewPlusDetailPaneVisibility)
		{
			this.Model.OverviewPlusDetailPaneVisibility = overviewPlusDetailPaneVisibility;
			return (A)this;
		}
		///<summary>
		///Sets the current SeriesViewer's crosshair visibility override.
		///</summary>
		public A CrosshairVisibility(Visibility crosshairVisibility)
		{
			this.Model.CrosshairVisibility = crosshairVisibility;
			return (A)this;
		}
		///<summary>
		///Sets whether the drag crosshair is enabled. Please note that it is automatically enabled if the crosshairs are set to visible.
		///</summary>
		public A IsDragCrosshairEnabled(bool isDragCrosshairEnabled)
		{
			this.Model.IsDragCrosshairEnabled = isDragCrosshairEnabled;
			return (A)this;
		}
		///<summary>
		///Sets the brush used as the background for the current SeriesViewer object's plot area.
		///</summary>
		public A PlotAreaBackground(string plotAreaBackground)
		{
			this.Model.PlotAreaBackground = plotAreaBackground;
			return (A)this;
		}
		///<summary>
		///Sets the brush used as the background for the current SeriesViewer object's plot area.
		///</summary>
		public A PlotAreaBackground(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.PlotAreaBackground = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the DefaultInteraction property.
		///</summary>
		///<remarks>
		///The default interaction state defines the SeriesViewer's response to mouse events.
		///</remarks>
		public A DefaultInteraction(InteractionState defaultInteraction)
		{
			this.Model.DefaultInteraction = defaultInteraction;
			return (A)this;
		}
		///<summary>
		///Sets the current SeriesViewer's DragModifier property.
		///</summary>
		public A DragModifier(ModifierKeys dragModifier)
		{
			this.Model.DragModifier = dragModifier;
			return (A)this;
		}
		///<summary>
		///Sets the current SeriesViewer's PanModifier property.
		///</summary>
		public A PanModifier(ModifierKeys panModifier)
		{
			this.Model.PanModifier = panModifier;
			return (A)this;
		}
		///<summary>
		///A number between 0 and 1 determining the position of the horizontal scroll.
		///</summary>
		///<remarks>
		///This property is effectively a shortcut to the X position of the WindowRect property.
		///</remarks>
		public A WindowPositionHorizontal(Double windowPositionHorizontal)
		{
			this.Model.WindowPositionHorizontal = windowPositionHorizontal;
			return (A)this;
		}
		///<summary>
		///A number between 0 and 1 determining the position of the vertical scroll.
		///</summary>
		///<remarks>
		///This property is effectively a shortcut to the Y position of the WindowRect property.
		///</remarks>
		public A WindowPositionVertical(Double windowPositionVertical)
		{
			this.Model.WindowPositionVertical = windowPositionVertical;
			return (A)this;
		}
		///<summary>
		///Text to display above the plot area.
		///</summary>
		public A Title(string title)
		{
			this.Model.Title = title;
			return (A)this;
		}
		///<summary>
		///Sets the TitleHorizontalAlignment property.
		///</summary>
		public A TitleHorizontalAlignment(HorizontalAlignment titleHorizontalAlignment)
		{
			this.Model.TitleHorizontalAlignment = titleHorizontalAlignment;
			return (A)this;
		}
		///<summary>
		///Sets the SubtitleHorizontalAlignment property.
		///</summary>
		public A SubtitleHorizontalAlignment(HorizontalAlignment subtitleHorizontalAlignment)
		{
			this.Model.SubtitleHorizontalAlignment = subtitleHorizontalAlignment;
			return (A)this;
		}
		public A TitleTextStyle(string titleTextStyle)
		{
			this.Model.TitleTextStyle = titleTextStyle;
			return (A)this;
		}
		public A SubtitleTextStyle(string subtitleTextStyle)
		{
			this.Model.SubtitleTextStyle = subtitleTextStyle;
			return (A)this;
		}
		///<summary>
		///Sets the Color used for the Title Text.
		///</summary>
		public A TitleTextColor(string titleTextColor)
		{
			this.Model.TitleTextColor = titleTextColor;
			return (A)this;
		}
		///<summary>
		///Sets the Color used for the Title Text.
		///</summary>
		public A TitleTextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TitleTextColor = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the Color used for the Subtitle Text.
		///</summary>
		public A SubtitleTextColor(string subtitleTextColor)
		{
			this.Model.SubtitleTextColor = subtitleTextColor;
			return (A)this;
		}
		///<summary>
		///Sets the Color used for the Subtitle Text.
		///</summary>
		public A SubtitleTextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.SubtitleTextColor = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Margin applied above the title.
		///</summary>
		public A TitleTopMargin(Double titleTopMargin)
		{
			this.Model.TitleTopMargin = titleTopMargin;
			return (A)this;
		}
		///<summary>
		///Margin applied to the left of the title.
		///</summary>
		public A TitleLeftMargin(Double titleLeftMargin)
		{
			this.Model.TitleLeftMargin = titleLeftMargin;
			return (A)this;
		}
		///<summary>
		///Margin applied to the right of the title.
		///</summary>
		public A TitleRightMargin(Double titleRightMargin)
		{
			this.Model.TitleRightMargin = titleRightMargin;
			return (A)this;
		}
		///<summary>
		///Margin applied below the title.
		///</summary>
		public A TitleBottomMargin(Double titleBottomMargin)
		{
			this.Model.TitleBottomMargin = titleBottomMargin;
			return (A)this;
		}
		///<summary>
		///Margin applied above the subtitle.
		///</summary>
		public A SubtitleTopMargin(Double subtitleTopMargin)
		{
			this.Model.SubtitleTopMargin = subtitleTopMargin;
			return (A)this;
		}
		///<summary>
		///Margin applied to the left of the subtitle.
		///</summary>
		public A SubtitleLeftMargin(Double subtitleLeftMargin)
		{
			this.Model.SubtitleLeftMargin = subtitleLeftMargin;
			return (A)this;
		}
		///<summary>
		///Margin applied to the right of the subtitle.
		///</summary>
		public A SubtitleRightMargin(Double subtitleRightMargin)
		{
			this.Model.SubtitleRightMargin = subtitleRightMargin;
			return (A)this;
		}
		///<summary>
		///Margin applied below the subtitle.
		///</summary>
		public A SubtitleBottomMargin(Double subtitleBottomMargin)
		{
			this.Model.SubtitleBottomMargin = subtitleBottomMargin;
			return (A)this;
		}
		///<summary>
		///Sets the Subtitle property.
		///</summary>
		///<remarks>
		///The Title property defines the Subtitle of the chart
		///</remarks>
		public A Subtitle(string subtitle)
		{
			this.Model.Subtitle = subtitle;
			return (A)this;
		}
		public A SurfaceUsage(ViewerSurfaceUsage surfaceUsage)
		{
			this.Model.SurfaceUsage = surfaceUsage;
			return (A)this;
		}
		///<summary>
		///Sets the top margin to use around the chart content.
		///</summary>
		public A TopMargin(Double topMargin)
		{
			this.Model.TopMargin = topMargin;
			return (A)this;
		}
		///<summary>
		///Sets the left margin to use around the chart content.
		///</summary>
		public A LeftMargin(Double leftMargin)
		{
			this.Model.LeftMargin = leftMargin;
			return (A)this;
		}
		///<summary>
		///Sets the right margin to use around the chart content.
		///</summary>
		public A RightMargin(Double rightMargin)
		{
			this.Model.RightMargin = rightMargin;
			return (A)this;
		}
		///<summary>
		///Sets the bottom margin to use around the chart content.
		///</summary>
		public A BottomMargin(Double bottomMargin)
		{
			this.Model.BottomMargin = bottomMargin;
			return (A)this;
		}
		///<summary>
		///Sets the automatic width to add when automatically adding margins to the chart.
		///</summary>
		public A AutoMarginWidth(Double autoMarginWidth)
		{
			this.Model.AutoMarginWidth = autoMarginWidth;
			return (A)this;
		}
		///<summary>
		///Sets the automatic height to add when automatically adding margins to the chart.
		///</summary>
		public A AutoMarginHeight(Double autoMarginHeight)
		{
			this.Model.AutoMarginHeight = autoMarginHeight;
			return (A)this;
		}
		///<summary>
		///Sets the IsAntiAliasingEnabledDuringInteraction property.
		///</summary>
		public A IsAntiAliasingEnabledDuringInteraction(bool isAntiAliasingEnabledDuringInteraction)
		{
			this.Model.IsAntiAliasingEnabledDuringInteraction = isAntiAliasingEnabledDuringInteraction;
			return (A)this;
		}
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
		///Method of pixel scaling to use during end user interaction with the chart.
		///</summary>
		public A InteractionPixelScalingRatio(Double interactionPixelScalingRatio)
		{
			this.Model.InteractionPixelScalingRatio = interactionPixelScalingRatio;
			return (A)this;
		}
		public A OverviewPlusDetailPaneBackgroundImageUri(string overviewPlusDetailPaneBackgroundImageUri)
		{
			this.Model.OverviewPlusDetailPaneBackgroundImageUri = overviewPlusDetailPaneBackgroundImageUri;
			return (A)this;
		}
	}
}
