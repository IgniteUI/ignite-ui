// The data of the old QUnit page (Dev/scheduler/testdata.js): twelve appointments in April 2017 and
// eleven resources (the appointment of "resource-12" has none). Functions return new objects for every
// test: igScheduler builds its data source from them, and its model writes to the resources.
//
// The old page built the dates from UTC strings. Here they are local times with the same clock values,
// so an appointment falls on the same days in every time zone.

/** One appointment of the old page: `[id, resourceId, subject, start, end]`, the times as [y, m, d, h, min]. */
const APPOINTMENTS = [
    ['ID_1', 'grape', 'tusktorgjs', [2017, 3, 8, 11, 0], [2017, 3, 8, 12, 0]],
    ['ID_5', 'lime', 'bsjdpaxsbq', [2017, 3, 24, 12, 45], [2017, 3, 24, 14, 45]],
    ['ID_8', 'fuchsia', 'fuchsia', [2017, 3, 30, 11, 0], [2017, 3, 30, 12, 0]],
    ['ID_15', 'sunflower', 'ogljkqnlcd', [2017, 3, 10, 5, 45], [2017, 3, 10, 6, 15]],
    ['ID_16', 'pumpkin', 'csgdsswfwi', [2017, 3, 3, 12, 45], [2017, 3, 3, 13, 45]],
    ['ID_17', 'teal', 'fxlrjbherw', [2017, 3, 14, 7, 45], [2017, 3, 15, 7, 45]],
    ['ID_19', 'leafy', 'lxnukfkwjf', [2017, 3, 9, 11, 45], [2017, 3, 10, 11, 45]],
    ['ID_21', 'indigo', 'fxyceiwyuf', [2017, 3, 25, 13, 15], [2017, 3, 27, 13, 15]],
    ['ID_27', 'skye', 'nqknxsbihk', [2017, 3, 19, 9, 45], [2017, 3, 19, 9, 55]],
    ['ID_29', 'strawberry', 'hqvplmdnmw', [2017, 3, 4, 8, 0], [2017, 3, 4, 8, 30]],
    ['ID_33', 'chocolate', 'njljlwwvcc', [2017, 3, 2, 6, 45], [2017, 3, 3, 6, 45]],
    ['ID_36', 'resource-12', 'gdvqgwlgmf', [2017, 3, 26, 13, 45], [2017, 3, 26, 21, 45]],
];

/** The appointments of the old page, as records for igScheduler's `dataSource`. */
export function appointments() {
    return APPOINTMENTS.map(([id, resourceId, subject, start, end]) => ({
        id,
        resourceId,
        subject,
        location: null,
        description: `The description of ${subject}`,
        start: new Date(...start),
        end: new Date(...end),
    }));
}

/** The resources of the old page, for igScheduler's `resources`. The first has a color scheme of its own. */
export function resources() {
    const { ScheduleResourceColorScheme } = window.jQuery.ig.scheduler;
    return [
        { id: 'grape', displayName: 'Grape', colorScheme: ScheduleResourceColorScheme.grape },
        ...['Lime', 'Fuchsia', 'Sunflower', 'Pumpkin', 'Teal', 'Leafy', 'Indigo', 'Skye', 'Strawberry', 'Chocolate']
            .map((displayName) => ({ id: displayName.toLowerCase(), displayName })),
    ];
}
