using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.DataChart
{
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.AbsoluteVolumeOscillatorIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.AccumulationDistributionIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.AreaSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.AverageDirectionalIndexIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.AverageTrueRangeIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.BarSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.BollingerBandsOverlaySeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.BollingerBandWidthIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.BubbleSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.CategoryHighlightLayerSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.CategoryItemHighlightLayerSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.CategoryToolTipLayerSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.ChaikinOscillatorIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.ChaikinVolatilityIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.ColumnSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.CommodityChannelIndexIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.CrosshairLayerSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.CustomIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.DetrendedPriceOscillatorIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.EaseOfMovementIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.FastStochasticOscillatorIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.FinancialSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.FinancialPriceSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.ForceIndexIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.FullStochasticOscillatorIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.HighDensityScatterSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.ItemToolTipLayerSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.LineSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.MarketFacilitationIndexIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.MassIndexIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.MedianPriceIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.MoneyFlowIndexIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.MovingAverageConvergenceDivergenceIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.NegativeVolumeIndexIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.OnBalanceVolumeIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.PercentagePriceOscillatorIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.PercentageVolumeOscillatorIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.PointSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.PolarAreaSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.PolarScatterSeiresTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.PolarSplineSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.PolarSplineAreaSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.PositiveVolumeIndexIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.PriceChannelOverlaySeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.PriceVolumeTrendIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.RadialAreaSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.RadialColumnSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.RadialLineSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.RadialPieSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.RangeAreaSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.RangeColumnSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.RateOfChangeAndMomentumIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.RelativeStrengthIndexIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.ScatterSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.ScatterLineSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.ScatterSplineSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.SlowStochasticOscillatorIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.SplineSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.SplineAreaSeriesSeriesTagHelpers.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.Stacked100AreaSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.Stacked100BarSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.Stacked100ColumnSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.Stacked100LineSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.Stacked100SplineSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.Stacked100SplineAreaSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.StackedAreaSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.StackedBarSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.StackedColumnSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.StackedLineSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.StackedSplineSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.StackedSplineAreaSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.StandardDeviationIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.StepAreaSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.StepLineSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.StochRSIIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.TRIXIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.UltimateOscillatorIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.WaterfallSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.WeightedCloseIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SeriesLegendTagHelper.ElementName,
        ParentTag = Constants.WilliamsPercentRIndicatorSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class SeriesLegendTagHelper : DataChartLegendTagHelper
    {
        public override void Process(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            context.Items.Get<SeriesModel>().Legend = this;
            output.SuppressOutput();
        }
    }
}