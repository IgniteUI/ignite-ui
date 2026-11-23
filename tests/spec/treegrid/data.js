// Test data for the igTreeGrid specs. Every export returns fresh objects: the tree grid writes into
// the records it is bound to (expansion state, data level, child arrays it builds from flat data).
//
// employees(): 22 records, flat and self-referencing (`employeeID`, parent in `PID`, -1 for the
// four roots), five levels deep:
//
//   0 Andrew          1 Jonathan   2 Nancy        3 Steven
//   ├ 4 Janet                      ├ 11 Peter     ├ 14 Theodore
//   │ ├ 8 Anne                     ├ 12 Ryder     └ 15 Lacota
//   │ ├ 9 Danielle                 └ 13 Wang        ├ 16 Jin
//   │ └ 10 Robert                                   ├ 17 Armand
//   ├ 5 Laura                                       └ 18 Dane
//   ├ 6 Margaret                                      ├ 19 Declan
//   └ 7 Michael                                       └ 20 Bernard
//                                                       └ 21 Jeremy
//
// tasks(): one project plan with 14 tasks under it in `products`, three levels deep (task 0 → 1-7,
// task 5 → 8-10, task 6 → 11-14).
//
// The values are those of the old QUnit pages (Tests/Dev/treegrid/common.js), which the other
// treegrid pages still use while they wait for migration: `reportsTo` is a text column that does not
// always match `PID`.

const EMPLOYEES = [
    [0, -1, 'Andrew', 'Fuller', '-'],
    [1, -1, 'Jonathan', 'Smith', '-'],
    [2, -1, 'Nancy', 'Davolio', '-'],
    [3, -1, 'Steven', 'Buchanan', '-'],
    [4, 0, 'Janet', 'Leverling', '0'],
    [5, 0, 'Laura', 'Callahan', '0'],
    [6, 0, 'Margaret', 'Peacock', '0'],
    [7, 0, 'Michael', 'Suyama', '0'],
    [8, 4, 'Anne', 'Dodsworth', '4'],
    [9, 4, 'Danielle', 'Davis', '4'],
    [10, 4, 'Robert', 'King', '4'],
    [11, 2, 'Peter', 'Lewis', '2'],
    [12, 2, 'Ryder', 'Zenaida', '2'],
    [13, 2, 'Wang', 'Mercedes', '2'],
    [14, 3, 'Theodore', 'Zia', '3'],
    [15, 3, 'Lacota', 'Mufutau', '3'],
    [16, 15, 'Jin', 'Elliott', '16'],
    [17, 15, 'Armand', 'Ross', '16'],
    [18, 15, 'Dane', 'Rodriquez', '16'],
    [19, 18, 'Declan', 'Lester', '19'],
    [20, 18, 'Bernard', 'Jarvis', '19'],
    [21, 20, 'Jeremy', 'Donaldson', '20'],
];

/** The 22 employees as flat records, each pointing to its manager in `PID` (-1 for the roots). */
export function employees() {
    return EMPLOYEES.map(([employeeID, PID, firstName, lastName, reportsTo]) => ({ employeeID, PID, firstName, lastName, reportsTo }));
}

/** The columns of the employees, without `PID`. */
export function employeeColumns() {
    return [
        { headerText: 'Employee ID', key: 'employeeID', width: '200px', dataType: 'number' },
        { headerText: 'First Name', key: 'firstName', width: '220px', dataType: 'string' },
        { headerText: 'Last Name', key: 'lastName', width: '220px', dataType: 'string' },
        { headerText: 'Reports To', key: 'reportsTo', width: '130px', dataType: 'string' },
    ];
}

/** The options of a tree grid of the employees, bound to the flat records. */
export function employeesOptions() {
    return {
        dataSource: employees(),
        autoGenerateColumns: false,
        primaryKey: 'employeeID',
        foreignKey: 'PID',
        childDataKey: 'employees',
        columns: employeeColumns(),
    };
}

/** The ids of the employees whose `PID` is `id`, in data order. */
export function childIdsOf(id) {
    return EMPLOYEES.filter(([, PID]) => PID === id).map(([employeeID]) => employeeID);
}

/** The ids of every employee under `id`, at any depth, in the order the tree grid shows them. */
export function descendantIdsOf(id) {
    return childIdsOf(id).flatMap((child) => [child, ...descendantIdsOf(child)]);
}

/** The ids of all employees in the order the tree grid shows them when every row is expanded. */
export function employeeIdsInTreeOrder() {
    return childIdsOf(-1).flatMap((root) => [root, ...descendantIdsOf(root)]);
}

/** The level of employee `id` in the hierarchy: 0 for the roots, 1 for their reports, … */
export function employeeLevel(id) {
    const PID = EMPLOYEES.find(([employeeID]) => employeeID === id)[1];
    return PID === -1 ? 0 : employeeLevel(PID) + 1;
}

const task = (id, tasks, start, finish, duration, progress, products) => ({
    id, tasks, start, finish, duration, progress, ...(products && { products }),
});

/** The project plan: one root task with the others nested under it in `products`. */
export function tasks() {
    return [
        task(0, 'Project Plan', '6/2/2014', '8/22/2014', '60d', '32%', [
            task(1, 'Planning', '6/2/2014', '6/4/2014', '3d', '100%'),
            task(2, 'Write a specification', '6/5/2014', '6/6/2014', '2d', '100%'),
            task(3, 'Create a demo application', '6/9/2014', '6/11/2014', '3d', '100%'),
            task(4, 'Collect a feedback', '6/12/2014', '6/12/2014', '1d', '100%'),
            task(5, 'Design', '6/13/2014', '6/19/2014', '5d', '60%', [
                task(8, 'Conceptual Design', '6/13/2014', '6/16/2014', '2d', '100%'),
                task(9, 'Preliminary Design', '6/17/2014', '6/18/2014', '2d', '65%'),
                task(10, 'Final Design', '6/19/2014', '6/19/2014', '1d', '15%'),
            ]),
            task(6, 'Development', '6/20/2014', '8/20/2014', '44d', '5%', [
                task(11, 'Implementation', '6/20/2014', '7/17/2014', '20d', '5%'),
                task(12, 'Testing', '7/18/2014', '7/31/2014', '10d', '0%'),
                task(13, 'Bug fixing', '8/1/2014', '8/14/2014', '10d', '0%'),
                task(14, 'Documenting', '8/15/2014', '8/20/2014', '4d', '0%'),
            ]),
            task(7, 'Project Complete', '8/21/2014', '8/22/2014', '2d', '0%'),
        ]),
    ];
}

/** The ids of the tasks in the order the tree grid shows them when every row is expanded. */
export const TASK_IDS_IN_TREE_ORDER = [0, 1, 2, 3, 4, 5, 8, 9, 10, 6, 11, 12, 13, 14, 7];

/** The columns of the tasks. */
export function taskColumns() {
    return [
        { headerText: 'ID', key: 'id', width: '120px', dataType: 'number' },
        { headerText: 'Tasks', key: 'tasks', width: '250px', dataType: 'string' },
        { headerText: 'Start', key: 'start', width: '130px', dataType: 'string' },
        { headerText: 'Finish', key: 'finish', width: '130px', dataType: 'string' },
        { headerText: 'Duration', key: 'duration', width: '100px', dataType: 'string' },
        { headerText: 'Progress', key: 'progress', width: '130px', dataType: 'string' },
    ];
}

/** The options of a tree grid of the tasks, bound to the hierarchical records. */
export function tasksOptions() {
    return {
        dataSource: tasks(),
        autoGenerateColumns: false,
        primaryKey: 'id',
        childDataKey: 'products',
        columns: taskColumns(),
    };
}

// manyEmployees(): the old pages' generated data (generateBigData(50) in Tests/Dev/treegrid/common.js),
// flat and self-referencing like employees(), for row virtualization: the root 1, its 48 reports 2 to
// 49, and 50 reports under each of those, 50 * i to 50 * i + 49 under report i (100 to 2499): 2449
// records, three levels deep.

/** The generated employees, in the order the tree grid shows them when every row is expanded. */
export function manyEmployees() {
    const records = [{ employeeID: 1, PID: -1, firstName: 'Andrew', lastName: 'Fuller', reportsTo: '-' }];
    for (let i = 2; i < 50; i++) {
        records.push({ employeeID: i, PID: 1, firstName: `Andrew${i}`, lastName: `Fuller${i}`, reportsTo: '1' });
        for (let j = 0; j < 50; j++) {
            records.push({ employeeID: 50 * i + j, PID: i, firstName: `Andrew${i}`, lastName: `Fuller${i}`, reportsTo: String(i) });
        }
    }
    return records;
}

/** The options of a tree grid of the generated employees (`manyEmployees`). */
export function manyEmployeesOptions() {
    return { ...employeesOptions(), dataSource: manyEmployees() };
}
