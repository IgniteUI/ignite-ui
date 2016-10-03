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
    public class ChartTests
    {
        private const string DATA_CHART_ALL_OPTIONS_JSON = "{ gridMode: 'none', windowResponse: 'immediate', width: 'testString', height: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', syncChannel: 'testString', plotAreaBackground: 'testString', axes: [ { type: 'categoryAngle', stroke: 'testString', strip: 'testString', majorStroke: 'testString', minorStroke: 'testString', crossingAxis: 'testString', name: 'testString', label: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', labelTextColor: 'testString', labelTextStyle: 'testString', formatLabel: testString, labelLocation: 'outsideTop', labelVisibility: 'collapsed' }, { type: 'numericY', stroke: 'testString', strip: 'testString', majorStroke: 'testString', minorStroke: 'testString', crossingAxis: 'testString', name: 'testString', label: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', labelTextColor: 'testString', labelTextStyle: 'testString', formatLabel: testString, labelLocation: 'outsideTop', labelVisibility: 'collapsed' }, { type: 'categoryY', stroke: 'testString', strip: 'testString', majorStroke: 'testString', minorStroke: 'testString', crossingAxis: 'testString', name: 'testString', label: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', labelTextColor: 'testString', labelTextStyle: 'testString', formatLabel: testString, labelLocation: 'outsideTop', labelVisibility: 'collapsed' }, { type: 'numericRadius', stroke: 'testString', strip: 'testString', majorStroke: 'testString', minorStroke: 'testString', crossingAxis: 'testString', name: 'testString', label: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', labelTextColor: 'testString', labelTextStyle: 'testString', formatLabel: testString, labelLocation: 'outsideTop', labelVisibility: 'collapsed' }, { type: 'unknown', dateTimeMemberPath: 'testString', stroke: 'testString', strip: 'testString', majorStroke: 'testString', minorStroke: 'testString', crossingAxis: 'testString', name: 'testString', label: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', labelTextColor: 'testString', labelTextStyle: 'testString', formatLabel: testString, labelLocation: 'outsideTop', labelVisibility: 'collapsed' }, { type: 'numericAngle', stroke: 'testString', strip: 'testString', majorStroke: 'testString', minorStroke: 'testString', crossingAxis: 'testString', name: 'testString', label: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', labelTextColor: 'testString', labelTextStyle: 'testString', formatLabel: testString, labelLocation: 'outsideTop', labelVisibility: 'collapsed' }, { type: 'numericX', stroke: 'testString', strip: 'testString', majorStroke: 'testString', minorStroke: 'testString', crossingAxis: 'testString', name: 'testString', label: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', labelTextColor: 'testString', labelTextStyle: 'testString', formatLabel: testString, labelLocation: 'outsideTop', labelVisibility: 'collapsed' }, { type: 'categoryX', stroke: 'testString', strip: 'testString', majorStroke: 'testString', minorStroke: 'testString', crossingAxis: 'testString', name: 'testString', label: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', labelTextColor: 'testString', labelTextStyle: 'testString', formatLabel: testString, labelLocation: 'outsideTop', labelVisibility: 'collapsed' } ], series: [ { type: 'scatter', xAxis: 'testString', yAxis: 'testString', xMemberPath: 'testString', yMemberPath: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'geographicPolyline', shapeMemberPath: 'testString', shapeDataSource: 'testString', databaseSource: 'testString', shapeStyleSelector: testString, name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'standardDeviationIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'rateOfChangeAndMomentumIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'movingAverageConvergenceDivergenceIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'rangeArea', xAxis: 'testString', yAxis: 'testString', lowMemberPath: 'testString', highMemberPath: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'slowStochasticOscillatorIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'fullStochasticOscillatorIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'bollingerBandsOverlay', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'averageDirectionalIndexIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'geographicShape', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', shapeMemberPath: 'testString', shapeDataSource: 'testString', databaseSource: 'testString', shapeStyleSelector: testString, name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'fastStochasticOscillatorIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'bubble', radiusMemberPath: 'testString', labelMemberPath: 'testString', fillMemberPath: 'testString', xAxis: 'testString', yAxis: 'testString', xMemberPath: 'testString', yMemberPath: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'waterfall', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', valueMemberPath: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'scatterLine', xAxis: 'testString', yAxis: 'testString', xMemberPath: 'testString', yMemberPath: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'rangeColumn', xAxis: 'testString', yAxis: 'testString', lowMemberPath: 'testString', highMemberPath: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'radialPie', valueMemberPath: 'testString', trendLineBrush: 'testString', angleAxis: 'testString', valueAxis: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'moneyFlowIndexIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'scatterArea', colorMemberPath: 'testString', xMemberPath: 'testString', yMemberPath: 'testString', xAxis: 'testString', yAxis: 'testString', triangleVertexMemberPath1: 'testString', triangleVertexMemberPath2: 'testString', triangleVertexMemberPath3: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'medianPriceIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'easeOfMovementIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'customIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'chaikinOscillatorIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'highDensityScatter', xAxis: 'testString', yAxis: 'testString', xMemberPath: 'testString', yMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'percentageVolumeOscillatorIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'geographicHighDensityScatter', latitudeMemberPath: 'testString', longitudeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'polyline', shapeMemberPath: 'testString', xAxis: 'testString', yAxis: 'testString', fillMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'financial', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'weightedCloseIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'bollingerBandWidthIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'averageTrueRangeIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'polarLine', angleMemberPath: 'testString', radiusMemberPath: 'testString', angleAxis: 'testString', radiusAxis: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'geographicSymbol', latitudeMemberPath: 'testString', longitudeMemberPath: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'ultimateOscillatorIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'radialLine', valueMemberPath: 'testString', trendLineBrush: 'testString', angleAxis: 'testString', valueAxis: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'marketFacilitationIndexIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'accumulationDistributionIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'stepLine', xAxis: 'testString', yAxis: 'testString', valueMemberPath: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'polarArea', angleMemberPath: 'testString', radiusMemberPath: 'testString', angleAxis: 'testString', radiusAxis: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'column', xAxis: 'testString', yAxis: 'testString', valueMemberPath: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'relativeStrengthIndexIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'chaikinVolatilityIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'absoluteVolumeOscillatorIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'geographicContourLine', valueMemberPath: 'testString', triangulationDataSource: 'testString', trianglesSource: 'testString', itemsSource: 'testString', longitudeMemberPath: 'testString', latitudeMemberPath: 'testString', triangleVertexMemberPath1: 'testString', triangleVertexMemberPath2: 'testString', triangleVertexMemberPath3: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'percentagePriceOscillatorIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'stepArea', xAxis: 'testString', yAxis: 'testString', valueMemberPath: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'geographicScatterArea', colorMemberPath: 'testString', triangulationDataSource: 'testString', trianglesSource: 'testString', itemsSource: 'testString', longitudeMemberPath: 'testString', latitudeMemberPath: 'testString', triangleVertexMemberPath1: 'testString', triangleVertexMemberPath2: 'testString', triangleVertexMemberPath3: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'priceVolumeTrendIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'negativeVolumeIndexIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'massIndexIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'splineArea', xAxis: 'testString', yAxis: 'testString', valueMemberPath: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'polarScatter', angleMemberPath: 'testString', radiusMemberPath: 'testString', angleAxis: 'testString', radiusAxis: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'point', xAxis: 'testString', yAxis: 'testString', valueMemberPath: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'priceChannelOverlay', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'positiveVolumeIndexIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'commodityChannelIndexIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'geographicProportionalSymbol', latitudeMemberPath: 'testString', longitudeMemberPath: 'testString', markerBrush: 'testString', markerOutline: 'testString', radiusMemberPath: 'testString', labelMemberPath: 'testString', fillMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'typicalPriceIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'spline', xAxis: 'testString', yAxis: 'testString', valueMemberPath: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'radialColumn', valueMemberPath: 'testString', trendLineBrush: 'testString', angleAxis: 'testString', valueAxis: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'line', xAxis: 'testString', yAxis: 'testString', valueMemberPath: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'trixIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'detrendedPriceOscillatorIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'williamsPercentRIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'area', xAxis: 'testString', yAxis: 'testString', valueMemberPath: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'shape', markerBrush: 'testString', markerOutline: 'testString', shapeMemberPath: 'testString', xAxis: 'testString', yAxis: 'testString', fillMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'bar', xAxis: 'testString', yAxis: 'testString', valueMemberPath: 'testString', trendLineBrush: 'testString', markerTemplate: testString, markerBrush: 'testString', markerOutline: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'stochRSIIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'onBalanceVolumeIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } }, { type: 'forceIndexIndicator', trendLineBrush: 'testString', negativeBrush: 'testString', xAxis: 'testString', yAxis: 'testString', openMemberPath: 'testString', highMemberPath: 'testString', lowMemberPath: 'testString', closeMemberPath: 'testString', volumeMemberPath: 'testString', name: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', tooltipTemplate: 'testString', title: 'testString', brush: 'testString', outline: 'testString', legend: { element: 'legend1' } } ] }";
        private const string PIE_CHART_ALL_OPTIONS_JSON = "{ width: 'testString', height: 'testString', dataSourceUrl: 'testString', dataSourceType: 'testString', responseDataKey: 'testString', responseDataType: 'testString', explodedSlices: 'testString', tooltipTemplate: 'testString', valueMemberPath: 'testString', labelMemberPath: 'testString', othersCategoryText: 'testString', textStyle: 'testString', legend: { element: 'legend1' } }";
        private const string DATA_CHART_TEMPLATE = "<div id=\"{0}\"></div><div id=\"{1}\"></div>\r\n<script type=\"text/javascript\">$(function () {{$('#{0}').igDataChart({2});}});</script>";
        private const string PIE_CHART_TEMPLATE = "<div id=\"{0}\"></div><table id=\"{1}\"></table>\r\n<script type=\"text/javascript\">$(function () {{$('#{0}').igPieChart({2});}});</script>";


        private object[] SetAllDataChartAxesOptions(DataChart<string> chartFluent, DataChartModel chartModel)
        {
            AxesBuilder<string> axesBuilder = new AxesBuilder<string>();
            SeriesBuilder<string> seriesBuilder = new SeriesBuilder<string>();
            Type axisType = axesBuilder.GetType();
            Type seriesType = seriesBuilder.GetType();

            Type[] types = Assembly.GetExecutingAssembly().GetTypes();

            chartFluent.Axes(flAxes =>
            {
                foreach (Type type in
                     Assembly.GetAssembly(typeof(AxisModel)).GetTypes()
                     .Where(myType => myType.IsClass && !myType.IsAbstract && myType.IsSubclassOf(typeof(AxisModel))))
                {

                    var axis = (AxisModel)Activator.CreateInstance(type);
                    string axisName = axis.GetType().Name.Replace("AxisModel", "");
                    MethodInfo axisMethod = axisType.GetMethods().Where(m => m.Name == axisName && !m.IsGenericMethod).FirstOrDefault();
                    if (axisMethod != null)
                    {
                        axis.Name = "testString";
                        SetModelAndFluent(axisMethod.Invoke(flAxes, new object[] { "testString" }), axis);
                    }

                    chartModel.Axes.Add(axis);
                }
            });

            return new object[] { chartFluent, chartModel };
        }


        private object[] SetAllDataChartSeriesOptions(DataChart<string> chartFluent, DataChartModel chartModel)
        {

            SeriesBuilder<string> seriesBuilder = new SeriesBuilder<string>();
            Type seriesType = seriesBuilder.GetType();

            Type[] types = Assembly.GetExecutingAssembly().GetTypes();


            chartFluent.Series(flSeries =>
            {
                foreach (Type type in
                     Assembly.GetAssembly(typeof(SeriesModel)).GetTypes()
                     .Where(myType => myType.IsClass && !myType.IsAbstract && myType.IsSubclassOf(typeof(SeriesModel))))
                {

                    var series = (SeriesModel)Activator.CreateInstance(type);
                    string axisName = series.GetType().Name.Replace("SeriesModel", "");
                    MethodInfo seriesMethod = seriesType.GetMethods().Where(m => m.Name == axisName && !m.IsGenericMethod).FirstOrDefault();
                    if (seriesMethod != null)
                    {
                        series.Name = "testString";
                        SetModelAndFluent(seriesMethod.Invoke(flSeries, new object[] { "testString" }), series);
                        chartModel.Series.Add(series);
                    }

                    //  ### 2012-10-30 (Lazar): Moved the next statement in the IF block above because
                    //  the map series mess that test. This makes this test largely irrelevant.
                    //chartModel.Series.Add(series);
                }
            });

            return new object[] { chartFluent, chartModel };
        }

        private object[] SetModelAndFluent(object fluent, object model)
        {

            Type fluentType = fluent.GetType();
            Type modelType = model.GetType();

            PropertyInfo[] modelProps = modelType.GetProperties();
            MethodInfo[] fluentMethods = fluentType.GetMethods();

            foreach (PropertyInfo prop in modelProps)
            {
                MethodInfo fluentMethod = fluentMethods.Where(m => m.Name == prop.Name && !m.IsGenericMethod).FirstOrDefault();
                object value = null;
                switch (prop.PropertyType.Name)
                {
                    case "Double":
                        value = 3.14;
                        break;
                    case "String":
                        value = "testString";
                        break;
                    case "Boolean":
                        value = true;
                        break;
                    case "Int32":
                        value = 1;
                        break;
                    default:
                        break;
                }
                if (value != null)
                {
                    prop.SetValue(model, value, null);
                    if (fluentMethod != null)
                        fluentMethod.Invoke(fluent, new object[] { value });
                }
            }

            return new object[] { fluent, model };
        }



        private DataChartModel SetAllOptionsModel(DataChartModel chartModel)
        {

            chartModel.GridMode = GridMode.None;
            chartModel.WindowResponse = WindowResponse.Immediate;
            setOptoins(chartModel);

            Type[] types = Assembly.GetExecutingAssembly().GetTypes();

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

            }

            return chartModel;
        }

        private PieChartModel SetAllPieChartOptionsModel(PieChartModel pieChartModel)
        {

            setOptoins(pieChartModel);
            pieChartModel.Legend = new LegendModel { ID = "legend1" };
            return pieChartModel;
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
            }

        }

        [TestMethod()]
        public void DataChartSeriesFluentSyntax()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            object[] dataChartModels = SetAllDataChartSeriesOptions(new DataChart<string>(helper), new DataChartModel());

            DataChart<string> chartFluent = (DataChart<string>)dataChartModels[0];
            DataChartModel chartModel = (DataChartModel)dataChartModels[1];

            for (int i = 0; i < chartModel.Series.Count; i++)
            {
                TestHelper.AssertEqualModels(chartFluent.Model.Series[i], chartModel.Series[i], false);
            }
        }

        [TestMethod()]
        public void PieChartModelAllOptions()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            MvcHtmlString html = helper.Infragistics().PieChart("id1", SetAllPieChartOptionsModel(new PieChartModel()));

            TestHelper.AssertEqualHtml(string.Format(PIE_CHART_TEMPLATE, "id1", "legend1", PIE_CHART_ALL_OPTIONS_JSON), html.ToHtmlString());
        }

        [TestMethod()]
        public void PieChartFluentSyntax()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            object[] pieModels = SetModelAndFluent(new PieChart<string>(helper), new PieChartModel());

            TestHelper.AssertEqualModels(((PieChart<string>)pieModels[0]).Model, (PieChartModel)pieModels[1], false);
        }

    }
}
