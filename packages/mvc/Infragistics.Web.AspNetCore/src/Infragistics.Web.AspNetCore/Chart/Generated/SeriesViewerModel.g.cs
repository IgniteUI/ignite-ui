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
	///class describing series viewer object.
	///</summary>
	public abstract partial class SeriesViewerModel
	{
#region Public Properties
		///<summary>
		///Gets or sets whether the series animations should be allowed when a range change has been detected on an axis.
		///</summary>
		public bool? AnimateSeriesWhenAxisRangeChanges
		{
			get
			{
				return GetBool("animateSeriesWhenAxisRangeChanges");
			}
			set
			{
				SetBool("animateSeriesWhenAxisRangeChanges", value);
			}
		}

		///<summary>
		///Gets or sets whether the series viewer should use cached tiles during zooms rather than the default live content.
		///</summary>
		public bool? UseTiledZooming
		{
			get
			{
				return GetBool("useTiledZooming");
			}
			set
			{
				SetBool("useTiledZooming", value);
			}
		}

		///<summary>
		///Gets or sets whether the series viewer should prefer selecting higher resolution tiles over lower resolution tiles when performing tile zooming. Setting this to true will lower performance but increase quality.
		///</summary>
		public bool? PreferHigherResolutionTiles
		{
			get
			{
				return GetBool("preferHigherResolutionTiles");
			}
			set
			{
				SetBool("preferHigherResolutionTiles", value);
			}
		}

		///<summary>
		///Gets or sets the maximum number of zoom tiles that the series viewer should cache while in tiled zooming mode.
		///</summary>
		public Int32? ZoomTileCacheSize
		{
			get
			{
				return GetInt("zoomTileCacheSize");
			}
			set
			{
				SetInt("zoomTileCacheSize", value);
			}
		}

		///<summary>
		///Gets or sets the duration the highlighting/de-highlighting effects.
		///<para>This is a dependency property.</para>
		///</summary>
		public Int32? HighlightingTransitionDuration
		{
			get
			{
				return GetInt("highlightingTransitionDuration");
			}
			set
			{
				SetInt("highlightingTransitionDuration", value);
			}
		}

		///<summary>
		///Gets or sets the whether the series viewer can allow the page to pan if a control pan is not possible in the requested direction.
		///</summary>
		public bool? IsPagePanningAllowed
		{
			get
			{
				return GetBool("isPagePanningAllowed");
			}
			set
			{
				SetBool("isPagePanningAllowed", value);
			}
		}

		///<summary>
		///Determines the method of hit testing used when mousing over elements in the chart.
		///</summary>
		public ChartHitTestMode? ContentHitTestMode
		{
			get
			{
				return GetStringEnum<ChartHitTestMode>("contentHitTestMode");
			}
			set
			{
				this.SetCamelizedStringEnum("contentHitTestMode", value);
			}
		}

		///<summary>
		///Gets or sets whether all surface interactions with the plot area should be disabled.
		///</summary>
		public bool? IsSurfaceInteractionDisabled
		{
			get
			{
				return GetBool("isSurfaceInteractionDisabled");
			}
			set
			{
				SetBool("isSurfaceInteractionDisabled", value);
			}
		}

		///<summary>
		///The response to user panning and zooming: whether to update the view immediately while the user action is happening, or to defer the update to after the user action is complete.  The user action will be an action such as a mouse drag which causes panning and/or zooming to occur.
		///</summary>
		public WindowResponse? WindowResponse
		{
			get
			{
				return GetStringEnum<WindowResponse>("windowResponse");
			}
			set
			{
				this.SetCamelizedStringEnum("windowResponse", value);
			}
		}

		///<summary>
		///Sets or gets the minimum width that the window rect is allowed to reach before being clamped.
		///Decrease this value if you want to allow for further zooming into the viewer.
		///If this value is lowered too much it can cause graphical corruption due to floating point arithmetic inaccuracy.
		///</summary>
		public Double? WindowRectMinWidth
		{
			get
			{
				return GetDouble("windowRectMinWidth");
			}
			set
			{
				SetDouble("windowRectMinWidth", value);
			}
		}

		///<summary>
		///Sets or gets the Synchronization channel to use for the SeriesViewer.
		///</summary>
		public string SyncChannel
		{
			get
			{
				return GetString("syncChannel");
			}
			set
			{
				SetString("syncChannel", value);
			}
		}

		///<summary>
		///The visibility of the OverviewPlusDetailPane.
		///</summary>
		public Visibility? OverviewPlusDetailPaneVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("overviewPlusDetailPaneVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("overviewPlusDetailPaneVisibility", value);
			}
		}

		///<summary>
		///Gets or sets the current SeriesViewer's crosshair visibility override.
		///</summary>
		public Visibility? CrosshairVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("crosshairVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("crosshairVisibility", value);
			}
		}

		///<summary>
		///Gets or sets whether the drag crosshair is enabled. Please note that it is automatically enabled if the crosshairs are set to visible.
		///</summary>
		public bool? IsDragCrosshairEnabled
		{
			get
			{
				return GetBool("isDragCrosshairEnabled");
			}
			set
			{
				SetBool("isDragCrosshairEnabled", value);
			}
		}

		///<summary>
		///Gets or sets the brush used as the background for the current SeriesViewer object's plot area.
		///</summary>
		public string PlotAreaBackground
		{
			get
			{
				return GetJSLiteral("plotAreaBackground");
			}
			set
			{
				SetBrush("plotAreaBackground", value);
			}
		}

		///<summary>
		///Gets or sets the DefaultInteraction property.
		///</summary>
		///<remarks>
		///The default interaction state defines the SeriesViewer's response to mouse events.
		///</remarks>
		public InteractionState? DefaultInteraction
		{
			get
			{
				return GetStringEnum<InteractionState>("defaultInteraction");
			}
			set
			{
				this.SetCamelizedStringEnum("defaultInteraction", value);
			}
		}

		///<summary>
		///Gets or sets the current SeriesViewer's DragModifier property.
		///</summary>
		public ModifierKeys? DragModifier
		{
			get
			{
				return GetStringEnum<ModifierKeys>("dragModifier");
			}
			set
			{
				this.SetCamelizedStringEnum("dragModifier", value);
			}
		}

		///<summary>
		///Gets or sets the current SeriesViewer's PanModifier property.
		///</summary>
		public ModifierKeys? PanModifier
		{
			get
			{
				return GetStringEnum<ModifierKeys>("panModifier");
			}
			set
			{
				this.SetCamelizedStringEnum("panModifier", value);
			}
		}

		///<summary>
		///A number between 0 and 1 determining the position of the horizontal scroll.
		///</summary>
		///<remarks>
		///This property is effectively a shortcut to the X position of the WindowRect property.
		///</remarks>
		public Double? WindowPositionHorizontal
		{
			get
			{
				return GetDouble("windowPositionHorizontal");
			}
			set
			{
				SetDouble("windowPositionHorizontal", value);
			}
		}

		///<summary>
		///A number between 0 and 1 determining the position of the vertical scroll.
		///</summary>
		///<remarks>
		///This property is effectively a shortcut to the Y position of the WindowRect property.
		///</remarks>
		public Double? WindowPositionVertical
		{
			get
			{
				return GetDouble("windowPositionVertical");
			}
			set
			{
				SetDouble("windowPositionVertical", value);
			}
		}

		///<summary>
		///Text to display above the plot area.
		///</summary>
		public string Title
		{
			get
			{
				return GetString("title");
			}
			set
			{
				SetString("title", value);
			}
		}

		///<summary>
		///Gets or sets the TitleHorizontalAlignment property.
		///</summary>
		public HorizontalAlignment? TitleHorizontalAlignment
		{
			get
			{
				return GetStringEnum<HorizontalAlignment>("titleHorizontalAlignment");
			}
			set
			{
				this.SetCamelizedStringEnum("titleHorizontalAlignment", value);
			}
		}

		///<summary>
		///Gets or sets the SubtitleHorizontalAlignment property.
		///</summary>
		public HorizontalAlignment? SubtitleHorizontalAlignment
		{
			get
			{
				return GetStringEnum<HorizontalAlignment>("subtitleHorizontalAlignment");
			}
			set
			{
				this.SetCamelizedStringEnum("subtitleHorizontalAlignment", value);
			}
		}

		public string TitleTextStyle
		{
			get
			{
				return GetString("titleTextStyle");
			}
			set
			{
				SetString("titleTextStyle", value);
			}
		}

		public string SubtitleTextStyle
		{
			get
			{
				return GetString("subtitleTextStyle");
			}
			set
			{
				SetString("subtitleTextStyle", value);
			}
		}

		///<summary>
		///Gets or sets the Color used for the Title Text.
		///</summary>
		public string TitleTextColor
		{
			get
			{
				return GetJSLiteral("titleTextColor");
			}
			set
			{
				SetBrush("titleTextColor", value);
			}
		}

		///<summary>
		///Gets or sets the Color used for the Subtitle Text.
		///</summary>
		public string SubtitleTextColor
		{
			get
			{
				return GetJSLiteral("subtitleTextColor");
			}
			set
			{
				SetBrush("subtitleTextColor", value);
			}
		}

		///<summary>
		///Margin applied above the title.
		///</summary>
		public Double? TitleTopMargin
		{
			get
			{
				return GetDouble("titleTopMargin");
			}
			set
			{
				SetDouble("titleTopMargin", value);
			}
		}

		///<summary>
		///Margin applied to the left of the title.
		///</summary>
		public Double? TitleLeftMargin
		{
			get
			{
				return GetDouble("titleLeftMargin");
			}
			set
			{
				SetDouble("titleLeftMargin", value);
			}
		}

		///<summary>
		///Margin applied to the right of the title.
		///</summary>
		public Double? TitleRightMargin
		{
			get
			{
				return GetDouble("titleRightMargin");
			}
			set
			{
				SetDouble("titleRightMargin", value);
			}
		}

		///<summary>
		///Margin applied below the title.
		///</summary>
		public Double? TitleBottomMargin
		{
			get
			{
				return GetDouble("titleBottomMargin");
			}
			set
			{
				SetDouble("titleBottomMargin", value);
			}
		}

		///<summary>
		///Margin applied above the subtitle.
		///</summary>
		public Double? SubtitleTopMargin
		{
			get
			{
				return GetDouble("subtitleTopMargin");
			}
			set
			{
				SetDouble("subtitleTopMargin", value);
			}
		}

		///<summary>
		///Margin applied to the left of the subtitle.
		///</summary>
		public Double? SubtitleLeftMargin
		{
			get
			{
				return GetDouble("subtitleLeftMargin");
			}
			set
			{
				SetDouble("subtitleLeftMargin", value);
			}
		}

		///<summary>
		///Margin applied to the right of the subtitle.
		///</summary>
		public Double? SubtitleRightMargin
		{
			get
			{
				return GetDouble("subtitleRightMargin");
			}
			set
			{
				SetDouble("subtitleRightMargin", value);
			}
		}

		///<summary>
		///Margin applied below the subtitle.
		///</summary>
		public Double? SubtitleBottomMargin
		{
			get
			{
				return GetDouble("subtitleBottomMargin");
			}
			set
			{
				SetDouble("subtitleBottomMargin", value);
			}
		}

		///<summary>
		///Gets or sets the Subtitle property.
		///</summary>
		///<remarks>
		///The Title property defines the Subtitle of the chart
		///</remarks>
		public string Subtitle
		{
			get
			{
				return GetString("subtitle");
			}
			set
			{
				SetString("subtitle", value);
			}
		}

		public ViewerSurfaceUsage? SurfaceUsage
		{
			get
			{
				return GetStringEnum<ViewerSurfaceUsage>("surfaceUsage");
			}
			set
			{
				this.SetCamelizedStringEnum("surfaceUsage", value);
			}
		}

		///<summary>
		///Sets or gets the top margin to use around the chart content.
		///</summary>
		public Double? TopMargin
		{
			get
			{
				return GetDouble("topMargin");
			}
			set
			{
				SetDouble("topMargin", value);
			}
		}

		///<summary>
		///Sets or gets the left margin to use around the chart content.
		///</summary>
		public Double? LeftMargin
		{
			get
			{
				return GetDouble("leftMargin");
			}
			set
			{
				SetDouble("leftMargin", value);
			}
		}

		///<summary>
		///Sets or gets the right margin to use around the chart content.
		///</summary>
		public Double? RightMargin
		{
			get
			{
				return GetDouble("rightMargin");
			}
			set
			{
				SetDouble("rightMargin", value);
			}
		}

		///<summary>
		///Sets or gets the bottom margin to use around the chart content.
		///</summary>
		public Double? BottomMargin
		{
			get
			{
				return GetDouble("bottomMargin");
			}
			set
			{
				SetDouble("bottomMargin", value);
			}
		}

		///<summary>
		///Sets or gets the automatic width to add when automatically adding margins to the chart.
		///</summary>
		public Double? AutoMarginWidth
		{
			get
			{
				return GetDouble("autoMarginWidth");
			}
			set
			{
				SetDouble("autoMarginWidth", value);
			}
		}

		///<summary>
		///Sets or gets the automatic height to add when automatically adding margins to the chart.
		///</summary>
		public Double? AutoMarginHeight
		{
			get
			{
				return GetDouble("autoMarginHeight");
			}
			set
			{
				SetDouble("autoMarginHeight", value);
			}
		}

		///<summary>
		///Gets or sets the IsAntiAliasingEnabledDuringInteraction property.
		///</summary>
		public bool? IsAntiAliasingEnabledDuringInteraction
		{
			get
			{
				return GetBool("isAntiAliasingEnabledDuringInteraction");
			}
			set
			{
				SetBool("isAntiAliasingEnabledDuringInteraction", value);
			}
		}

		///<summary>
		///Gets or sets the scaling value used to affect the pixel density of the control.
		///</summary>
		///<remarks>
		///A higher scaling ratio will produce crisper visuals at the expense of memory.  Lower values will cause the control
		///to appear blurry.
		///</remarks>
		public Double? PixelScalingRatio
		{
			get
			{
				return GetDouble("pixelScalingRatio");
			}
			set
			{
				SetDouble("pixelScalingRatio", value);
			}
		}

		///<summary>
		///Method of pixel scaling to use during end user interaction with the chart.
		///</summary>
		public Double? InteractionPixelScalingRatio
		{
			get
			{
				return GetDouble("interactionPixelScalingRatio");
			}
			set
			{
				SetDouble("interactionPixelScalingRatio", value);
			}
		}

		public string OverviewPlusDetailPaneBackgroundImageUri
		{
			get
			{
				return GetString("overviewPlusDetailPaneBackgroundImageUri");
			}
			set
			{
				SetString("overviewPlusDetailPaneBackgroundImageUri", value);
			}
		}

#endregion
	}
}
