// Helpers of the $.ig.DataSource specs. The data source has no UI: specs load it with
//
//   const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });
//
// (which brings infragistics.util, infragistics.util.jquery and their localization files) and test
// the objects it defines ($.ig.DataSource, $.ig.RemoteDataSource, $.ig.TreeHierarchicalDataSource, …)
// directly. Test data is in data.js.

/**
 * Binds `dataSource` and resolves with it once its callback reports the data is there: at once for
 * local data, after the response for remote data. Rejects with the message the callback reports for
 * a failed request. The callback it gives `dataBind` is called instead of the `callback` option, so
 * a spec of that option binds by itself.
 */
export function dataBound(dataSource) {
    return new Promise((resolve, reject) => {
        dataSource.dataBind((success, error) => (success ? resolve(dataSource) : reject(new Error(error))));
    });
}

/** The values of `field` in the records of the data source's view, in their order. */
export function values(dataSource, field) {
    return dataSource.dataView().map((record) => record[field]);
}
