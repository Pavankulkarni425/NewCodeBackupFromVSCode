# Service Orders – freestyle SAPUI5 list report (OData V2)

A freestyle app that looks and behaves like a Fiori Elements List Report. It is built from the
same Smart Controls (`sap.ui.comp`) that Fiori Elements V2 uses under the hood:

| FE feature | Control / setting |
|---|---|
| Page variants (Standard, Save As, Manage, Execute on Select, Set as Default) | `SmartVariantManagement` in the `DynamicPageTitle` |
| Filter bar with Go / Clear / Restore / **Adapt Filters (n)** | `SmartFilterBar` (`useToolbar=false`) |
| Collapsible and pinnable header, "n filters active" when collapsed | `sap.f.DynamicPage` + `assignedFiltersChanged` |
| Dynamic dates on Posting Date (Today, Last 7 Days, ...) | `useDateRangeType` / `DateRangeType` |
| Table settings: columns, sort, filter, group | `SmartTable` personalisation |
| Export to spreadsheet (and "Export As...") | `useExportToExcel`, `sap.ui.export` |
| Copy, full screen, row count in the title | `SmartTable` standard toolbar |
| Responsive table (FE default): 20 rows + "More", sticky headers, pop-in on small screens | `tableType="ResponsiveTable"`, `autoPopinMode`, `UI.Importance` |
| Value helps and dropdowns, "Description (Code)" texts | `Common.ValueList`, `Common.Text` annotations |

## Field mapping (from the requirement sheet)

| Sheet column | Implemented by |
|---|---|
| Selection = X | property is filterable (no `sap:filterable="false"`), so it is available in *Adapt Filters* |
| Default Selection Field = X | `UI.SelectionFields`, so it is visible in the filter bar initially |
| Result List = X | available in the table. 10 key columns are in `UI.LineItem` (visible at start); the rest can be added via table **Settings → Columns** |

The service is item-based: **one row = one service order item per execution service employee**, with the header fields flattened onto it.

### Multiple execution service employees (backend rules)

| Order | Item | ExecEmployeeSeq | Execution Service Employee | Quantity | Unit |
|---|---|---|---|---|---|
| 80000091 | 10 | 001 | Heiko Hess | 2 | HR |
| 80000091 | 10 | 002 | Heinrich von Bestenbostel | *(null)* | HR |
| 80000092 | 10 | 001 | *(empty)* | 2 | HR |

- Key = `ServiceOrder` + `ServiceOrderItem` + `ExecEmployeeSeq` (001, 002, ...). An item without an execution employee gets one row with `001` and an empty employee.
- `Quantity` is filled only in row `001` and is **null** in the others, so totals and the export are not doubled. `Unit` stays filled.
- Build the rows **before** applying `$orderby`, `$skip`/`$top` and the count, so paging and the row count are correct.
- `ExecutionServiceEmployeeName` is the employee's name; the table shows only the name (`Common.Text`, `TextOnly`).
- The app always adds `ServiceOrder, ServiceOrderItem, ExecEmployeeSeq` as tie-breakers to the sort order, so the quantity row stays first within an order item.

## Files

- `webapp/view/ListReport.view.xml` – page layout and Smart Controls
- `webapp/controller/ListReport.controller.js` – default sort, export file name, collapsed-header filter text
- `webapp/annotations/annotation.xml` – labels, selection fields, line item, value helps (local annotations)
- `webapp/localService/mainService/` – metadata and mock data for offline testing

## Run

```bash
npm install
npm run start-mock   # local mock OData V2 server, no backend needed
npm start            # against the real backend (set the backend url/client in ui5.yaml first)
```

## Connecting the real backend

1. Create the OData V2 service (SEGW, or a CDS view with `@OData.publish: true`) with entity set
   `ServiceOrderItemSet`. Easiest: use the property names in `localService/mainService/metadata.xml`.
   If your names differ, replace them in `annotation.xml`, `ListReport.controller.js`
   (sort fields) and the view (`requestAtLeastFields`, `ControlConfiguration key`).
2. Set the service URL in `manifest.json` (`sap.app/dataSources/mainService/uri`), and update the
   `edmx:Reference` URI and namespace (`ZSERVICE_ORDER_SRV`) in `annotation.xml`.
3. Non-selection fields must be `sap:filterable="false"` in the backend, the `*Text` fields need
   `$select` support, and `$inlinecount` must be supported (for the row count).
4. Value-help entity sets (`*VHSet`) must exist in the service, or point the `CollectionPath`
   of the `Common.ValueList` annotations to your own sets.
5. Replace `localService/mainService/metadata.xml` with the real `$metadata`.

Variants are stored in the browser's local storage when running standalone (`index.html`), and in the
layered repository (LREP) when the app is deployed and started from the Fiori Launchpad.
