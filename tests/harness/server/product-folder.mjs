// Serves the product laid out the way the shipped package has it, as one `js/` and one `css/` folder,
// for code that builds its URLs from those folders: the Infragistics loader ($.ig.loader) asks for
// `<scriptPath>/modules/<file>.js`, `<scriptPath>/modules/i18n/…` and `<cssPath>/structure/…`.
//
// A request under PRODUCT_FOLDER is redirected to the file it stands for, which the raw file server
// (plugin.mjs) then serves. Scripts come from the three sources with loadIgnite's precedence
// (`scriptIndex` in sources.mjs), matched without regard to case like AMD dependencies; a script in
// none of them is a 404. Style sheets come from the open-source `css/`. V8 coverage keeps the URL
// under PRODUCT_FOLDER, so what runs from there does not count towards the coverage of Source/ClientUI.
//
//   /product/js/modules/infragistics.ui.grid.framework.js → /Source/ClientUI/js/modules/…
//   /product/css/themes/infragistics/infragistics.theme.css → /node_modules/ignite-ui/src/css/themes/…
import { SOURCES, scriptIndex } from './sources.mjs';

/** The URL of the virtual product folder, which holds `js/` and `css/`. */
export const PRODUCT_FOLDER = '/product';

const CSS_DIR = `${SOURCES.find(({ name }) => name === 'oss').dir}/css`;
const PATTERN = new RegExp(`^${PRODUCT_FOLDER}/(js|css)/(.+)$`);

/** Connect middleware: redirects `/product/js/…` and `/product/css/…` to the files they stand for. */
export function serveProductFolder(request, response, next) {
    const { pathname } = new URL(request.url, 'http://localhost');
    const [, folder, file] = pathname.match(PATTERN) ?? [];
    if (!folder) {
        next();
        return;
    }
    const target = folder === 'css'
        ? `${CSS_DIR}/${file}`
        : /\.js$/i.test(file) && scriptIndex().get(file.slice(0, -3).toLowerCase())?.file;
    if (target) {
        response.writeHead(302, { Location: `/${target}` });
    } else {
        response.statusCode = 404;
    }
    response.end();
}
