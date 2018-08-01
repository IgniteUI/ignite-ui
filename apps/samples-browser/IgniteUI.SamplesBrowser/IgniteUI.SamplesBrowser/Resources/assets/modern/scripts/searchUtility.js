var searchUtility = (function($) {
    var isInit = true, $resultsContainer, searchEvents = {}, config = {}, cxFacets = [];
    function getParameterByName(name, url) {
        if (!url) {
            url = window.location.href;
        }
        name = name.replace(/[\[\]]/g, "\\$&");
        var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)")
          , results = regex.exec(url);
        if (!results)
            return null;
        if (!results[2])
            return '';
        return decodeURIComponent(results[2].replace(/\+/g, " "));
    }
    var _unloadResults = function() {
        $resultsContainer.find('.search__facet:not(.active)').attr('data-cse-facet-loaded', false);
        $resultsContainer.find('.search__facet:not(.active)').data('cse-facet-loaded', false);
        $resultsContainer.find('.search__results-facet:not(.active)').html('<ul class="search__results" />');
    };
    var _getConfiguration = function() {
        return {
            lang: $resultsContainer.data('cse-lang') || "en",
            key: "***REMOVED***",
            fields: 'queries(previousPage/startIndex,previousPage/searchTerms,nextPage/startIndex,nextPage/searchTerms,request/startIndex,request/searchTerms),items(htmlTitle,htmlFormattedUrl,link,htmlSnippet),kind,searchInformation(formattedSearchTime,formattedTotalResults,searchTime,totalResults)',
            fieldsFacet: 'context(facets)',
            locale: {
                en: {
                    cx: $resultsContainer.data('cse-cx') || "008615130266203034153%3Aoleanbjsfso",
                    facets: {
                        all: "All"
                    },
                    searchMetaData: "About <b class=\"search__totalresults\">{{total}}</b> results (<b class=\"search__totaltime\">{{time}}</b> seconds)",
                    sortByLabel: "Sort by",
                    noQueryMessage: "No search query has been provided. Please use the input above to begin your search.",
                    pagination: {
                        next: "Next Page",
                        prev: "Previous Page"
                    },
                    errors: {
                        ajaxRetrieval: "Sorry, we've encountered an error.",
                        noResults: {
                            regExp: "^(blog|ideas|forums)$",
                            all: "<div class=\"ui-alert font-size--sm\">Sorry, no search results were found. Please try searching again.</div>",
                            forums: "<span class=\"search__results-title\"><a href=\"/community/forums\" target=\"_blank\">Infragistics' Forums</a></span><span class=\"search__results-link\">https://www.infragistics.com/community/forums</span><div class=\"ui-alert font-size--sm\">We’re sorry; no search results were found. Please visit <a href=\"/community/forums\" target=\"_blank\">www.infragistics.com/community/forums</a> to look through product help topics or to ask your own questions with our experts.</div>",
                            ideas: "<span class=\"search__results-title\"><a href=\"/community/ideas\" target=\"_blank\">Infragistics' Product Ideas</a></span><span class=\"search__results-link\">https://www.infragistics.com/community/ideas</span><div class=\"ui-alert font-size--sm\">We’re sorry; no search results were found. Please visit <a href=\"/community/ideas\" target=\"_blank\">www.infragistics.com/community/ideas</a> to search existing product ideas or to create a new one.</div>",
                            blog: "<span class=\"search__results-title\"><a href=\"/community/blogs\" target=\"_blank\">Infragistics' Blogs</a></span><span class=\"search__results-link\">https://www.infragistics.com/community/blogs</span><div class=\"ui-alert font-size--sm\">We’re sorry; no search results were found. Please visit <a href=\"/community/blogs\" target=\"_blank\">www.infragistics.com/community/blogs</a> to look through all of our articles.</div>"
                        }
                    }
                },
                jp: {
                    cx: $resultsContainer.data('cse-cx') || "008615130266203034153:ybezveax0n4",
                    facets: {
                        all: "すべて"
                    },
                    searchMetaData: "約 <b class=\"search__totalresults\">{{total}}</b> 件 (<b class=\"search__totaltime\">{{time}}</b> 秒)",
                    sortByLabel: "表示順",
                    noQueryMessage: "検索クエリは提供されていません。上記の入力を使用して検索を開始してください",
                    pagination: {
                        next: "次のページ",
                        prev: "前のページ"
                    },
                    errors: {
                        ajaxRetrieval: "申し訳ありませんが、エラーが発生しました。",
                        noResults: {
                            regExp: "^(ブログ)$",
                            all: "<div class=\"ui-alert font-size--sm\">申し訳ありませんが、検索結果は見つかりませんでした。もう一度検索してみてください</div>",
                            ブログ: "<span class=\"search__results-title\"><a href=\"http://blogs.jp.infragistics.com/blogs/\" target=\"_blank\">Infragisticsのブログ</a></span><span class=\"search__results-link\">http://blogs.jp.infragistics.com/blogs/</span><div class=\"ui-alert font-size--sm\">申し訳ございません;検索結果は見つかりませんでした。すべての記事を見るには<a href=\"http://blogs.jp.infragistics.com/blogs/\"> http://blogs.jp.infragistics.com/blogs/ </a>をご覧ください。</div>"
                        }
                    }
                }
            }
        }
    };
    var _updateClientSessionHistoryParams = function(param, val) {
        if (window.history && window.history.replaceState) {
            var regex = '([?|&]' + param + '=)[^\&]+'
              , urlSearch = window.location.search
              , queryParams = urlSearch;
            if (param === "q" && getParameterByName("q") === null) {
                queryParams = urlSearch + ((urlSearch === "") ? "?" : "&") + "q=" + val;
            } else {
                strReplace = urlSearch.match(new RegExp(regex,'g'));
                if (strReplace) {
                    strReplace = strReplace[0].replace(/[\?|\&]/g, "");
                    queryParams = urlSearch.replace(strReplace, param + "=" + val);
                }
            }
            window.history.replaceState({}, null, window.location.protocol + "//" + window.location.hostname + window.location.pathname + queryParams);
        }
    }
    var _bindOrderBy = function() {
        var _hideMenu = function() {
            $('.search__orderby-menu').hide(250, function() {
                $('.search__orderby-menu li').attr('tabindex', "-1");
            });
        };
        var _showMenu = function(el) {
            $(el).attr('aria-expanded', true);
            $('.search__orderby-menu').show(250, function() {
                $('.search__orderby-menu li').attr('tabindex', 0);
            });
        };
        $('body').on('click', function(e) {
            var $clicked = $(e.target);
            if (!$clicked.parents().hasClass("search__orderby")) {
                _hideMenu();
            }
        });
        $('.search__orderby .search__orderby-button').on('click', function(e) {
            _showMenu(this);
        });
        $('.search__orderby .search__orderby-menu li').on('click', function(e) {
            var val = $(this).data('val')
              , label = $(this).text();
            if (val !== $('.search__orderby .search__orderby-button').text().toLowerCase()) {
                $('.search__orderby .search__orderby-menu li').removeClass('active');
                $(this).addClass('active');
                $(this).parents('.search__orderby').find('.search__orderby-button').text(label);
                var q = $('.search__input').val()
                  , facetLabel = $(this).parents('.search__results-container').find('.search__facet.active').data('cse-facet-label');
                _unloadResults();
                var query = _generateQuery({
                    q: _generateQueryTerm(q, facetLabel),
                    start: 1
                });
                var results = searchUtility.search(query);
                $('.search__results-facet').animate({
                    'opacity': '0.45'
                }, 150);
                _renderSearchResults(results, facetLabel);
            }
            _hideMenu();
        });
    };
    var _bindSearch = function() {
        var resultsUrl;
        var _triggerGlobalSearch = function(e, $input) {
            var q = $input.val();
            if (q)
                location.href = resultsUrl + "?q=" + q;
        };
        var _triggerInlineSearch = function(e, $input) {
            var q = $input.val()
              , facetLabel = $resultsContainer.find('.search__results-facet.active').data('facet') || $resultsContainer.data("cse-facet-default") || getParameterByName("facet") || "all";
            if (q) {
                $('.search__input[name="q"]').prop('value', q);
                _unloadResults();
                var query = _generateQuery({
                    q: _generateQueryTerm(q, facetLabel),
                    start: 1
                });
                var results = searchUtility.search(query);
                $('.search__results-facet').animate({
                    'opacity': '0.45'
                }, 150);
                _renderSearchResults(results, facetLabel);
            }
        };
        $('.search button[type="submit"]').on('click', function(e) {
            e.preventDefault();
            resultsUrl = $(this).parents('.search').data('cse-resultsurl') || '/search';
            if ($resultsContainer.length && resultsUrl === "inline") {
                _triggerInlineSearch(e, $(this).siblings('.search__input'));
            } else {
                _triggerGlobalSearch(e, $(this).siblings('.search__input'));
            }
        });
        $('.search .search__input').on('keyup', function(e) {
            e.preventDefault();
            if (e.keyCode == 13) {
                resultsUrl = $(this).parents('.search').data('cse-resultsurl') || '/search';
                if ($resultsContainer.length && resultsUrl === "inline") {
                    _triggerInlineSearch(e, $(this));
                } else {
                    _triggerGlobalSearch(e, $(this));
                }
            }
        });
    };
    var _bindPagination = function() {
        $('.search__results-facet.active .cse-pagination li a').on('click', function(e) {
            e.preventDefault();
            var start = $(this).data('cse-startindex')
              , queryTerm = $('.search__input').val()
              , facetLabel = $(this).parents('.search__results-facet').data('facet');
            var query = _generateQuery({
                q: _generateQueryTerm(queryTerm, facetLabel),
                start: start
            });
            var results = searchUtility.search(query);
            $('.search__results-facet').animate({
                'opacity': '0.45'
            }, 150);
            _renderSearchResults(results, facetLabel);
        });
    };
    var _bindFacets = function() {
        $('.search__facets button.search__facet').on('click', function(e) {
            e.preventDefault();
            var q = $('.search__input').val()
              , facetLabel = $(this).attr('data-cse-facet-label')
              , paginationStart = $('.search__results-facet[data-facet="' + facetLabel + '"] .cse-pagination .active a').data('cse-startindex') || 1
              , isLoaded = $(this).data('cse-facet-loaded')
              , totalResults = $resultsContainer.find('.search__results-facet[data-facet="' + facetLabel + '"]').data("totalresults") || 0
              , formattedSearchTime = $resultsContainer.find('.search__results-facet[data-facet="' + facetLabel + '"]').data("searchtime") || 0;
            $('.search__facets .search__facet, .search__results-facet').removeClass('active');
            if (!isLoaded) {
                $(this).attr('data-cse-facet-loaded', true).data('cse-facet-loaded', true);
                var query = _generateQuery({
                    q: _generateQueryTerm(q, facetLabel),
                    start: 1
                });
                var results = searchUtility.search(query);
                $('.search__results-facet').animate({
                    'opacity': '0.45'
                }, 150);
                _renderSearchResults(results, facetLabel);
            } else {
                $('.search__results-facet').animate({
                    'opacity': '0.45'
                }, 150, function() {
                    _renderSearchMeta(totalResults, formattedSearchTime);
                    $('.search__results-facet').hide();
                    $('.search__results-facet[data-facet="' + facetLabel + '"]').show().animate({
                        'opacity': '1'
                    }, 150);
                    _updateClientSessionHistoryParams("facet", facetLabel);
                    _updateClientSessionHistoryParams("start", paginationStart);
                });
            }
            $(this).addClass('active');
            $('.search__results-facet[data-facet="' + facetLabel + '"]').addClass('active');
        });
    };
    var _generateQueryTerm = function(q, f) {
        _updateClientSessionHistoryParams("q", q);
        _updateClientSessionHistoryParams("facet", f);
        return q + ((f !== "all") ? ":more:" + f : "");
    };
    var _generateQuery = function(options) {
        var baseUrl = "https://www.googleapis.com/customsearch/v1?"
          , searchEngine = "cx=" + config.locale[config.lang].cx
          , apiKey = "key=" + config.key;
        var searchParams = [apiKey, searchEngine];
        var url = baseUrl + searchParams.join("&");
        var sort = ($(".search__orderby .search__orderby-button").text().toLowerCase() !== "relevance") ? $(".search__orderby .search__orderby-button").text().toLowerCase() : undefined
          , queryAdditon = $resultsContainer.data('cse-webqueryaddition') || getParameterByName("hq") || undefined;
        _updateClientSessionHistoryParams("start", options.start);
        _updateClientSessionHistoryParams("hq", queryAdditon);
        options = $.extend(options, {
            fields: config.fields,
            sort: sort,
            hq: queryAdditon,
            hl: config.lang
        });
        return {
            url: url,
            method: 'GET',
            dataType: 'jsonp',
            data: options
        };
    };
    var _renderFacets = function(facets, current) {
        var tabs = '', f, panels = '';
        $resultsContainer.prepend('<nav class="search__facets"><button class="search__facet ' + ((current == "all") ? "active" : "") + '" data-cse-facet-label="all" data-cse-facet-filter="all" data-cse-facet-loaded="' + ((current == "all") ? "true" : "false") + '">' + config.locale[config.lang].facets.all + '</button></nav>');
        panels += '<div class="search__results-facet ' + ((current == "all") ? "active" : "") + '" data-facet="all" style="display: none;"><ul class="search__results" /></div>';
        for (f = 0; f < facets.length; f++) {
            tabs += '<button class="search__facet ' + ((current == facets[f][0].label) ? "active" : "") + '" data-cse-facet-label="' + facets[f][0].label + '" data-cse-facet-filter="' + facets[f][0].label_with_op + '" data-cse-facet-loaded="' + ((current == facets[f][0].label) ? "true" : "false") + '">' + facets[f][0].anchor + '</button>';
            panels += '<div class="search__results-facet ' + ((current == facets[f][0].label) ? "active" : "") + '" data-facet="' + facets[f][0].label + '" style="display: none;"><ul class="search__results" /></div>';
        }
        $resultsContainer.append(panels).find('.search__facets').append(tabs);
        _bindFacets();
    };
    var _renderPagination = function(totalResults, startIndex, nextQuery, previousQuery) {
        var $searchResults = $('.search__results-facet.active');
        if (totalResults > 10) {
            var pagination = ''
              , next = ''
              , prev = ''
              , current = Math.round(startIndex / 10) + 1
              , totalPgs = Math.ceil(Math.min(10, totalResults / 10));
            if (!$searchResults.find('.cse-pagination').length) {
                $searchResults.append('<ul class="cse-pagination" />')
            }
            if ($('.search__results-container').data('cse-pagination-numeric')) {
                for (var p = 1; p <= totalPgs; p++) {
                    pagination += '<li' + ((p === current) ? ' class="active"' : '') + '><a href="#" data-cse-startIndex="' + (p == 1 ? p : ((p - 1) * 10) + 1) + '">' + p + '</a></li>';
                }
            }
            if ($('.search__results-container').data('cse-pagination')) {
                next = ((nextQuery.length && nextQuery[0].startIndex < 101) ? "<li><a href=\"#\" class=\"cse-pagination__next\" aria-label=\"" + config.locale[config.lang].pagination.next + "\" data-cse-startindex=\"" + nextQuery[0].startIndex + "\">&raquo;</a></li>" : "<li><span class=\"cse-pagination__next disabled\">&raquo;</span></li>");
                prev = ((previousQuery.length) ? "<li><a href=\"#\" class=\"cse-pagination__prev\" aria-label=\"" + config.locale[config.lang].pagination.prev + "\" data-cse-startindex=\"" + previousQuery[0].startIndex + "\">&laquo;</a></li>" : "<li><span class=\"cse-pagination__prev disabled\">&laquo;</span></li>");
            }
            $searchResults.find('.cse-pagination').html(prev + pagination + next);
            _bindPagination();
        } else {
            if ($searchResults.find('.cse-pagination').length) {
                $searchResults.find('.cse-pagination').empty();
            }
        }
    };
    var _renderSearchMeta = function(totalResults, searchTime) {
        var searchMetaHtml, displayTotal = Math.min(totalResults, 100), $searchMeta = $resultsContainer.find('.search__metadata'), searchMeta = "", searchSort = "";
        if (!$searchMeta.length) {
            searchMeta = ['<div class="search__metadata-qresults">', '<span>' + config.locale[config.lang].searchMetaData.replace("{{total}}", displayTotal).replace("{{time}}", searchTime) + '</span>', '</div>', ].join("\n");
            if ($resultsContainer.data('cse-sort')) {
                searchSort = ['<div class="search__orderby">', '<span id="">' + config.locale[config.lang].sortByLabel + ':</span>', '<button id="gcse__button" class="search__orderby-button" type="button" name="button" aria-haspopup="listbox" aria-labelledby="gcse__button" aria-expanded="false">Relevance</button>', '<ul id="gcse__menu" class="search__orderby-menu" tabindex="-1" role="listbox" aria-labelledby="" aria-activedescendant="gcse__relevance" style="display: none;">', '<li id="gcse__relevance" class="active" role="option" data-val="relevance" tabindex="-1">Relevance</li>', '<li id="gcse__date" role="option" data-val="date" tabindex="-1">Date</li>', '</ul>', '</div>'].join("\n");
            }
            searchMeta = '<div class="search__metadata">' + searchMeta + searchSort + '</div>'
            if ($resultsContainer.data('cse-facets')) {
                $resultsContainer.find('.search__facets').after(searchMeta);
            } else {
                $resultsContainer.prepend(searchMeta);
            }
            _bindOrderBy();
        } else {
            $searchMeta.find('.search__totalresults').text(displayTotal);
            $searchMeta.find('.search__totaltime').text(searchTime);
        }
    };
    var _renderSearchResults = function(results, facet) {
        facet = facet || "all";
        var _generateResults = function(content, totalResults, searchTime, facets, queryTerm) {
            if (isInit && $resultsContainer.data('cse-facets') && facets.length) {
                var currentFacet = queryTerm.split(':more:');
                isInit = false;
                _renderFacets(facets, (currentFacet.length > 1) ? currentFacet[1] : "all");
            } else if (isInit) {
                isInit = false;
                var defaultFacet = $resultsContainer.data("cse-facet-default") || getParameterByName("facet") || "all";
                $('.search__results-container').append('<div class="search__results-facet active" data-facet="' + defaultFacet + '"><ul class="search__results" /></div>');
            }
            if ($resultsContainer.data('cse-facets')) {
                $('.search__results-facet').hide();
                $resultsContainer.find('[data-facet="' + facet + '"] .search__results').html(content);
                $resultsContainer.find('[data-facet="' + facet + '"]').show().animate({
                    'opacity': '1'
                }, 200);
            } else {
                $('.search__results-container').find('.search__results').html(content);
                $resultsContainer.find('[data-facet="' + facet + '"]').animate({
                    'opacity': '1'
                }, 200);
            }
            $resultsContainer.find('[data-facet="' + facet + '"]').data("totalresults", totalResults).data("searchtime", searchTime);
        };
        $.when(results).then(function(data) {
            data.facets = cxFacets;
            if (data.content) {
                _generateResults(data.content, data.totalResults, data.formattedSearchTime, data.facets, data.queryTerm);
            } else {
                console.log("No Results");
                var activeFacet = $resultsContainer.find('.search__results-facet.active').data('facet') || "all"
                  , facetMsg = (activeFacet.match(new RegExp(config.locale[config.lang].errors.noResults.regExp,""))) ? activeFacet : "all";
                data.totalResults = 0,
                data.formattedSearchTime = "0.0";
                _generateResults('<li>' + config.locale[config.lang].errors.noResults[facetMsg] + '</li>', data.totalResults, data.formattedSearchTime, data.facets, data.queryTerm);
            }
            _renderSearchMeta(data.totalResults, data.formattedSearchTime);
            if ($('.search__results-container').data('cse-pagination') || $('.search__results-container').data('cse-pagination-numeric')) {
                _renderPagination(data.totalResults, data.startIndex, data.nextQuery, data.previousQuery);
            }
        }, function() {
            _generateResults('<li>' + config.locale[config.lang].errors.ajaxRetrieval + '</li>', 0, "0.0", [], "");
        });
    };
    var getFacets = function(results, defaultFacet, isQueryProvided) {
        $.ajax({
            url: "https://www.googleapis.com/customsearch/v1?key=" + config.key + "&cx=" + config.locale[config.lang].cx,
            method: 'GET',
            dataType: 'jsonp',
            data: {
                q: "infragistics",
                fields: config.fieldsFacet
            }
        }).then(function(data) {
            cxFacets = ((data.context) ? data.context.facets : []);
            if (isQueryProvided)
                _renderSearchResults(results, defaultFacet);
            return true;
        }, function(xhr, status, errorThrown) {
            if (isQueryProvided)
                _renderSearchResults(results, defaultFacet);
            return false;
        });
    };
    var invokeSearch = function(query) {
        var results, result = '', context;
        return $.ajax(query).then(function(data) {
            if (!data.error) {
                results = data.items;
                facets = cxFacets;
                var totalResults = data.searchInformation.totalResults || 0
                  , formattedSearchTime = data.searchInformation.formattedSearchTime || "0.0"
                  , startIndex = data.queries.request[0].startIndex || 1
                  , nextPage = data.queries.nextPage || []
                  , previousPage = data.queries.previousPage || []
                  , r = 0;
                for (r in results) {
                    result += '<li>';
                    result += '<span class="search__results-title"><a href="' + results[r].link + '">' + results[r].htmlTitle + '</a></span>';
                    result += '<span class="search__results-link">' + results[r].htmlFormattedUrl + '</span>';
                    result += '<span class="search__results-description">' + results[r].htmlSnippet.replace(/<br>|<br \/>/g, "") + '</span>';
                    result += '</li>';
                }
                return {
                    success: true,
                    queryTerm: query.data.q,
                    content: result,
                    facets: facets,
                    totalResults: totalResults,
                    formattedSearchTime: formattedSearchTime,
                    startIndex: startIndex,
                    nextQuery: nextPage,
                    previousQuery: previousPage
                };
            } else {
                var error = data.error;
                console.log(error);
                console.error(error.code + ' error: (' + error.errors[0].reason + ') ' + error.errors[0].message);
                return {
                    success: false,
                    queryTerm: query.data.q,
                    content: null,
                    facets: [],
                    totalResults: 0,
                    formattedSearchTime: "0.0",
                    startIndex: 1,
                    nextQuery: [],
                    previousQuery: []
                };
            }
        }, function(xhr, status, errorThrown) {
            console.error('Error Retrieving Results during AJAX Request');
            console.error(errorThrown + '\n' + status + '\n' + xhr);
            return false;
        });
    };
    var init = function() {
        $resultsContainer = $('.search__results-container');
        config = _getConfiguration();
        var q = getParameterByName("q");
        defaultFacet = $resultsContainer.data("cse-facet-default") || getParameterByName("facet") || "all",
        start = getParameterByName("start") || 1;
        _bindSearch();
        if (q && $resultsContainer.length) {
            $('.search__input[name="q"]').prop('value', q);
            var query = _generateQuery({
                q: _generateQueryTerm(q, defaultFacet),
                start: start
            });
            var results = searchUtility.search(query);
            searchUtility.getFacets(results, defaultFacet, true);
        } else if ($resultsContainer.length && $resultsContainer.data("cse-facets")) {
            searchUtility.getFacets(results, defaultFacet, false);
        }
    };
    return {
        init: init,
        search: invokeSearch,
        getFacets: getFacets
    }
}
)(jQuery);