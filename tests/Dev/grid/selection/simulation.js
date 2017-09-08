function clickElement(element, ctrl, shift) {
	var mouseDown = jQuery.Event("mousedown"), mouseUp = jQuery.Event("mouseup");
	if (!(element instanceof jQuery)) {
		element = $(element);
	}
	mouseDown.which = mouseUp.which = 1;
	mouseDown.originalEvent = {};
	mouseUp.originalEvent = {};
	mouseUp.originalEvent.preventDefault = function () { };
	mouseDown.originalEvent.preventDefault = function () { };
	mouseDown.originalEvent.stopPropagation = function () { };
	mouseUp.originalEvent.stopPropagation = function () { };
	mouseDown.originalEvent.originalTarget = mouseUp.originalEvent.originalTarget = element;
	mouseUp.ctrlKey = mouseDown.ctrlKey = ctrl === true;
	mouseUp.shiftKey = mouseDown.shiftKey = shift === true;
	element.trigger(mouseDown);
	element.focus();
	element.trigger(mouseUp);
}

function clickElementReal(element, ctrl, shift) {
	var mouseDown = jQuery.Event("mousedown"), mouseUp = jQuery.Event("click");
	if (!(element instanceof jQuery)) {
		element = $(element);
	}
	mouseDown.which = mouseUp.which = 1;
	mouseDown.originalEvent = {};
	mouseDown.originalEvent.preventDefault = function () { };
	mouseUp.originalEvent = {};
	mouseUp.originalEvent.preventDefault = function () { };
	mouseDown.originalEvent.originalTarget = mouseUp.originalEvent.originalTarget = element;
	mouseUp.ctrlKey = mouseDown.ctrlKey = ctrl === true;
	mouseUp.shiftKey = mouseDown.shiftKey = shift === true;
	element.trigger(mouseDown);
	element.trigger(mouseUp);
}

function emulateKeyDown(direction, ctrl, shift, element) {
	var keyDown = jQuery.Event("keydown"), keyUp = jQuery.Event("keyup");
	element = $(element);
	keyDown.ctrlKey = keyUp.ctrlKey = ctrl === true;
	keyDown.shiftKey = keyUp.shiftKey = shift === true;
	keyDown.originalEvent = {};
	keyDown.originalEvent.preventDefault = function () { };
	keyDown.originalEvent.originalTarget = keyDown.originalEvent.originalTarget = element;
	switch (direction) {
		case "up": keyDown.keyCode = keyUp.keyCode = $.ui.keyCode.UP; break;
		case "left": keyDown.keyCode = keyUp.keyCode = $.ui.keyCode.LEFT; break;
		case "right": keyDown.keyCode = keyUp.keyCode = $.ui.keyCode.RIGHT; break;
		case "down": keyDown.keyCode = keyUp.keyCode = $.ui.keyCode.DOWN; break;
	}
	element.trigger(keyDown);
	element.trigger(keyUp);
}

function emulateMouseDrag(start, end, funcNextElem) {
	var mouseDown = jQuery.Event("mousedown"), mouseUp = jQuery.Event("mouseup"), mouseMove = jQuery.Event("mousemove"),
		$start, $end, alt = true, $current;
	funcNextElem = funcNextElem ||
		function ($current, $end, alt) {
			var x;
			if (alt) {
				$current = $current.index() < $end.index() ? $current.next() : $current;
				$current = $current.index() > $end.index() ? $current.prev() : $current;
			} else {
				x = $current.index();
				$current = $current.parent().index() < $end.parent().index() ?
					$current.parent().next().children().eq(x) : $current;
				$current = $current.parent().index() > $end.parent().index() ?
					$current.parent().prev().children().eq(x) : $current;
			}
			return $current;
		};
	$start = $(start);
	$end = $(end);
	$current = $start;
	mouseDown.which = mouseUp.which = mouseMove.which = 1;
	mouseDown.originalEvent = {};
	mouseUp.originalEvent = {};
	mouseMove.originalEvent = {};
	mouseDown.originalEvent.originalTarget = start;
	mouseUp.originalEvent.originalTarget = end;
	$start.trigger(mouseDown);
	while ($current[0] !== end) {
		$current = funcNextElem($current, $end, alt);
		if (!$current || !$current.length) {
			break;
		}
		mouseMove.target = $current[0];
		mouseMove.originalEvent.originalTarget = $current[0];
		$current.trigger(mouseMove);
		alt = !alt;
	}
	$end.trigger(mouseUp);
}

function activationState(element) {
	if (!(element instanceof jQuery)) {
		element = $(element);
	}
	return element.hasClass("ui-iggrid-activecell ui-state-focus") || element.hasClass("ui-iggrid-activerow ui-state-focus");
}

function selectionState(element) {
	if (!(element instanceof jQuery)) {
		element = $(element);
	}
	if (element.is("tr")) {
		return (element.children("td").not("[data-skip=true]").length === element.children("td.ui-iggrid-selectedcell").length) && (element.attr("aria-selected") === "true");
	}
	return element.hasClass("ui-iggrid-selectedcell ui-state-active") && (element.attr("aria-selected") === "true");
}