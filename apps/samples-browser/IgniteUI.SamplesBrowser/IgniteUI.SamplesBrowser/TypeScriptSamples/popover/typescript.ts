/// <reference path="../../js/typings/jquery.d.ts" />
/// <reference path="../../js/typings/jqueryui.d.ts" />
/// <reference path="../../js/typings/igniteui.d.ts" />

// The cities of the inputs, by their titles: latitude and longitude.
var cities: { [title: string]: number[] } = {
    "Sofia, Bulgaria": [42.6977, 23.3217],
    "Cranbury, USA": [40.3134, -74.5202],
    "Montevideo, Uruguay": [-34.9059, -56.1913],
    "Southbank, Australia": [-37.8254, 144.9640],
    "Tokyo, Japan": [35.6769, 139.7639],
    "Uxbridge, United Kingdom": [51.5450, -0.4817]
};

$(function () {
    // A map of the city from OpenStreetMap's tiles, which need no key: the 256 x 256 tiles of zoom level 12 that cover
    // a 250 x 250 view centered on the city (https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames), and the
    // attribution OpenStreetMap asks for.
    function contentFunction() {
        var city = cities[$(this).attr("title")] || cities["Sofia, Bulgaria"],
            zoom = 12, tileSize = 256, viewSize = 250, worldSize = tileSize * Math.pow(2, zoom),
            latitude = city[0] * Math.PI / 180,
            left = Math.round((city[1] + 180) / 360 * worldSize - viewSize / 2),
            top = Math.round((1 - Math.log(Math.tan(latitude) + 1 / Math.cos(latitude)) / Math.PI) / 2 * worldSize - viewSize / 2),
            tileTemplate = "<img alt='' src='https://tile.openstreetmap.org/${zoom}/${x}/${y}.png' style='left: ${left}px; top: ${top}px;' />",
            tiles = [], x: number, y: number;
        for (y = Math.floor(top / tileSize); y * tileSize < top + viewSize; y++) {
            for (x = Math.floor(left / tileSize); x * tileSize < left + viewSize; x++) {
                tiles.push({ zoom: zoom, x: x, y: y, left: x * tileSize - left, top: y * tileSize - top });
            }
        }
        return "<div class='map'>" + $.ig.tmpl(tileTemplate, tiles) + "<span class='mapMarker'></span></div>" +
            "<div class='mapAttribution'>&copy; <a href='https://www.openstreetmap.org/copyright' target='_blank'>OpenStreetMap</a> contributors</div>";
    }

    $('#IGlogo').igPopover({
        direction: "right",
        position: "start",
        closeOnBlur: false,
        animationDuration: 150,
        maxHeight: null,
        maxWidth: null,
        contentTemplate: $('#contactUs-template').html(),
        headerTemplate: {
            closeButton: true,
            title: "$$(social_title)"
        },
        showOn: "click"
    });

    var popOver = $('#popoverTooltip').igPopover({
        direction: "right",
        position: "start",
        headerTemplate: {
            closeButton: true,
            title: "$$(map_helper_title)"
        },
        closeOnBlur: false,
        animationDuration: 0,
        maxHeight: null,
        maxWidth: 250,
        contentTemplate: contentFunction,
        selectors: "[title]",
        showOn: "focus"
    });
});