sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Sorter"
], (Controller, Sorter) => {
    "use strict";

    return Controller.extend("zserviceorderlist.controller.ListReport", {

        onInit() {
            this.getView().addStyleClass(this.getOwnerComponent().getContentDensityClass());
        },

        /**
         * Keeps the collapsed-header text ("Filtered By: ...") in sync, like a FE List Report.
         */
        onAssignedFiltersChanged() {
            const oFilterBar = this.byId("smartFilterBar");
            const oSnapped = this.byId("filterSummarySnapped");
            if (oFilterBar && oSnapped) {
                oSnapped.setText(oFilterBar.retrieveFiltersWithValuesAsText());
            }
        },

        /**
         * Called before every table (re)binding: Go, sort/filter/group change in settings, variant switch.
         */
        onBeforeRebindTable(oEvent) {
            const mBindingParams = oEvent.getParameter("bindingParams");

            // Popped-in columns (Show Details) as "Label: value" on one line, like FE
            this._setInlinePopin();

            // Default sort (same as UI.PresentationVariant in FE): newest postings first,
            // only if the user / variant has not chosen a sort order.
            if (!mBindingParams.sorter || mBindingParams.sorter.length === 0) {
                mBindingParams.sorter = [new Sorter("PostingDate", true)];
            }

            // One row per execution service employee: keep the rows of an order item together and
            // in sequence order (the row with the quantity first), whatever the user sorts by.
            const aSortPaths = mBindingParams.sorter.map((oSorter) => oSorter.sPath);
            ["ServiceOrder", "ServiceOrderItem", "ExecEmployeeSeq"].forEach((sPath) => {
                if (!aSortPaths.includes(sPath)) {
                    mBindingParams.sorter.push(new Sorter(sPath, false));
                }
            });
        },

        /**
         * Smart Table creates its columns itself (also when columns are added via Settings),
         * so the pop-in display is set on every rebind.
         */
        _setInlinePopin() {
            const oTable = this.byId("responsiveTable");
            oTable?.getColumns().forEach((oColumn) => {
                if (oColumn.getPopinDisplay() !== "Inline") {
                    oColumn.setPopinDisplay("Inline");
                }
            });
        },

        /**
         * Export to spreadsheet: file / sheet name.
         */
        onBeforeExport(oEvent) {
            const oSettings = oEvent.getParameter("exportSettings");
            const oBundle = this.getView().getModel("i18n").getResourceBundle();
            oSettings.fileName = oBundle.getText("exportFileName");
            if (oSettings.workbook) {
                oSettings.workbook.context = Object.assign({}, oSettings.workbook.context, {
                    sheetName: oBundle.getText("tableTitle"),
                    title: oBundle.getText("appTitle")
                });
            }
        }
    });
});
