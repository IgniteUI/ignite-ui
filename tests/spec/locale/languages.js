// What the locale specs of the open-source controls share: the ways a widget comes to show a language
// at runtime, and reading the errors it throws or reports.
//
// A widget takes its texts from the collection of its `language` option (`$.ig.locale.ja.Combo`). It
// gets that language in one of three ways: the option at creation, the option set at runtime, or
// `$.ig.util.changeGlobalLanguage`, which switches every widget created without a `language` option.
// A widget created with one keeps it (`changeGlobalLanguage` in infragistics.ui.widget.js).

/**
 * The three ways, in the languages the old locale page used for them: Japanese at creation, Spanish
 * set at runtime over it, German as the global language. `apply(create)` creates the widget with
 * `create(options)`, which returns it or a promise of it, brings it to the language and returns it.
 *
 * @param {string} widget The widget's name (`igCombo`), to set its `language` option.
 */
export function languageChanges(widget) {
    return [
        {
            way: 'created in Japanese',
            language: 'ja',
            apply: async (create) => create({ language: 'ja' }),
        },
        {
            way: 'switched from Japanese to Spanish by its language option',
            language: 'es',
            async apply(create) {
                const $element = await create({ language: 'ja' });
                $element[widget]('option', 'language', 'es');
                return $element;
            },
        },
        {
            way: 'created without a language, after the global language changes to German',
            language: 'de',
            async apply(create) {
                const $element = await create({});
                window.jQuery.ig.util.changeGlobalLanguage('de');
                return $element;
            },
        },
    ];
}

/** Sets the global language back to English. The global language outlives the widgets: call it in `afterEach`. */
export function resetGlobalLanguage() {
    window.jQuery.ig.util.changeGlobalLanguage('en');
}

/** The message of the error `action` throws. Fails when it throws none. */
export function thrownMessage(action) {
    try {
        action();
    } catch (error) {
        return error.message;
    }
    throw new Error('Expected an error, but nothing was thrown.');
}

/**
 * The messages of the errors that escape to the window while `action` runs, for errors a widget throws
 * from its own event handlers or timers (the user's action is not on the stack). They are kept from
 * failing the test as unhandled errors.
 */
export async function uncaughtMessages(action) {
    const messages = [];
    const onError = (event) => {
        messages.push(event.error?.message ?? event.message);
        event.preventDefault();
    };
    window.addEventListener('error', onError);
    try {
        await action(messages);
    } finally {
        window.removeEventListener('error', onError);
    }
    return messages;
}

/** Destroys a widget and removes its element, so that the next widget of the same test has the page to itself. */
export function dispose($element, widget) {
    $element[widget]('destroy');
    $element.remove();
}
