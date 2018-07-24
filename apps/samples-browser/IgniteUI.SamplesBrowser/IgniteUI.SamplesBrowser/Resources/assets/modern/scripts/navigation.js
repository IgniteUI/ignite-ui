/********************************
    Menu
********************************/
// jQuery Functions

(function ($) {
    'use strict';
    var settings = { screenSize: 960 },
        isMobileDevice = false,
        dragging = false,
        $navigation = $('.navigation--navbar.sf-menu');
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

            $navigation.off('touchstart').on('touchstart', '.navigation__sub-menu', function (e) { dragging = false; });
            $navigation.off('touchmove').on('touchmove', '.navigation__sub-menu', function (e) { dragging = true; });
            $navigation.off('touchend click').on('touchend click', '.navigation__sub-menu', { dragging: dragging }, toggleMobileSubMenu);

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
                $navigation.off('touchstart touchend touchmove', '.navigation__sub-menu');
                $navigation.removeAttr('style').find('ul').removeAttr('style');
                $('.globalnav__menu-toggle, .navigation__sub-menu, .globalnav__overlay').removeClass('opened');
                $menu.removeClass('responsive');
                $('.globalnav__mobile-menu').removeClass('responsive');
                $menu.superfish('init');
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
        return $('.globalnav__secondary a[href=#' + $(el).attr('id') + ']');
    }

    var init = function () {

        var $menu = $('.navigation.navigation--navbar');
        // Instantiate Superfish Menu
        $menu.superfish({
            animation: { opacity: 'show' },
            animationOut: { opacity: 'hide' },
            speed: 400,
            delay: 600
        }).responsiveSF();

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

            // Google CSE Script
            var gcsePlaceholder = $('.globalnav__search').data('placeholder') || "Search Infragistics.com";
            var cx = $('.globalnav__search').data('cx') || '008615130266203034153:oleanbjsfso';
            var gcse = document.createElement('script');
            gcse.type = 'text/javascript';
            gcse.async = true;
            gcse.src = 'https://cse.google.com/cse.js?cx=' + cx;
            var s = document.getElementsByTagName('script')[0];
            s.parentNode.insertBefore(gcse, s);
            // Set Interval to add placeholder
            var gcseInterval = setInterval(function () {
                $("input.gsc-input").attr('placeholder', gcsePlaceholder);
                // Clear the interval when placeholder has been applied
                if ($("input.gsc-input").attr('placeholder') === gcsePlaceholder) {
                    clearInterval(gcseInterval);
                }
            }, 1000);
            
        }
        

        // Enable Sticky Header Behavior
        if ($('body').hasClass('sticky-header')) {
            var $navbarContainer = $('.globalnav__container');
            var navHeightOffset = parseInt(jQuery('#header-wrap').attr('data-default-height'), 10);

            // Make Navigation Sticky
            $navbarContainer.waypoint('sticky', {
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
                $('.be-section').waypoint(function (direction) {
                    if (direction == 'down') {
                        $('.globalnav__secondary a').removeClass('active');
                        getRelatedNavigation(this).toggleClass('active');
                    }
                }, {
                    offset: navHeightOffset
                })
                .waypoint(function (direction) {
                    if (direction == 'up') {
                        $('.globalnav__secondary a').removeClass('active');
                        getRelatedNavigation(this).toggleClass('active');
                    }
                }, {
                    offset: function () { return -$(this).height() + navHeightOffset; }
                });
            }
        }
    }
    
    return { init: init };
})(jQuery);

if ($('.globalnav').data('nav-auto-init')) {
    igNavigation.init();
}