using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;


namespace Infragistics.Web.Mvc3.Test.Tests
{
    [TestClass()]
    public class MapTests
    {
        private const string DATA_CHART_ALL_OPTIONS_JSON = "{ gridMode: 'none', windowResponse: 'immediate', width: 'testString', height: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', isSquare: true, horizontalZoomable: true, verticalZoomable: true, windowRectMinWidth: 3.14, windowPositionHorizontal: 3.14, windowPositionVertical: 3.14, windowScaleHorizontal: 3.14, windowScaleVertical: 3.14, mobileMode: true, axes: [ { type: 'numericRadius', radiusExtentScale: 3.14, innerRadiusExtentScale: 3.14, minimumValue: 3.14, maximumValue: 3.14, interval: 3.14, referenceValue: 3.14, isLogarithmic: true, logarithmBase: 1, stroke: 'testString', strokeThickness: 3.14, strip: 'testString', majorStroke: 'testString', majorStrokeThickness: 3.14, minorStroke: 'testString', minorStrokeThickness: 3.14, isInverted: true, crossingAxis: 'testString', name: 'testString', label: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', labelExtent: 3.14, labelLocation: 'outsideTop', labelVisibility: 'collapsed' }, { type: 'numericY', minimumValue: 3.14, maximumValue: 3.14, interval: 3.14, referenceValue: 3.14, isLogarithmic: true, logarithmBase: 1, stroke: 'testString', strokeThickness: 3.14, strip: 'testString', majorStroke: 'testString', majorStrokeThickness: 3.14, minorStroke: 'testString', minorStrokeThickness: 3.14, isInverted: true, crossingAxis: 'testString', name: 'testString', label: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', labelExtent: 3.14, labelLocation: 'outsideTop', labelVisibility: 'collapsed' }, { type: 'numericAngle', startAngleOffset: 3.14, minimumValue: 3.14, maximumValue: 3.14, interval: 3.14, referenceValue: 3.14, isLogarithmic: true, logarithmBase: 1, stroke: 'testString', strokeThickness: 3.14, strip: 'testString', majorStroke: 'testString', majorStrokeThickness: 3.14, minorStroke: 'testString', minorStrokeThickness: 3.14, isInverted: true, crossingAxis: 'testString', name: 'testString', label: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', labelExtent: 3.14, labelLocation: 'outsideTop', labelVisibility: 'collapsed' }, { type: 'categoryX', interval: 3.14, gap: 3.14, overlap: 3.14, stroke: 'testString', strokeThickness: 3.14, strip: 'testString', majorStroke: 'testString', majorStrokeThickness: 3.14, minorStroke: 'testString', minorStrokeThickness: 3.14, isInverted: true, crossingAxis: 'testString', name: 'testString', label: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', labelExtent: 3.14, labelLocation: 'outsideTop', labelVisibility: 'collapsed' }, { type: 'numericX', minimumValue: 3.14, maximumValue: 3.14, interval: 3.14, referenceValue: 3.14, isLogarithmic: true, logarithmBase: 1, stroke: 'testString', strokeThickness: 3.14, strip: 'testString', majorStroke: 'testString', majorStrokeThickness: 3.14, minorStroke: 'testString', minorStrokeThickness: 3.14, isInverted: true, crossingAxis: 'testString', name: 'testString', label: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', labelExtent: 3.14, labelLocation: 'outsideTop', labelVisibility: 'collapsed' }, { type: 'categoryAngle', startAngleOffset: 3.14, interval: 3.14, gap: 3.14, overlap: 3.14, stroke: 'testString', strokeThickness: 3.14, strip: 'testString', majorStroke: 'testString', majorStrokeThickness: 3.14, minorStroke: 'testString', minorStrokeThickness: 3.14, isInverted: true, crossingAxis: 'testString', name: 'testString', label: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', labelExtent: 3.14, labelLocation: 'outsideTop', labelVisibility: 'collapsed' }, { type: 'categoryY', interval: 3.14, gap: 3.14, overlap: 3.14, stroke: 'testString', strokeThickness: 3.14, strip: 'testString', majorStroke: 'testString', majorStrokeThickness: 3.14, minorStroke: 'testString', minorStrokeThickness: 3.14, isInverted: true, crossingAxis: 'testString', name: 'testString', label: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', labelExtent: 3.14, labelLocation: 'outsideTop', labelVisibility: 'collapsed' } ], series: [ { type: 'waterfall', negativeBrush: 'testString', radiusX: 3.14, radiusY: 3.14, valueMemberPath: 'testString', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, xAxis: 'testString', yAxis: 'testString', markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'radialPie', radiusX: 3.14, radiusY: 3.14, valueMemberPath: 'testString', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, angleAxis: 'testString', valueAxis: 'testString', clipSeriesToBounds: true, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'radialLine', valueMemberPath: 'testString', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, angleAxis: 'testString', valueAxis: 'testString', clipSeriesToBounds: true, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'polarSpline', stiffness: 3.14, angleMemberPath: 'testString', radiusMemberPath: 'testString', angleAxis: 'testString', radiusAxis: 'testString', useCartesianInterpolation: true, maximumMarkers: 1, trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, clipSeriesToBounds: true, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'averageDirectionalIndexIndicatorModel', period: 1, ignoreFirst: 1, trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'bubble', radiusMemberPath: 'testString', labelMemberPath: 'testString', fillMemberPath: 'testString', xAxis: 'testString', yAxis: 'testString', xMemberPath: 'testString', yMemberPath: 'testString', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, maximumMarkers: 1, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'polarLine', angleMemberPath: 'testString', radiusMemberPath: 'testString', angleAxis: 'testString', radiusAxis: 'testString', useCartesianInterpolation: true, maximumMarkers: 1, trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, clipSeriesToBounds: true, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'typicalPriceIndicatorModel', ignoreFirst: 1, trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'splineArea', valueMemberPath: 'testString', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, xAxis: 'testString', yAxis: 'testString', markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'polarScatter', angleMemberPath: 'testString', radiusMemberPath: 'testString', angleAxis: 'testString', radiusAxis: 'testString', useCartesianInterpolation: true, maximumMarkers: 1, trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, clipSeriesToBounds: true, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'polarArea', angleMemberPath: 'testString', radiusMemberPath: 'testString', angleAxis: 'testString', radiusAxis: 'testString', useCartesianInterpolation: true, maximumMarkers: 1, trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, clipSeriesToBounds: true, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'point', valueMemberPath: 'testString', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, xAxis: 'testString', yAxis: 'testString', markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'column', radiusX: 3.14, radiusY: 3.14, valueMemberPath: 'testString', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, xAxis: 'testString', yAxis: 'testString', markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'accumulationDistributionIndicatorModel', ignoreFirst: 1, trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'radialColumn', radiusX: 3.14, radiusY: 3.14, valueMemberPath: 'testString', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, angleAxis: 'testString', valueAxis: 'testString', clipSeriesToBounds: true, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'line', valueMemberPath: 'testString', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, xAxis: 'testString', yAxis: 'testString', markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'absoluteVolumeOscillatorIndicatorModel', shortPeriod: 1, longPeriod: 1, ignoreFirst: 1, trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'bar', radiusX: 3.14, radiusY: 3.14, xAxis: 'testString', yAxis: 'testString', valueMemberPath: 'testString', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'area', valueMemberPath: 'testString', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, xAxis: 'testString', yAxis: 'testString', markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'stepLine', valueMemberPath: 'testString', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, xAxis: 'testString', yAxis: 'testString', markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'scatter', xAxis: 'testString', yAxis: 'testString', xMemberPath: 'testString', yMemberPath: 'testString', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, maximumMarkers: 1, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'polarSplineArea', stiffness: 3.14, angleMemberPath: 'testString', radiusMemberPath: 'testString', angleAxis: 'testString', radiusAxis: 'testString', useCartesianInterpolation: true, maximumMarkers: 1, trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, clipSeriesToBounds: true, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'stepArea', valueMemberPath: 'testString', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, xAxis: 'testString', yAxis: 'testString', markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'spline', valueMemberPath: 'testString', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, xAxis: 'testString', yAxis: 'testString', markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'financial', trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'rangeColumn', radiusX: 3.14, radiusY: 3.14, lowMemberPath: 'testString', highMemberPath: 'testString', xAxis: 'testString', yAxis: 'testString', markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'rangeArea', lowMemberPath: 'testString', highMemberPath: 'testString', xAxis: 'testString', yAxis: 'testString', markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } }, { type: 'averageTrueRangeIndicatorModel', period: 1, ignoreFirst: 1, trendLineBrush: 'testString', trendLineThickness: 3.14, trendLinePeriod: 1, trendLineZIndex: 1, negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', transitionDuration: 1, resolution: 3.14, brush: 'testString', outline: 'testString', thickness: 3.14, legend: { element: 'legend1' } } ] }";
        private const string PIE_CHART_ALL_OPTIONS_JSON = "{ width: 'testString', height: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', explodedSlices: 'testString', valueMemberPath: 'testString', labelMemberPath: 'testString', othersCategoryThreshold: 3.14, othersCategoryText: 'testString', explodedRadius: 3.14, radiusFactor: 3.14, allowSliceSelection: true, allowSliceExplosion: true, labelExtent: 3.14, startAngle: 3.14, legend: { element: 'legend1' } }";
        private const string DATA_CHART_TEMPLATE = "<div id=\"{0}\"></div><table id=\"{1}\"></table>\r\n<script type=\"text/javascript\">$(function(){{$('#{0}').igDataChart({2});}});</script>";
        private const string PIE_CHART_TEMPLATE = "<div id=\"{0}\"></div><table id=\"{1}\"></table>\r\n<script type=\"text/javascript\">$(function(){{$('#{0}').igPieChart({2});}});</script>";



        //private object[] SetAllDataChartSeriesOptions(DataChart<string> chartFluent, DataChartModel chartModel)
        //{

        //    SeriesBuilder<string> seriesBuilder = new SeriesBuilder<string>();
        //    Type seriesType = seriesBuilder.GetType();

        //    Type[] types = Assembly.GetExecutingAssembly().GetTypes();


        //    chartFluent.Series(flSeries =>
        //    {
        //        foreach (Type type in
        //             Assembly.GetAssembly(typeof(SeriesModel)).GetTypes()
        //             .Where(myType => myType.IsClass && !myType.IsAbstract && myType.IsSubclassOf(typeof(SeriesModel))))
        //        {

        //            var series = (SeriesModel)Activator.CreateInstance(type);
        //            string axisName = series.GetType().Name.Replace("SeriesModel", "");
        //            MethodInfo seriesMethod = seriesType.GetMethods().Where(m => m.Name == axisName && !m.IsGenericMethod).FirstOrDefault();
        //            if (seriesMethod != null)
        //            {
        //                series.Name = "testString";
        //                SetModelAndFluent(seriesMethod.Invoke(flSeries, new object[] { "testString" }), series);
        //            }

        //            chartModel.Series.Add(series);
        //        }
        //    });

        //    return new object[] { chartFluent, chartModel };
        //}


        [TestMethod()]
        public void GeographicSeries()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            MapModel map = new MapModel();
            object[] models = SetAllSeries(new Map<string>(helper), new MapModel());



            

            MvcHtmlString html = helper.Infragistics().Map("id1", ((Map<string>)models[0]).Model);


            MvcHtmlString html1 = helper.Infragistics().Map("id1", (MapModel)models[1]);


            TestHelper.AssertEqualHtml(html.ToHtmlString(), html1.ToHtmlString()); 
        
        }



        public object[] SetAllSeries(Map<string> chartFluent, MapModel chartModel)
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            MapSeriesBuilder<string> seriesBuilder = new MapSeriesBuilder<string>();
            Type seriesType = seriesBuilder.GetType();

            Type[] types = Assembly.GetExecutingAssembly().GetTypes();

            

            chartFluent.Series(flSeries =>
            {
                foreach (Type type in
                     Assembly.GetAssembly(typeof(SeriesModel)).GetTypes()
                     .Where(myType => myType.IsClass && !myType.IsAbstract && myType.IsSubclassOf(typeof(SeriesModel)) && myType.Name.Contains("Geographic")))
                {

                    var series = (SeriesModel)Activator.CreateInstance(type);
                    string axisName = series.GetType().Name.Replace("SeriesModel", "");
                    MethodInfo seriesMethod = seriesType.GetMethods().Where(m => m.Name == axisName && !m.IsGenericMethod).FirstOrDefault();
                    if (seriesMethod != null)
                    {
                        series.Name = "testString";
                        SetOptions(seriesMethod.Invoke(flSeries, new object[] { "testString" }), series);
                    }

                    chartModel.Series.Add(series);
                }
            });

            return new object[] { chartFluent, chartModel };

        }





        [TestMethod()]
        public void SetAllOptionsModel()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            MapModel map = new MapModel();
            object[] models = SetOptions(new Map<string>(helper), new MapModel());





            MvcHtmlString html = helper.Infragistics().Map("id1", ((Map<string>)models[0]).Model);


            MvcHtmlString html1 = helper.Infragistics().Map("id1", (MapModel)models[1]);
          
            
            TestHelper.AssertEqualHtml(html.ToHtmlString(), html1.ToHtmlString()); 



         //   TestHelper.AssertEqualModels(((Map<string>)models[0]).Model, (MapModel)models[1], false);
         /*   SetOption(map);



            foreach (Type type in
                 Assembly.GetAssembly(typeof(SeriesModel)).GetTypes()
                 .Where(myType => myType.IsClass && !myType.IsAbstract && myType.IsSubclassOf(typeof(SeriesModel)) && myType.Name.Contains("Geographic")))
            {
                var series = (SeriesModel)Activator.CreateInstance(type);

                SetOption(series);
                map.Series.Add(series);

            }

            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            MvcHtmlString html = helper.Infragistics().Map("id1", map);


            string asd;*/
            /*Type[] types = Assembly.GetExecutingAssembly().GetTypes();

            foreach (Type type in
                 Assembly.GetAssembly(typeof(AxisModel)).GetTypes()
                 .Where(myType => myType.IsClass && !myType.IsAbstract && myType.IsSubclassOf(typeof(AxisModel))))
            {
                var axis = (AxisModel)Activator.CreateInstance(type);
                setOptoins(axis);
                axis.LabelLocation = AxisLabelsLocation.OutsideTop;
                axis.LabelVisibility = Visibility.Collapsed;
                chartModel.Axes.Add(axis);

            }

            foreach (Type type in
                Assembly.GetAssembly(typeof(SeriesModel)).GetTypes()
                .Where(myType => myType.IsClass && !myType.IsAbstract && myType.IsSubclassOf(typeof(SeriesModel))))
            {
                var series = (SeriesModel)Activator.CreateInstance(type);

                setOptoins(series);
                series.Legend = new LegendModel { ID = "legend1" };
                chartModel.Series.Add(series);

            } */


        }

        public object[] SetOptions(object fluent, object model)
        {
            PropertyInfo[] props = model.GetType().GetProperties();
            MethodInfo[] fluentMethods = fluent.GetType().GetMethods();

            foreach (PropertyInfo property in props)
            {
                MethodInfo fluentMethod = fluentMethods.Where(m => m.Name == property.Name && !m.IsGenericMethod).FirstOrDefault();
               
                object value = null;
                if (property.PropertyType.Name.Contains("Nullable"))
                {
                    value = GetValue(Nullable.GetUnderlyingType(property.PropertyType));
                }
                else
                {
                    value = GetValue(property.PropertyType);
                }
                if (value != null)
                {
                    property.SetValue(model, value, null);
                    if (fluentMethod != null)
                        fluentMethod.Invoke(fluent, new object[] { value });
                }
            }

            return new object[] { fluent, model };
        }

        private object GetValue(Type type)
        {
            object value = null;
            if (type == typeof(Double))
            {
                value = 3.14;
            }
            if (type == typeof(Int32))
            {
                value = 1;
            }
            if (type == typeof(String))
            {
                value = "testString";
            }
            if (type == typeof(Boolean))
            {
                value = true;
            }
            if (type.IsEnum)
            {
                value = Enum.Parse(type, type.GetEnumNames()[1]);
            }
            return value;
        }

        public static object ChangeType(object value, Type type)
        {
            if (type == typeof(DateTime))
            {
                return null;
            }
            if (type.IsEnum)
            {
                value = Enum.Parse(type, value.ToString(), true);
            }
            else if (value.ToString() == "null")
            {
                value = null;
            }
            else
            {
                try
                {
                    value = Convert.ChangeType(value, type, null);
                }
                catch { }
            }
            return value;
        }

        private void setOptoins(object target)
        {
            Type objType = target.GetType();
            foreach (PropertyInfo property in objType.GetProperties())
            {

                switch (property.PropertyType.Name)
                {
                    case "Double":
                        property.SetValue(target, 3.14, null);
                        break;
                    case "String":
                        property.SetValue(target, "testString", null);
                        break;
                    case "Boolean":
                        property.SetValue(target, true, null);
                        break;
                    case "Int32":
                        property.SetValue(target, 1, null);
                        break;
                    default:
                        break;
                }
            }
        }
        /*
        [TestMethod()]
        public void DataChartNullIdFail()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act & Assert
            ExceptionHelper.ExpectException<ArgumentNullException>(
                () => helper.Infragistics().DataChart(null, new DataChartModel()));
        }

        [TestMethod()]
        public void ChartEmptyIdFail()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act & Assert
            ExceptionHelper.ExpectException<ArgumentException>(
                () => helper.Infragistics().DataChart("", new DataChartModel()));
        }

        [TestMethod()]
        public void PieChartNullIdFail()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act & Assert
            ExceptionHelper.ExpectException<ArgumentNullException>(
                () => helper.Infragistics().PieChart(null, new PieChartModel()));
        }

        [TestMethod()]
        public void PieChartEmptyIdFail()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act & Assert
            ExceptionHelper.ExpectException<ArgumentException>(
                () => helper.Infragistics().PieChart("", new PieChartModel()));
        }

        [TestMethod()]
        public void DataChartModelAllOptions()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            MvcHtmlString html = helper.Infragistics().DataChart("id1", SetAllOptionsModel(new DataChartModel()));

            TestHelper.AssertEqualHtml(string.Format(DATA_CHART_TEMPLATE, "id1", "legend1", DATA_CHART_ALL_OPTIONS_JSON), html.ToHtmlString());
        }

        [TestMethod()]
        public void DataChartFluentSyntax()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            object[] dataChartModels = SetModelAndFluent(new DataChart<string>(helper), new DataChartModel());

            TestHelper.AssertEqualModels(((DataChart<string>)dataChartModels[0]).Model, (DataChartModel)dataChartModels[1], false);
        }

        [TestMethod()]
        public void DataChartAxesFluentSyntax()
        {

            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            object[] dataChartModels = SetAllDataChartAxesOptions(new DataChart<string>(helper), new DataChartModel());

            DataChart<string> chartFluent = (DataChart<string>)dataChartModels[0];
            DataChartModel chartModel = (DataChartModel)dataChartModels[1];

            for (int i = 0; i < chartModel.Axes.Count; i++)
            {
                TestHelper.AssertEqualModels(chartFluent.Model.Axes[i], chartModel.Axes[i], false);
            } */

    }



}

