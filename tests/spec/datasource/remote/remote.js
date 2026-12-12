// Data, fake services and helpers of the remote data source specs ($.ig.RemoteDataSource, and
// $.ig.DataSource bound to a URL).
//
// The old QUnit page inlined a WCF service's 77 products four times over (bare and wrapped, JSON and
// XML, 15 to 27 KB each); these build the same shapes from a few Northwind products.
import { onTestFinished } from 'vitest';
import { fakeRemote, http, HttpResponse } from '#harness';
import { products as northwindProducts } from '../../../data/northwind.js';

/**
 * What a request carried: its method, its path and its query parameters as an object, decoded, in
 * their order, without the `_` that jQuery adds for the data source's `cache: false`; `cacheBuster`
 * says whether that was there.
 */
function sent(request) {
    const url = new URL(request.url);
    const params = [...url.searchParams];
    return {
        method: request.method,
        path: url.pathname,
        query: Object.fromEntries(params.filter(([name]) => name !== '_')),
        cacheBuster: params.some(([name]) => name === '_'),
    };
}

/**
 * Answers every request to `path` (any method) with what `respond(request)` returns. Returns the
 * requests it was sent, in their order, as `{ method, path, query, cacheBuster }`.
 */
export async function remoteService(path, respond) {
    const requests = [];
    await fakeRemote(http.all(path, ({ request }) => {
        requests.push(sent(request));
        return respond(request);
    }));
    return requests;
}

/** The method, path and query of each request, to compare what was asked for. */
export function asked(requests) {
    return requests.map(({ method, path, query }) => ({ method, path, query }));
}

/**
 * The first `count` Northwind products of tests/data (up to 25) the way a WCF service's
 * DataContractSerializer writes them: Chai, Chang, Aniseed Syrup, Chef Anton's Cajun Seasoning,
 * Chef Anton's Gumbo Mix (discontinued, 21.35) and so on, with their fields in alphabetical order.
 */
export function wcfProducts(count = 5) {
    return northwindProducts().slice(0, count).map((product) => ({
        CategoryID: product.CategoryID,
        Discontinued: product.Discontinued,
        ProductID: product.ID,
        ProductName: product.ProductName,
        QuantityPerUnit: product.QuantityPerUnit,
        SupplierID: product.SupplierID,
        UnitPrice: product.UnitPrice,
        UnitsInOrder: product.UnitsOnOrder,
        UnitsInStock: product.UnitsInStock,
    }));
}

/**
 * Schema fields for wcfProducts(), JSON or XML (each field has the XPath of its element): the ID and
 * the price numbers, the name a string, the discontinued flag a boolean.
 */
export function productFields() {
    return [
        { name: 'ProductID', xpath: 'ProductID', type: 'number' },
        { name: 'ProductName', xpath: 'ProductName', type: 'string' },
        { name: 'UnitPrice', xpath: 'UnitPrice', type: 'number' },
        { name: 'Discontinued', xpath: 'Discontinued', type: 'boolean' },
    ];
}

/** The records productFields() make of `products` (wcfProducts() by default). */
export function productRecords(products = wcfProducts()) {
    return products.map(({ ProductID, ProductName, UnitPrice, Discontinued }) => ({ ProductID, ProductName, UnitPrice, Discontinued }));
}

const escapeXml = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// A decimal the way DataContractSerializer writes it (18.0000), anything else as text.
const xmlValue = (name, value) => (name === 'UnitPrice' ? value.toFixed(4) : escapeXml(value));

/** `products` as `<Product>` elements, their names with `prefix` (a namespace prefix such as `a:`). */
function productElements(products, prefix = '') {
    return products.map((product) => `<${prefix}Product>` +
        Object.entries(product).map(([name, value]) => `<${prefix}${name}>${xmlValue(name, value)}</${prefix}${name}>`).join('') +
        `</${prefix}Product>`).join('');
}

const CONTRACT_NAMESPACES = 'xmlns:i="http://www.w3.org/2001/XMLSchema-instance"';

/**
 * XML text of a WCF operation with the bare body style: `<ArrayOfProduct>` in the data contract's
 * default namespace, one `<Product>` per product.
 */
export function wcfXmlBare(products = wcfProducts()) {
    return `<ArrayOfProduct xmlns="http://schemas.datacontract.org/2004/07/" ${CONTRACT_NAMESPACES}>` +
        `${productElements(products)}</ArrayOfProduct>`;
}

/**
 * XML text of a WCF operation with the wrapped body style: the response and result elements of the
 * operation, GetProducts, in the service's namespace, around `<a:Product>` elements in the data
 * contract's namespace (prefix `a`). `outParameters`, XML text, follows the result element, as the
 * out parameters of the operation do.
 */
export function wcfXmlWrapped(products = wcfProducts(), outParameters = '') {
    return '<GetProductsResponse xmlns="http://tempuri.org/">' +
        `<GetProductsResult xmlns:a="http://schemas.datacontract.org/2004/07/" ${CONTRACT_NAMESPACES}>` +
        `${productElements(products, 'a:')}</GetProductsResult>${outParameters}</GetProductsResponse>`;
}

/** An XML response with `xml` as its body and `contentType` (WCF's by default). */
export function xmlResponse(xml, contentType = 'application/xml; charset=utf-8') {
    return new HttpResponse(xml, { headers: { 'Content-Type': contentType } });
}

/**
 * Collects the errors thrown outside the test until it ends (an exception in jQuery's handler of a
 * response, a rejected promise nobody handles) into the array it returns, so that a test can assert
 * on them instead of Vitest reporting them as unhandled errors of the whole file. After
 * ../mashup/mashup.js (pull request #2381), which is not on this branch.
 */
export function collectUncaughtErrors() {
    const errors = [];
    const onError = (event) => {
        errors.push(event.error ?? event.message);
        event.preventDefault();
    };
    const onRejection = (event) => {
        errors.push(event.reason);
        event.preventDefault();
    };
    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onRejection);
    onTestFinished(() => {
        window.removeEventListener('error', onError);
        window.removeEventListener('unhandledrejection', onRejection);
    });
    return errors;
}
