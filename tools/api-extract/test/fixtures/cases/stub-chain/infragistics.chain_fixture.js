/*
* Generated code: FixtureC derives from FixtureB, which has no stub, and FixtureB from FixtureA.
*/
(function ($) {
	$.ig.chain = $.ig.chain || {};
	$.ig.chain.FixtureA = $.ig.util.defType('chain.FixtureA', 'Object', {});
	$.ig.chain.FixtureB = $.ig.util.defType('chain.FixtureB', 'chain.FixtureA', {});
	$.ig.chain.FixtureC = $.ig.util.defType('chain.FixtureC', 'chain.FixtureB', {});
}(jQuery));
