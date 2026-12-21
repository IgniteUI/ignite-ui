// The igGrid Knockout binding's bridge (igGridKnockoutBridge, on the grid's <table>) when it or the
// grid is destroyed: it leaves none of the handlers it bound on the table.
import { describe, expect, it } from 'vitest';
import { bindGrid, loadKnockoutGrid } from '../knockout.js';
import { peopleColumns, peopleViewModel } from './data.js';

const { $ } = await loadKnockoutGrid();

/** A grid bound to the people of `peopleViewModel`, and its bridge. */
async function boundGrid() {
    const model = { ...peopleViewModel(), columns: peopleColumns() };
    const $grid = await bindGrid(model, "{ dataSource: data, primaryKey: 'ID', autoGenerateColumns: false, columns: columns }");
    return { $grid, bridge: $grid.data('igGridKnockoutBridge') };
}

/** The types of the events whose handlers on the table are the bridge's. */
function bridgeHandlers($grid, bridge) {
    const own = [bridge._rebindCellsHandler, bridge._gridRenderingHandler, bridge._gridRenderedHandler];
    return Object.entries($._data($grid[0], 'events') ?? {})
        .flatMap(([type, handlers]) => handlers.filter(({ handler }) => own.includes(handler)).map(() => type));
}

describe('igGridKnockoutBridge destroy', () => {
    // IgniteUI/igniteui-jquery#245: destroy left the handler of iggridcolumnfixingcolumnfixed, which kept the destroyed bridge in memory.
    it('leaves none of its handlers on the table when it is destroyed', async () => {
        const { $grid, bridge } = await boundGrid();
        expect(bridgeHandlers($grid, bridge), 'handlers before destroy').toContain('iggridcolumnfixingcolumnfixed');

        $grid.igGridKnockoutBridge('destroy');

        expect(bridgeHandlers($grid, bridge), 'handlers after destroy').toEqual([]);
    });

    // IgniteUI/igniteui-jquery#245: the bridge outlived the grid, with its handlers on the table and the destroyed grid as its parent.
    it('is destroyed with the grid', async () => {
        const { $grid, bridge } = await boundGrid();

        $grid.igGrid('destroy');

        expect($grid.data('igGridKnockoutBridge'), 'the bridge').toBeUndefined();
        expect(bridgeHandlers($grid, bridge), 'its handlers').toEqual([]);
    });
});
