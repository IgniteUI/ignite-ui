// works locally only.
// the Knockout data source should be able to 
// what about mapping from columns to schema ? 
(function ($) {

    $.ig.KnockoutDataSource = $.ig.KnockoutDataSource || $.ig.DataSource.extend({
        init: function (options) {
            // subscribe to notifications, we always assume the DataSource is an observableArray. 
            // think of ways to avoid serialization/deserialization of the data & any duplicate data
            this.kods = options.dataSource();
            options.dataSource = ko.mapping.toJS(options.dataSource);
            this._super(options);
            return this;
        },
        // overwrite setting the cell value (and committing the transaction , respectively
        setCellValue: function (rowId, colId, val, autoCommit) {
            // commit to the KO observable
            // check if we have a primary key defined
            if (this.settings.primaryKey) {
                // we need to find it (that is  - map the primary key value to the row index
                for (var i = 0; i < this.kods.length; i++) {
                    if (this.kods[i][this.settings.primaryKey]() === rowId) {
                        this.kods[i][colId](val);
                        break;
                    }
                }
            } else {
                this.kods[rowId][colId](val);
            }
            this._super(rowId, colId, val, autoCommit);
        }
    });
} (jQuery));