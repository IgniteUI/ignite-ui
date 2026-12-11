// A fake XMLA server for igOlapXmlaDataSource ($.ig.OlapXmlaDataSource), with the responses built
// from a small description of the catalogs (data.js) instead of recordings of a real server.
//
// The data source talks SOAP to an Analysis Services endpoint through $.ig.util.ajax (XHR), so a
// same-origin `serverUrl` such as /xmla is answered by `fakeRemote`. It sends Discover requests for
// the metadata (DBSCHEMA_CATALOGS, MDSCHEMA_CUBES, MDSCHEMA_MEASURES, … and MDSCHEMA_MEMBERS), each
// with a request type and restrictions, and an Execute request with an MDX statement for each
// result. Its parser reads the elements of each row, axis, member and cell by name, and nothing
// else: a real server's <xsd:schema>, OlapInfo and namespaces are not needed, and not built here.
//
// The server answers a request by what it asks, not by its order: a Discover request with the rows
// of its request type that match its restrictions, an Execute request with the result the test gave
// for its statement. Any other request is answered with a SOAP fault that names it, so the data
// source fails with that message, and is listed in `unexpected`. A fault, not an HTTP error: on an
// HTTP error the data source (25.1.86) throws an uncaught exception and its promise never settles
// (Infragistics-Developer-Tools/dev-tools#4241).
import { fakeRemote, http, HttpResponse } from '#harness';
import { adventureWorks } from '../data.js';

/** The catalog and the cube of `adventureWorks()` (data.js) the specs use. */
export const CATALOG = 'Adventure Works DW Standard Edition';
export const CUBE = 'Adventure Works';

/**
 * The Discover requests that load the metadata of a cube, in the order the data source sends them,
 * as `discovers()` of the server lists them.
 */
export function cubeMetadataRequests(catalog = CATALOG, cube = CUBE) {
    return ['MEASURES', 'KPIS', 'DIMENSIONS', 'HIERARCHIES', 'LEVELS', 'MEASUREGROUP_DIMENSIONS', 'MEASUREGROUPS']
        .map((rowset) => `MDSCHEMA_${rowset} CATALOG_NAME=${catalog} CUBE_NAME=${cube}`);
}

const SOAP = 'http://schemas.xmlsoap.org/soap/envelope/';
const XMLA = 'urn:schemas-microsoft-com:xml-analysis';
const ROWSET = 'urn:schemas-microsoft-com:xml-analysis:rowset';
const MDDATASET = 'urn:schemas-microsoft-com:xml-analysis:mddataset';

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

function escapeXml(value) {
    return String(value).replace(/[&<>"]/g, (character) => ENTITIES[character]);
}

/** `<name attributes>content</name>`; `content` is markup, an array of markup, or nothing. */
function element(name, content = '', attributes = {}) {
    const attributeText = Object.entries(attributes).map(([key, value]) => ` ${key}="${escapeXml(value)}"`).join('');
    return `<${name}${attributeText}>${[content].flat().join('')}</${name}>`;
}

/** `<name>text</name>` with the text escaped, or nothing for null and undefined. */
function textElement(name, text) {
    return text === null || text === undefined ? '' : element(name, escapeXml(text));
}

function envelope(body) {
    return `<soap:Envelope xmlns:soap="${SOAP}"><soap:Body>${body}</soap:Body></soap:Envelope>`;
}

/** A DiscoverResponse with a row for each object, an element for each of its properties. */
export function discoverResponse(rows) {
    const rowsMarkup = rows.map((row) => element('row', Object.entries(row).map(([name, value]) => textElement(name, value))));
    return envelope(element('DiscoverResponse', element('return', element('root', rowsMarkup, { xmlns: ROWSET })), { xmlns: XMLA }));
}

/**
 * An axis member of an Execute response, a member as `hierarchyMembers` describes it. The members of
 * the columns and the rows carry the DIMENSION PROPERTIES the statements ask for; a server sends
 * none for the members of the slicer axis.
 */
function memberMarkup(member, displayInfo, dimensionProperties) {
    return element('Member', [
        textElement('UName', member.uniqueName),
        textElement('Caption', member.caption),
        textElement('LName', member.levelUniqueName),
        textElement('LNum', member.levelNumber),
        textElement('DisplayInfo', displayInfo),
        dimensionProperties ? textElement('PARENT_UNIQUE_NAME', member.parentUniqueName) : '',
        dimensionProperties ? textElement('CHILDREN_CARDINALITY', member.childCount) : '',
    ], { Hierarchy: member.hierarchyUniqueName });
}

/**
 * DisplayInfo as Analysis Services sends it: the number of children, 0x10000 when the next tuple
 * holds a child of the member (it is drilled down), 0x20000 when the previous tuple holds a member
 * with the same parent.
 */
function displayInfo(tuples, tupleIndex, memberIndex) {
    const member = tuples[tupleIndex][memberIndex];
    const next = tuples[tupleIndex + 1]?.[memberIndex];
    const previous = tuples[tupleIndex - 1]?.[memberIndex];
    const drilledDown = next?.parentUniqueName === member.uniqueName ? 0x10000 : 0;
    const sameParent = member.parentUniqueName && previous?.parentUniqueName === member.parentUniqueName ? 0x20000 : 0;
    return member.childCount + drilledDown + sameParent;
}

function axisMarkup(name, tuples) {
    const dimensionProperties = name !== 'SlicerAxis';
    const tupleMarkup = tuples.map((tuple, tupleIndex) => element('Tuple', tuple.map((member, memberIndex) =>
        memberMarkup(member, displayInfo(tuples, tupleIndex, memberIndex), dimensionProperties))));
    return element('Axis', element('Tuples', tupleMarkup), { name });
}

/** A cell of an Execute response: its value, or `{ value, formatted }` for a value and its FmtValue. */
function cellMarkup(cell, ordinal) {
    const { value, formatted } = cell !== null && typeof cell === 'object' ? cell : { value: cell };
    return element('Cell', [textElement('Value', value), textElement('FmtValue', formatted)], { CellOrdinal: ordinal });
}

/**
 * An ExecuteResponse with an mddataset: the axes (`{ name, tuples }`, each tuple an array of members
 * as `hierarchyMembers` describes them) and a cell for each value that is not null, at its ordinal.
 */
export function executeResponse({ axes, cells }) {
    const cellsMarkup = cells.flatMap((cell, ordinal) => (cell === null ? [] : [cellMarkup(cell, ordinal)]));
    const root = element('root', [
        element('Axes', axes.map(({ name, tuples }) => axisMarkup(name, tuples))),
        element('CellData', cellsMarkup),
    ], { xmlns: MDDATASET });
    return envelope(element('ExecuteResponse', element('return', root), { xmlns: XMLA }));
}

/** A SOAP fault with the fault string `text`, as Analysis Services sends one for an error. */
export function soapFault(text, code = 'XMLAnalysisError.0xc10f0014') {
    return envelope(element('soap:Fault', [textElement('faultcode', code), textElement('faultstring', text)], { xmlns: SOAP }));
}

/** A response with an XML body. */
export function xmlResponse(body, init = {}) {
    return new HttpResponse(body, { ...init, headers: { 'Content-Type': 'text/xml', ...init.headers } });
}

/**
 * What an XMLA request asks for: `{ method: 'Discover', requestType, restrictions, properties }` or
 * `{ method: 'Execute', statement, properties }`, with restrictions and properties as plain objects.
 */
export function parseRequest(text) {
    const doc = new DOMParser().parseFromString(text, 'text/xml');
    const first = (name) => doc.getElementsByTagNameNS(XMLA, name)[0];
    const children = (parent) => Object.fromEntries(Array.from(parent?.children ?? [], (child) => [child.localName, child.textContent]));
    const properties = children(first('PropertyList'));
    if (first('Discover')) {
        return { method: 'Discover', requestType: first('RequestType').textContent, restrictions: children(first('RestrictionList')), properties };
    }
    if (first('Execute')) {
        return { method: 'Execute', statement: first('Statement').textContent, properties };
    }
    return { method: 'unknown', text };
}

const bracket = (...names) => names.map((name) => `[${name}]`).join('.');

/**
 * The members of a hierarchy, in the order a server lists them (each member before its children),
 * from the tree of `members` in the hierarchy's description.
 */
function hierarchyMembers(dimension, hierarchy) {
    const hierarchyUniqueName = bracket(dimension.name, hierarchy.name);
    const members = [];
    const visit = (name, children, levelNumber, parentUniqueName) => {
        const levelUniqueName = `${hierarchyUniqueName}.${bracket(hierarchy.levels[levelNumber])}`;
        const uniqueName = levelNumber === 0 ? `${hierarchyUniqueName}.${bracket(name)}` : `${levelUniqueName}.&${bracket(name)}`;
        const entries = Array.isArray(children) ? children.map((child) => [child, []]) : Object.entries(children ?? {});
        members.push({
            dimensionUniqueName: bracket(dimension.name), hierarchyUniqueName, levelUniqueName, levelNumber,
            name, uniqueName, caption: name, parentUniqueName, childCount: entries.length, type: levelNumber === 0 ? 2 : 1,
        });
        for (const [child, grandChildren] of entries) {
            visit(child, grandChildren, levelNumber + 1, uniqueName);
        }
    };
    const [[allName, children]] = Object.entries(hierarchy.members);
    visit(allName, children, 0, null);
    return members;
}

/** A measure as a member of the [Measures] hierarchy, for the axes of a result. */
function measureMember(uniqueName) {
    return {
        hierarchyUniqueName: '[Measures]', levelUniqueName: '[Measures].[MeasuresLevel]', levelNumber: 0,
        uniqueName, caption: uniqueName.slice('[Measures].['.length, -1), parentUniqueName: null, childCount: 0,
    };
}

/**
 * The rows of every Discover request type for `catalogs` (see `adventureWorks` in data.js), with the
 * columns igOlapXmlaDataSource reads, and the members of each cube by unique name.
 */
function schema(catalogs) {
    const rowsets = {
        DBSCHEMA_CATALOGS: [], MDSCHEMA_CUBES: [], MDSCHEMA_DIMENSIONS: [], MDSCHEMA_HIERARCHIES: [], MDSCHEMA_LEVELS: [],
        MDSCHEMA_MEASURES: [], MDSCHEMA_MEASUREGROUPS: [], MDSCHEMA_MEASUREGROUP_DIMENSIONS: [], MDSCHEMA_KPIS: [], MDSCHEMA_MEMBERS: [],
    };
    const members = new Map();
    for (const catalog of catalogs) {
        const CATALOG_NAME = catalog.name;
        rowsets.DBSCHEMA_CATALOGS.push({ CATALOG_NAME, DESCRIPTION: `The ${catalog.name} catalog.` });
        for (const cube of catalog.cubes) {
            const inCube = { CATALOG_NAME, CUBE_NAME: cube.name };
            rowsets.MDSCHEMA_CUBES.push({ ...inCube, CUBE_TYPE: 'CUBE', CUBE_CAPTION: cube.name, DESCRIPTION: null });
            for (const dimension of cube.dimensions) {
                const DIMENSION_UNIQUE_NAME = bracket(dimension.name);
                rowsets.MDSCHEMA_DIMENSIONS.push({
                    ...inCube, DIMENSION_NAME: dimension.name, DIMENSION_UNIQUE_NAME, DIMENSION_CAPTION: dimension.name,
                    DIMENSION_TYPE: dimension.type, DEFAULT_HIERARCHY: bracket(dimension.name, dimension.hierarchies[0].name),
                });
                for (const hierarchy of dimension.hierarchies) {
                    const hierarchyMemberList = hierarchyMembers(dimension, hierarchy);
                    const HIERARCHY_UNIQUE_NAME = bracket(dimension.name, hierarchy.name);
                    rowsets.MDSCHEMA_HIERARCHIES.push({
                        ...inCube, DIMENSION_UNIQUE_NAME, HIERARCHY_NAME: hierarchy.name, HIERARCHY_UNIQUE_NAME,
                        HIERARCHY_CAPTION: hierarchy.name, ALL_MEMBER: hierarchyMemberList[0].uniqueName,
                        DEFAULT_MEMBER: hierarchyMemberList[0].uniqueName, HIERARCHY_ORIGIN: hierarchy.levels.length > 2 ? 1 : 2,
                    });
                    hierarchy.levels.forEach((level, levelNumber) => rowsets.MDSCHEMA_LEVELS.push({
                        ...inCube, DIMENSION_UNIQUE_NAME, HIERARCHY_UNIQUE_NAME, LEVEL_NAME: level,
                        LEVEL_UNIQUE_NAME: `${HIERARCHY_UNIQUE_NAME}.${bracket(level)}`, LEVEL_CAPTION: level, LEVEL_NUMBER: levelNumber,
                        LEVEL_CARDINALITY: hierarchyMemberList.filter((member) => member.levelNumber === levelNumber).length,
                    }));
                    for (const member of hierarchyMemberList) {
                        members.set(member.uniqueName, member);
                        rowsets.MDSCHEMA_MEMBERS.push({
                            ...inCube, DIMENSION_UNIQUE_NAME, HIERARCHY_UNIQUE_NAME, LEVEL_UNIQUE_NAME: member.levelUniqueName,
                            LEVEL_NUMBER: member.levelNumber, MEMBER_NAME: member.name, MEMBER_UNIQUE_NAME: member.uniqueName,
                            MEMBER_TYPE: member.type, MEMBER_CAPTION: member.caption, CHILDREN_CARDINALITY: member.childCount,
                            PARENT_LEVEL: Math.max(member.levelNumber - 1, 0), PARENT_UNIQUE_NAME: member.parentUniqueName,
                        });
                    }
                }
            }
            const measures = cube.measureGroups.flatMap((group) => group.measures);
            if (measures.length) {
                // The measures are a dimension with one hierarchy and one level, as a server lists them.
                const inMeasures = { ...inCube, DIMENSION_UNIQUE_NAME: '[Measures]' };
                rowsets.MDSCHEMA_DIMENSIONS.push({
                    ...inMeasures, DIMENSION_NAME: 'Measures', DIMENSION_CAPTION: 'Measures', DIMENSION_TYPE: 2, DEFAULT_HIERARCHY: '[Measures]',
                });
                rowsets.MDSCHEMA_HIERARCHIES.push({
                    ...inMeasures, HIERARCHY_NAME: 'Measures', HIERARCHY_UNIQUE_NAME: '[Measures]', HIERARCHY_CAPTION: 'Measures',
                    DEFAULT_MEMBER: bracket('Measures', measures[0]), HIERARCHY_ORIGIN: 6,
                });
                rowsets.MDSCHEMA_LEVELS.push({
                    ...inMeasures, HIERARCHY_UNIQUE_NAME: '[Measures]', LEVEL_NAME: 'MeasuresLevel', LEVEL_UNIQUE_NAME: '[Measures].[MeasuresLevel]',
                    LEVEL_CAPTION: 'MeasuresLevel', LEVEL_NUMBER: 0, LEVEL_CARDINALITY: measures.length,
                });
            }
            for (const group of cube.measureGroups) {
                const inGroup = { ...inCube, MEASUREGROUP_NAME: group.name };
                rowsets.MDSCHEMA_MEASUREGROUPS.push({ ...inGroup, MEASUREGROUP_CAPTION: group.name });
                for (const dimensionName of group.dimensions) {
                    rowsets.MDSCHEMA_MEASUREGROUP_DIMENSIONS.push({
                        ...inGroup, DIMENSION_UNIQUE_NAME: bracket(dimensionName), MEASUREGROUP_CARDINALITY: 'MANY',
                        DIMENSION_CARDINALITY: 'ONE', DIMENSION_IS_VISIBLE: 'true', DIMENSION_IS_FACT_DIMENSION: 'false',
                    });
                }
                for (const measure of group.measures) {
                    rowsets.MDSCHEMA_MEASURES.push({
                        ...inCube, MEASURE_NAME: measure, MEASURE_UNIQUE_NAME: bracket('Measures', measure), MEASURE_CAPTION: measure,
                        MEASUREGROUP_NAME: group.name, MEASURE_AGGREGATOR: 1, DEFAULT_FORMAT_STRING: '#,#', MEASURE_DISPLAY_FOLDER: '',
                    });
                }
            }
            // A KPI's status and trend are the calculated measures `<name> Status` and `<name> Trend` a
            // server makes for it, its value and goal the measures it names or `<name> Value` and
            // `<name> Goal`. It has no weight.
            for (const kpi of cube.kpis ?? []) {
                const measure = (name) => bracket('Measures', name);
                rowsets.MDSCHEMA_KPIS.push({
                    ...inCube, MEASUREGROUP_NAME: kpi.measureGroup, KPI_NAME: kpi.name, KPI_CAPTION: kpi.name, KPI_DISPLAY_FOLDER: kpi.folder,
                    KPI_VALUE: measure(kpi.value ?? `${kpi.name} Value`), KPI_GOAL: measure(kpi.goal ?? `${kpi.name} Goal`),
                    KPI_STATUS: measure(`${kpi.name} Status`), KPI_TREND: measure(`${kpi.name} Trend`),
                    KPI_STATUS_GRAPHIC: kpi.status, KPI_TREND_GRAPHIC: kpi.trend, KPI_WEIGHT: '',
                });
            }
        }
    }
    return { rowsets, members };
}

/**
 * The rows of a Discover request: the rows of its request type with the values its restrictions
 * give. Throws for a request type or a restriction the server does not know.
 */
function discover(rowsets, { requestType, restrictions }) {
    let rows = rowsets[requestType];
    if (!rows) {
        throw new Error(`no ${requestType} rowset`);
    }
    for (const [column, value] of Object.entries(restrictions)) {
        if (rows.length && !(column in rows[0])) {
            throw new Error(`no ${column} restriction for ${requestType}`);
        }
        rows = rows.filter((row) => String(row[column]) === value);
    }
    return rows;
}

/** The default measure of a cube of the rowsets, as a list for the slicer axis; none without measures. */
function defaultMeasure(rowsets, cube) {
    const measures = rowsets.MDSCHEMA_HIERARCHIES.find((row) => row.CUBE_NAME === cube && row.HIERARCHY_UNIQUE_NAME === '[Measures]');
    return measures ? [measures.DEFAULT_MEMBER] : [];
}

/**
 * The Execute response of a result `{ columns, rows, cells }` (see `xmlaServer`) of the members of a
 * schema, with a slicer axis with the members `slicer`.
 */
function resultResponse(members, { columns, rows, cells = [] }, slicer) {
    const member = (uniqueName) => {
        const found = uniqueName.startsWith('[Measures].') ? measureMember(uniqueName) : members.get(uniqueName);
        if (!found) {
            throw new Error(`no member ${uniqueName}`);
        }
        return found;
    };
    const axes = [columns, rows].filter(Boolean).map((tuples, index) => ({ name: `Axis${index}`, tuples }));
    axes.push({ name: 'SlicerAxis', tuples: [slicer] });
    return executeResponse({
        axes: axes.map(({ name, tuples }) => ({ name, tuples: tuples.map((tuple) => tuple.map(member)) })),
        cells: cells.flat(),
    });
}

/**
 * Serves igOlapXmlaDataSource at `url` (`/xmla`) for the catalogs `catalogs` (by default
 * `adventureWorks()`), until the end of the test.
 *
 * `execute` maps MDX statements (build them with `mdx`) to their results: `{ columns, rows, cells }`,
 * the tuples of the columns and rows axes as arrays of member unique names (measures included), and
 * the cells, row after row (null for an empty cell; see `executeResponse`). Each result also has a
 * slicer axis with the members of the statement's WHERE clause, or the cube's default measure.
 * `answer`, when given, answers a request before the server does: it gets the request as the
 * server records it and the Request itself, and returns a response or nothing.
 *
 * Returns the server: `requests` lists every request as `parseRequest` reads it, with the
 * `credentials` mode of the Request (`include` when the XHR was sent with credentials) and its
 * `headers` (names in lower case); `unexpected` lists the ones it could not answer, `discovers()`
 * the Discover requests as `'TYPE restriction=value …'` and `statements()` the statements of the
 * Execute requests.
 */
export async function xmlaServer({ catalogs = adventureWorks(), execute = {}, answer, url = '/xmla' } = {}) {
    const { rowsets, members } = schema(catalogs);
    const server = {
        requests: [],
        unexpected: [],
        discovers() {
            return this.requests.filter((request) => request.method === 'Discover').map(({ requestType, restrictions }) =>
                [requestType, ...Object.entries(restrictions).map(([key, value]) => `${key}=${value}`)].join(' '));
        },
        statements() {
            return this.requests.filter((request) => request.method === 'Execute').map((request) => request.statement);
        },
    };
    // The members of the WHERE clause, or the default measure of the cube, as a server sends them.
    const slicer = (statement) => {
        const where = /\nWHERE \((.*)\)$/.exec(statement);
        return where ? where[1].split(/,\s*/) : defaultMeasure(rowsets, /FROM \[([^\]]+)\]/.exec(statement)?.[1]);
    };
    const respond = (request) => {
        if (request.method === 'Discover') {
            return discoverResponse(discover(rowsets, request));
        }
        const result = request.method === 'Execute' && execute[request.statement];
        if (!result) {
            throw new Error('no result for this request');
        }
        return resultResponse(members, result, slicer(request.statement));
    };
    await fakeRemote(http.post(url, async ({ request }) => {
        const asked = parseRequest(await request.text());
        const xmla = { ...asked, credentials: request.credentials, headers: Object.fromEntries(request.headers) };
        server.requests.push(xmla);
        const answered = answer?.(xmla, request);
        if (answered) {
            return answered;
        }
        try {
            return xmlResponse(respond(xmla));
        } catch (error) {
            // A fault, not an HTTP error: the data source fails with its text.
            server.unexpected.push(xmla);
            return xmlResponse(soapFault(`The fake XMLA server cannot answer ${JSON.stringify(asked)}: ${error.message}`));
        }
    }));
    return server;
}

/**
 * A result ($.ig.OlapResult) of the members of `catalogs` (by default `adventureWorks()`) as
 * igOlapXmlaDataSource reads one from a server: `{ columns, rows, cells }`, as `xmlaServer` takes a
 * result, is written as an Execute response with the default measure of `cube` on the slicer axis,
 * and read with the data source's serializer ($.ig.ResultXmlTypeSerializer). For the specs of
 * $.ig.OlapResultView and $.ig.OlapTableView, which take a result without a server.
 */
export function xmlaResult(result, { catalogs = adventureWorks(), cube = CUBE } = {}) {
    const $ = window.jQuery;
    const { rowsets, members } = schema(catalogs);
    const name = (localName, namespace) => $.ig.XName.prototype.get(localName, namespace);
    const root = $.ig.XDocument.prototype.parse(resultResponse(members, result, defaultMeasure(rowsets, cube)))
        .element(name('Envelope', SOAP)).element(name('Body', SOAP)).element(name('ExecuteResponse', XMLA))
        .element(name('return', XMLA)).element(name('root', MDDATASET));
    return new $.ig.ResultXmlTypeSerializer().deserialize(root);
}

/** A set of members as igOlapXmlaDataSource writes it in a statement: `{a,\nb}`. */
export function set(...uniqueNames) {
    return `{${uniqueNames.join(',\n')}}`;
}

/** The cross join of two sets as igOlapXmlaDataSource writes it in a statement. */
export function crossJoin(first, second) {
    return `CrossJoin(\n${first},\n${second})`;
}

/**
 * An MDX statement as igOlapXmlaDataSource builds it: the sets on the columns and the rows (`set`,
 * `crossJoin`, or as the data source writes them), the cube and the measures of the WHERE clause.
 * `subselect` holds the sets of the members the axes are restricted to, as the data source sends
 * them for the members given with a hierarchy in its `columns` and `rows` options.
 */
export function mdx({ columns, rows, cube = 'Adventure Works', where, subselect }) {
    const axis = (definition, name) => `NON EMPTY\n${definition}\nDIMENSION PROPERTIES\nCHILDREN_CARDINALITY\n,PARENT_UNIQUE_NAME\nON ${name}`;
    const axes = [columns && axis(columns, 'COLUMNS'), rows && axis(rows, 'ROWS')].filter(Boolean).join(',\n');
    const restrictions = subselect && [subselect.columns && `${subselect.columns} ON COLUMNS`, subselect.rows && `${subselect.rows} ON ROWS`]
        .filter(Boolean).join('\n, ');
    const from = subselect ? `FROM\n(\nSELECT\n${restrictions}\nFROM [${cube}]\n)` : `FROM [${cube}]`;
    return `SELECT\n${axes}\n${from}${where ? `\nWHERE (${[where].flat().join(', ')})` : ''}`;
}

