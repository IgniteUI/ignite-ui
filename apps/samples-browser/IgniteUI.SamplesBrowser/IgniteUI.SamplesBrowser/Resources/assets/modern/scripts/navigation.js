/********************************
    Menu
********************************/
var sfOptions = {
    animation: { opacity: 'show' },
    animationOut: { opacity: 'hide' },
    speed: 300,
    delay: 600,
    onShow: function () {
        if (this.parent('.menu-full-width').length) {
            this.animate({ opacity: 1 }, 300);
        }
    },
    onHide: function () {
        if (this.parent('.menu-full-width').length) {
            this.animate({ opacity: 0 }, 300);
        }
    }
};
// jQuery Functions
(function ($) {
    'use strict';
    var settings = { screenSize: 960 },
        isMobileDevice = false,
        dragging = false;
    function toggleMobileSubMenu(e) {
        if ($(window).width() < settings.screenSize && !dragging) {
            e.preventDefault();
            $(this).toggleClass('opened');
            $(this).siblings('ul').slideToggle('slow');
        }
    }
    function isMobile() {
        return ($(window).width() <= settings.screenSize);
    }
    function run($menu) {
        if (isMobile() && !$($menu).hasClass('responsive') && !isMobileDevice) {
            isMobileDevice = true;

            $menu.addClass('responsive');
            $('.globalnav__mobile-menu').addClass('responsive');
            $menu.superfish('destroy');

            $menu.off('touchstart').on('touchstart', '.navigation__sub-menu', function (e) { dragging = false; });
            $menu.off('touchmove').on('touchmove', '.navigation__sub-menu', function (e) { dragging = true; });
            $menu.off('touchend click').on('touchend click', '.navigation__sub-menu', { dragging: dragging }, toggleMobileSubMenu);

            $('.globalnav__overlay').off('click').on('click', function (e) {
                e.preventDefault();
                $(this).removeClass('opened');

                $('.globalnav__menu-toggle').removeClass('opened');
                $('.navigation--navbar.sf-menu.responsive').slideUp('slow');
            });
        }
        if (!isMobile() && isMobileDevice) {
            isMobileDevice = false;

            if ($menu.hasClass('responsive')) {
                $menu.off('touchstart touchend touchmove', '.navigation__sub-menu');
                $menu.removeAttr('style').find('ul').removeAttr('style');
                $('.globalnav__menu-toggle, .navigation__sub-menu, .globalnav__overlay').removeClass('opened');
                $menu.removeClass('responsive');
                $('.globalnav__mobile-menu').removeClass('responsive');
                $menu.superfish(sfOptions);
            }
        }
    }
    $.fn.responsiveSF = function (options) {
        if (options) {
            $.extend(settings, options);
        }
        var $menu = $(this);
        run($menu);
        $(window).resize(function () {
            run($menu);
        });
    };

    // ClickOff
    $.fn.clickOff = function (callback, selfDestroy) {
        var clicked = false;
        var parent = this;
        var destroy = selfDestroy || true;

        parent.click(function () {
            clicked = true;
        });
        $(document).click(function (event) {
            if (!clicked) {
                callback(parent, event);
            }
            clicked = false;
        });
    };
})(jQuery);

var igNavigation = (function ($) {

    'use strict';
    // Get link by section or article id
    function getRelatedNavigation(el) {
        return $('.globalnav__secondary a[href="#' + $(el).attr('id') + '"]');
    }

    var init = function () {

        var $menu = $('.navigation.navigation--navbar');
        // Instantiate Superfish Menu
        $menu.superfish(sfOptions).responsiveSF();

        if ($('.globalnav__secondary').length > 0 && !$('.globalnav').hasClass('globalnav--with-second-nav')) {
            $('.globalnav').addClass('globalnav--with-second-nav');
        }

        // Toggle Mobile Menu Display
        $('.globalnav__menu-toggle').on('click', function (e) {
            e.preventDefault();
            $(this).toggleClass('opened');
            $('.globalnav__overlay').toggleClass('opened');
            $('.navigation--navbar.sf-menu.responsive').slideToggle('slow');

            // If Search Toggle Exists, set to default state
            if ($('.globalnav__search-toggle').length) {
                $('.globalnav__search-toggle').removeClass('opened');
                $('.globalnav__search').removeClass('globalnav__search--opened');
            }
        });

        // Toggle Search
        if ($('.globalnav__search-toggle').length) {
            $('.globalnav__search-toggle').on('click', function (e) {
                e.preventDefault();
                $(this).toggleClass('opened');
                $('.globalnav__search').toggleClass('globalnav__search--opened');

                // Set Mobile Nav to Default State
                $('.globalnav__menu-toggle').removeClass('opened');
                $('.globalnav__overlay').removeClass('opened');
                $('.navigation--navbar.sf-menu.responsive').slideUp('slow');

                // Auto focus/blur on toggle
                if ($('.globalnav__search').hasClass('globalnav__search--opened')) {
                    $('.globalnav__search .gsc-input-box .gsc-input').focus();
                } else {
                    $('.globalnav__search .gsc-input-box .gsc-input').blur();
                }
            });
            searchUtility.init();

        }


        // Enable Sticky Header Behavior
        if ($('body').hasClass('sticky-header')) {
            var $navbarContainer = $('.globalnav__container'),
                navHeightOffset = parseInt(jQuery('#header-wrap').attr('data-default-height'), 10);

            // Make Navigation Sticky
            var stickyNav = new Waypoint.Sticky({
                element: $navbarContainer,
                handler: function (direction) {
                    if (direction === 'down') {
                        $('.globalnav__container').addClass('no-transparent').removeClass('transparent');
                        setTimeout(function () {
                            $navbarContainer.addClass('top-animate');
                        }, 10);
                    } else {
                        $navbarContainer.removeClass('no-transparent').addClass('transparent').delay(20000).removeClass('top-animate');
                    }
                }
            });

            // Highlight Anchor links in Secondary Navigation when content matches
            if ($('.globalnav__secondary').length > 0) {
                var highlightNavDown = $('.be-section').waypoint(function (direction) {
                    if (direction === "down") {
                        $('.globalnav__secondary a').removeClass('active');
                        getRelatedNavigation(this.element).toggleClass('active');
                    }
                }, {
                        offset: navHeightOffset
                    });
                var highlightNavUp = $('.be-section').waypoint(function (direction) {
                    if (direction === "up") {
                        $('.globalnav__secondary a').removeClass('active');
                        getRelatedNavigation(this.element).toggleClass('active');
                    }
                }, {
                        offset: function () { return -$(this.element).height() + navHeightOffset; }
                    });
            }
        }
    }

    return { init: init };
})(jQuery);

if ($('.globalnav').data('nav-auto-init')) {
    igNavigation.init();
}
