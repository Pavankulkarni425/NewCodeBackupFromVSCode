sap.ui.define(
    [
      "sap/ui/core/mvc/Controller",
      "sap/ui/model/BindingMode",
      "sap/ui/model/json/JSONModel",
      "sap/viz/ui5/controls/common/feeds/FeedItem",
      "sap/viz/ui5/data/FlattenedDataset",
      "sap/viz/ui5/format/ChartFormatter",
      "sap/viz/ui5/api/env/Format",
      "sap/ui/export/library",
      "sap/ui/export/Spreadsheet",
    ],
    function (
      Controller,
      BindingMode,
      JSONModel,
      FeedItem,
      FlattenedDataset,
      ChartFormatter,
      Format,
      exportLibrary, Spreadsheet,
    ) {
      "use strict";
      const EdmType = exportLibrary.EdmType;
    return Controller.extend("com.kuka.fiori.ydemokapaplanning.controller.View1", {
        onInit: function (evt) {
            // Sample data
            var oData = {
              FilterSelctionData: {
                "Date":new Date(),
                "ResourceDecription":""
              },
              PlanningVersionList: [
                { Key: "0", Text: "000" },
                { Key: "1", Text: "001" },
                { Key: "2", Text: "002" },
                { Key: "3", Text: "003" },
                { Key: "4", Text: "004" },
              ],
              ResourceList: [
                { Key: "0", Text: "W58720001_0001_001", Description:"Resorce Name 1" },
                { Key: "1", Text: "W58720001_0001_002", Description:"Resorce Name 2" },
              ],
              TimePeriod: [
                { Key: "D", Text: "Day" },
                { Key: "W", Text: "Week" },
                { Key: "M", Text: "Month" },
                { Key: "Y", Text: "Year" },
              ],
              TimeProfile: [
                { Key: "1", Text: "0+6" },
                { Key: "2", Text: "0+12" },
                { Key: "3", Text: "0+36" },
                { Key: "4", Text: "0+64" },
              ],
              ResGroupList: [
                { Key: "", Text: "" },
              ],
  
              milk: [
                {
                  Week: "Week 1",
                  Capacity: 58,
                  Planned_Orders: 58,
                  Open_Forecast: 0,
                },
                {
                  Week: "Week 2",
                  Capacity: 55,
                  Planned_Orders: 55,
                  Open_Forecast: 0,
                },
                {
                  Week: "Week 3",
                  Capacity: 52,
                  Planned_Orders: 52,
                  Open_Forecast: 0,
                },
                {
                  Week: "Week 4",
                  Capacity: 55,
                  Planned_Orders: 31,
                  Open_Forecast: 24,
                },
                {
                  Week: "Week 5",
                  Capacity: 58,
                  Planned_Orders: 28,
                  Open_Forecast: 30,
                },
                {
                  Week: "Week 6",
                  Capacity: 50,
                  Planned_Orders: 25,
                  Open_Forecast: 25,
                },
                {
                  Week: "Week 7",
                  Capacity: 50,
                  Planned_Orders: 20,
                  Open_Forecast: 30,
                },
                {
                  Week: "Week 8",
                  Capacity: 60,
                  Planned_Orders: 18,
                  Open_Forecast: 42,
                },
                {
                  Week: "Week 9",
                  Capacity: 60,
                  Planned_Orders: 15,
                  Open_Forecast: 63,
                },
                {
                  Week: "Week 10",
                  Capacity: 55,
                  Planned_Orders: 11,
                  Open_Forecast: 44,
                },
                {
                  Week: "Week 11",
                  Capacity: 53,
                  Planned_Orders: 9,
                  Open_Forecast: 44,
                },
                {
                  Week: "Week 12",
                  Capacity: 60,
                  Planned_Orders: 5,
                  Open_Forecast: 55,
                },
              ],
  
              DynamicColGen: [
                { Name: "Week 1", Visible: true },
                { Name: "Week 2", Visible: true },
                { Name: "Week 3", Visible: true },
                { Name: "Week 4", Visible: true },
                { Name: "Week 5", Visible: true },
                { Name: "Week 6", Visible: true },
                { Name: "Week 7", Visible: true },
                { Name: "Week 8", Visible: true },
                { Name: "Week 9", Visible: true },
                { Name: "Week 10", Visible: true },
                { Name: "Week 11", Visible: true },
                { Name: "Week 12", Visible: true },
              ],
  
              aTableData: [
                {
                  Period: "Capacity (h)",
                  Backlog:"",
                  Col1: "57",
                  Col2: "54",
                  Col3: "51",
                  Col4: "55",
                  Col5: "58",
                  Col6: "51",
                  Col7: "51",
                  Col8: "60",
                  Col9: "60",
                  Col10: "55",
                  Col11: "53",
                  Col12: "60",
                },
                {
                  Period: "Planned Orders (h)",
                  Backlog:"",
                  Col1: "57",
                  Col2: "54",
                  Col3: "51",
                  Col4: "30",
                  Col5: "28",
                  Col6: "25",
                  Col7: "20",
                  Col8: "18",
                  Col9: "14",
                  Col10: "11",
                  Col11: "8",
                  Col12: "3",
                },
                {
                  Period: "Open Forecast (h)",
                  Backlog:"",
                  Col1: "0",
                  Col2: "0",
                  Col3: "0",
                  Col4: "25",
                  Col5: "30",
                  Col6: "26",
                  Col7: "31",
                  Col8: "42",
                  Col9: "65",
                  Col10: "44",
                  Col11: "45",
                  Col12: "57",
                },
                {
                  Period: "Available (h)",
                  Backlog:"",
                  Col1: "0",
                  Col2: "0",
                  Col3: "0",
                  Col4: "0",
                  Col5: "0",
                  Col6: "0",
                  Col7: "0",
                  Col8: "0",
                  Col9: "-19",
                  Col10: "0",
                  Col11: "0",
                  Col12: "0",
                },
                {
                  Period: "Utilization %",
                  Backlog:"",
                  Col1: "100",
                  Col2: "100",
                  Col3: "100",
                  Col4: "100",
                  Col5: "100",
                  Col6: "100",
                  Col7: "100",
                  Col8: "100",
                  Col9: "-132",
                  Col10: "100",
                  Col11: "100",
                  Col12: "100",
                },
                {
                  Period: "Capacity (pcs)",
                  Backlog:"",
                  Col1: "201",
                  Col2: "191",
                  Col3: "180",
                  Col4: "194",
                  Col5: "205",
                  Col6: "180",
                  Col7: "180",
                  Col8: "212",
                  Col9: "212",
                  Col10: "194",
                  Col11: "187",
                  Col12: "212",
                },
                {
                  Period: "Planned Orders (pcs)",
                  Backlog:"",
                  Col1: "201",
                  Col2: "191",
                  Col3: "180",
                  Col4: "106",
                  Col5: "99",
                  Col6: "88",
                  Col7: "71",
                  Col8: "64",
                  Col9: "49",
                  Col10: "39",
                  Col11: "28",
                  Col12: "11",
                },
                {
                  Period: "Open Forecast (pcs)",
                  Backlog:"",
                  Col1: "0",
                  Col2: "0",
                  Col3: "0",
                  Col4: "88",
                  Col5: "106",
                  Col6: "92",
                  Col7: "109",
                  Col8: "148",
                  Col9: "229",
                  Col10: "115",
                  Col11: "159",
                  Col12: "201",
                },
                {
                  Period: "Available Commulative Capacity",
                  Backlog:"",
                  Col1: "0",
                  Col2: "0",
                  Col3: "0",
                  Col4: "88",
                  Col5: "106",
                  Col6: "92",
                  Col7: "109",
                  Col8: "148",
                  Col9: "229",
                  Col10: "115",
                  Col11: "159",
                  Col12: "201",
                },
              ],
            };
            var oModel = new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(oModel, "oModelData");
  
            Format.numericFormatter(ChartFormatter.getInstance());
            var formatPattern = ChartFormatter.DefaultPattern; // set explored app's demo model on this sample
  
            var oVizFrame = (this.oVizFrame = this.getView().byId("idVizFrame"));
  
            oVizFrame.setVizProperties({
              plotArea: {
                colorPalette: ["#6495ED", "#556B2F", "#FFD700"], // Blue and Red
                dataLabel: {
                  formatString: formatPattern.SHORTFLOAT_MFD2,
                  visible: false,
                },
                dataShape: {
                  primaryAxis: ["line", "bar", "bar"],
                },
              },
              valueAxis: {
                label: {
                  formatString: formatPattern.SHORTFLOAT,
                },
                title: {
                  visible: false,
                },
              },
              categoryAxis: {
                title: {
                  visible: false,
                },
              },
              title: {
                visible: false,
              },
              legendGroup: {
                layout: {
                  position: "bottom",   // Bottom of the chart
                  alignment: "center"   // Centered horizontally
                }              
            },
            legend: {
                visible: true
            },
            interval: {
              fixedRange: true,
              max: 100,      // maximum value on Y-axis
              min: 0,       // minimum value on Y-axis
              step: 10      // interval steps (change this for the red-marked gap)
          }
            });
            this.oVizFrame.setVizType("stacked_combination");
            this.oVizFrame.removeAllFeeds();
            
            var feedValueAxis = new FeedItem({
              uid: "valueAxis",
              type: "Measure",
              values: ["Capacity (h)","Open Forecast (h)","Planned Orders (h)"],
            });
            var feedCategoryAxis = new FeedItem({
              uid: "categoryAxis",
              type: "Dimension",
              values: ["Week"],
            });
            this.oVizFrame.addFeed(feedValueAxis);
            this.oVizFrame.addFeed(feedCategoryAxis);
  
            // var oPopOver = this.getView().byId("idPopOver");
            // oPopOver.connect(oVizFrame.getVizUid());
            // oPopOver.setFormatString(formatPattern.STANDARDFLOAT);
  
            this.uiTableGenerat();
          },
          uiTableGenerat: function () {
            var oTable = this.byId("idTable"); // assuming XML has id="idTable"
            var oModel = this.getView().getModel("oModelData"); //;
            var oModelData = oModel.getData();
  
            var oTableModel = new sap.ui.model.json.JSONModel();
            oTableModel.setData({ results: oModelData.aTableData });
            oTable.setModel(oTableModel);
            oTable.bindRows("/results");
            oTable.setVisibleRowCount(9);
            oTable.setFixedColumnCount(1);
  
            //first col is fixed
            oTable.addColumn(
              new sap.ui.table.Column({
                width: "10rem",
                label: new sap.m.Label({ text: "Period" }),
                template: new sap.m.Text({ text: "{Period}" }),
                sortProperty: "{Period}",
                filterProperty: "{Period}",
              }) 
            );
            oTable.addColumn(
              new sap.ui.table.Column({
                width: "7rem",
                label: new sap.m.Label({ text: "Backlog" }),
                template: new sap.m.Text({ text: "{Backlog}" }),
                sortProperty: "{Backlog}",
                filterProperty: "{Backlog}",
              })
            );
  
            var aData = oModelData.DynamicColGen;
            for (var i = 0; i <= aData.length - 1; i++) {
              var bindColName = "Col" + (i + 1);
              oTable.addColumn(
                new sap.ui.table.Column({
                  width: "5rem",
                  visible: aData[i].Visible,
                  label: new sap.m.Label({ text: aData[i].Name }),
                  template: new sap.m.Text({ text: "{" + bindColName + "}" }),
                  sortProperty: aData[i].Name,
                  filterProperty: aData[i].Name,
                })
              );
            }
          },
  
          //On Selection Chage Resource
          onSelectionChangeResource:function(oEvent){
            debugger;
            var oContext = oEvent.getSource().getSelectedItem();
            var oData = oContext.getBindingContext("oModelData").getObject();
            var oModel = this.getView().getModel("oModelData"); //;
            var oModelData = oModel.getData();
            oModelData.FilterSelctionData.ResourceDecription = oData.Description;
            oModel.updateBindings(true);
  
          },
  
          // Event handler for the selectData event of the VizFrame
          onSelectData: function (oEvent) {
            debugger;
            var oData = oEvent.getParameters().data[0].data;
  
            var aData = oEvent.getParameter("data");
  
            if (!aData || !aData.length) return;
      
            var oSelected = aData[0];
            // var sCategory = oSelected.data.Category;
            // var sValue = oSelected.data.Value;
      
            // Delay to ensure the bar is selected and rendered
            setTimeout(() => {
              var oVizFrame = this.byId("idVizFrame");
              var oDomRef = oVizFrame.getDomRef();
      
              // Select SVG bars (rect elements)
              var aBars = oDomRef.querySelectorAll("g.v-datapoint rect");
      
              // Match the bar by index (should match order of data)
              var oBarDom = aBars[oSelected.index];  // oSelected.index is important here
      
              if (oBarDom) {
                // Create popover and attach to bar
                var oPopover = new sap.m.Popover({
                  title: "Bar Info",
                  content: new sap.m.Text({ text: 'Hello Pavan' }),
                  placement: sap.m.PlacementType.Left
                });
  
                console.log("oBarDom is:", oBarDom);
  console.log("Is Element?", oBarDom instanceof Element); // should be true
      
                // Provide anchor object with getDomRef
                oPopover.openBy({
                  getDomRef: () => oBarDom
                });
              }
            }, 100); // Small delay allows DOM to stabilize
  
          //   var oPopover = new sap.m.Popover({
          //     title: "Popover Title",
          //     content: [
          //       new sap.m.Text({ text: "Hello from the Popover!" }),
          //       new sap.m.Button({ text: "Click Me", type: "Accept" })
          //     ],
          //     placement: sap.m.PlacementType.Left,
          //     showHeader: true
          //   });
            
          //   // Open on chart's DOM element
          // var oDomRef = oEvent.getSource().getDomRef();
          // oPopover.openBy(oDomRef);
  
            // var oVizFrame = oEvent.getSource();
            // var aSelectedItems = oEvent.getParameter("selectedItems");
  
            // // Check if an item is clicked
            // if (aSelectedItems && aSelectedItems.length > 0) {
            //   // Extract the information about the clicked item
            //   var oSelectedItem = aSelectedItems[0];
            //   var sDimension = oSelectedItem.data.Dimensions[0]; // Get selected dimension (Month)
            //   var sMeasure = oSelectedItem.data.Measures[0]; // Get selected measure (Product A, B, etc.)
            //   var fValue = oSelectedItem.data.Values[0]; // Get the value of the clicked item
  
            //   // Display information (you can customize this)
            //   MessageToast.show(
            //     "You clicked on " +
            //       sDimension +
            //       ": " +
            //       sMeasure +
            //       " with value " +
            //       fValue
            //   );
            // }
          },
          // Simulate hover effect with mousemove
          onMouseMove: function (oEvent) {
            debugger;
            var oVizFrame = this.byId("vizFrame");
            var oDOMRef = oVizFrame.getDomRef();
  
            // Get the position of the mouse relative to the chart
            var offset = oDOMRef.getBoundingClientRect();
            var mouseX = oEvent.clientX - offset.left;
            var mouseY = oEvent.clientY - offset.top;
  
            // Get the data at the mouse position (optional: based on the chart and interaction)
            var oTooltip = oVizFrame.getToolTip();
            oTooltip.setText("Mouse position: X=" + mouseX + ", Y=" + mouseY);
  
            // Show custom tooltip or highlight the bar on hover
            oTooltip.open(); // Open tooltip
          },
  
          // Mouseover event handler to highlight the bar or change the style
          onMouseOver: function (oEvent) {
            debugger;
            var oVizFrame = this.byId("vizFrame");
  
            // Example: You can change the background color of the bars or modify the tooltip
            var oTooltip = oVizFrame.getToolTip();
            oTooltip.setText("Hovering over a bar");
  
            // Optionally, you can manipulate the style of the bars here using DOM methods or custom logic.
            // You can also change the color of the bar on hover using CSS manipulation.
            // For example, change the bar's color:
            // oVizFrame.addStyleClass("highlighted-bar");
  
            // Show custom tooltip or style
            oTooltip.open();
          },
  
          createColumnConfig: function() {
            var oTable = this.byId("idTable"); // assuming XML has id="idTable"
            var oModel = this.getView().getModel("oModelData"); //;
            var oModelData = oModel.getData();
            const aCols = [];
            var aColumnLength = oTable.getColumns().length;
            for(var i=0;i<aColumnLength;i++){
              aCols.push({
                label: oTable.getColumns()[i].mAggregations.label.getText(),
                property: oTable.getColumns()[i].mAggregations.template.mBindingInfos.text.parts[0].path,
                type: EdmType.String
              });
          }      
    
          return aCols;
        },
    
        onExport: function() {
          if (!this._oTable) {
            this._oTable = this.byId("idTable");
          }
    
          const oTable = this._oTable;
          const oRowBinding = oTable.getBinding().oList;
          const aCols = this.createColumnConfig();
          const oSettings = {
            workbook: {
              columns: aCols,
              hierarchyLevel: "Level"
            },
            dataSource: oRowBinding,
            fileName: "Table export sample.xlsx",
            worker: false // We need to disable worker because we are using a MockServer as OData Service
          };
    
          const oSheet = new Spreadsheet(oSettings);
          oSheet.build().finally(function() {
            oSheet.destroy();
          });
        },
        }
      );
  
      return Controller;
    }
  );
  