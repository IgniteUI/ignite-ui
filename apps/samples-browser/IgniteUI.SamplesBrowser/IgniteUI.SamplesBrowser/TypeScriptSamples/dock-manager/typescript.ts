  /// <reference path="../../js/typings/jquery.d.ts" />
    /// <reference path="../../js/typings/jqueryui.d.ts" />

import { defineCustomElements } from '../../igniteui/js/igniteui-dockmanager/loader/index';
import { IgcDockManagerComponent, IgcDockManagerPaneType, IgcSplitPaneOrientation } from '../../igniteui/js/igniteui-dockmanager/dist/types/components/dockmanager/dockmanager.public-interfaces';

defineCustomElements();

var dock = document.getElementById("dockmanager") as IgcDockManagerComponent;
dock.layout = {
    rootPane: {
        type: IgcDockManagerPaneType.splitPane,
        orientation: IgcSplitPaneOrientation.horizontal,
        panes: [
            {
                type: IgcDockManagerPaneType.contentPane,
                contentId: 'content1',
                header: 'Pane 1'
            }
        ]
    }
};