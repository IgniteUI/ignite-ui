import 'igniteui/css/themes/infragistics/infragistics.theme.css!'
import 'igniteui/css/structure/modules/infragistics.ui.chart.css!'

import 'igniteui/js/modules/infragistics.datachart_category.js'
import 'igniteui/js/modules/infragistics.datachart_interactivity.js'
import 'igniteui/js/modules/infragistics.ui.chart.js'
import 'igniteui/js/modules/infragistics.ui.chartlegend.js'
            
$(function () {
    $("#chart").igDataChart({
        width: "98%",
        height: "400px",
        dataSource: lastFiveYears,
        title: "$$(Chart_title_energy_production)",
        subtitle: "$$(Chart_subtitle_energy_production)",
        legend: { element: "columnLegend" },
        axes: [{
                name: "xAxis",
                type: "categoryX",
                label: "Year",
                title: "$$(Data_Year)"
            }, {
                name: "EnergyAxis",
                type: "numericY",
                title: "$$(Data_EnergyUnits)"
            }],
        series: [{
                name: "series1",
                title: "Canada",
                type: "column",
                isHighlightingEnabled: true,
                isTransitionInEnabled: true,
                xAxis: "xAxis",
                yAxis: "EnergyAxis",
                valueMemberPath: "Canada",
                tooltipTemplate: "Canada",
                showTooltip: true

            }, {
                name: "series2",
                title: "Saudi Arabia",
                type: "column",
                isHighlightingEnabled: true,
                isTransitionInEnabled: true,
                xAxis: "xAxis",
                yAxis: "EnergyAxis",
                valueMemberPath: "SaudiArabia",
                tooltipTemplate: "Saudi Arabia",
                showTooltip: true
            }, {
                name: "series3",
                title: "Russia",
                type: "column",
                isHighlightingEnabled: true,
                isTransitionInEnabled: true,
                xAxis: "xAxis",
                yAxis: "EnergyAxis",
                valueMemberPath: "Russia",
                tooltipTemplate: "Russia",
                showTooltip: true
            },
            {
                name: "series4",
                title: "United States",
                type: "column",
                isHighlightingEnabled: true,
                isTransitionInEnabled: true,
                xAxis: "xAxis",
                yAxis: "EnergyAxis",
                valueMemberPath: "UnitedStates",
                tooltipTemplate: "United States",
                showTooltip: true
            },
            {
                name: "series5",
                title: "China",
                type: "column",
                isHighlightingEnabled: true,
                isTransitionInEnabled: true,
                xAxis: "xAxis",
                yAxis: "EnergyAxis",
                valueMemberPath: "China",
                tooltipTemplate: "China",
                showTooltip: true
            }]
    });
           
        
    //yAxis Angle Transiton Duration Slider
    $("#yAxisAngleSlider").slider({
        min: -180,
        max: 180,
        value: -90,
        slide: function (event, ui) {
            $("#chart").igDataChart("option", "axes", [{ name: "EnergyAxis", titleAngle: ui.value}]);
            $("#yAxisAngleLabel").text(ui.value);
        }
    });
                
    //xAxis Angle Transiton Duration Slider
    $("#xAxisAngleSlider").slider({
        min: -180,
        max: 180,
        value: -90,
        slide: function (event, ui) {
            $("#chart").igDataChart("option", "axes", [{ name: "xAxis", titleAngle: ui.value }]);
            $("#xAxisAngleLabel").text(ui.value);
        }
    });
                
});