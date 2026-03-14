sap.ui.define([
    'sap/ui/core/mvc/Controller',
    'sap/ui/model/BindingMode',
    'sap/ui/model/json/JSONModel',
    'sap/viz/ui5/controls/common/feeds/FeedItem',
    'sap/viz/ui5/data/FlattenedDataset',
    'sap/viz/ui5/format/ChartFormatter',
    'sap/viz/ui5/api/env/Format'
], (Controller,
    BindingMode,
    JSONModel,
    FeedItem,
    FlattenedDataset,
    ChartFormatter,
    Format
) => {
    "use strict";

    return Controller.extend("com.sap.fiori.zkukaagdemo.controller.View1", {
        
        dataPath : {
            "milk": [{
                  "Week": "Week 1 - 4",
                  "Revenue": 431000.22,
                  "Cost": 230000.00,
                  "Cost1": 24800.63,
                  "Cost2": 205199.37,
                  "Cost3": 199999.37,
                  "Target": 500000.00,
                  "Budget": 210000.00
              },
              {
                  "Week": "Week 5 - 8",
                  "Revenue": 494000.30,
                  "Cost": 238000.00,
                  "Cost1": 99200.39,
                  "Cost2": 138799.61,
                  "Cost3": 200199.37,
                  "Target": 500000.00,
                  "Budget": 224000.00
              },
              {
                  "Week": "Week 9 - 12",
                  "Revenue": 491000.17,
                  "Cost": 221000.00,
                  "Cost1": 70200.54,
                  "Cost2": 150799.46,
                  "Cost3": 80799.46,
                  "Target": 500000.00,
                  "Budget": 238000.00
              },
              {
                  "Week": "Week 13 - 16",
                  "Revenue": 536000.34,
                  "Cost": 280000.00,
                  "Cost1": 158800.73,
                  "Cost2": 121199.27,
                  "Cost3": 108800.46,
                  "Target": 500000.00,
                  "Budget": 252000.00
              },
              {
                  "Week": "Week 17 - 20",
                  "Revenue": 675000.00,
                  "Cost": 230000.00,
                  "Cost1": 140000.91,
                  "Cost2": 89999.09,
                  "Cost3": 100099.09,
                  "Target": 600000.00,
                  "Budget": 266000.00
              },
              {
                  "Week": "Week 21 - 24",
                  "Revenue": 680000.00,
                  "Cost": 250000.00,
                  "Cost1": 172800.15,
                  "Cost2": 77199.85,
                  "Cost3": 57199.85,
                  "Target": 600000.00,
                  "Budget": 280000.00
              },
              {
                  "Week": "Week 25 - 28",
                  "Revenue": 659000.14,
                  "Cost": 325000.00,
                  "Cost1": 237200.74,
                  "Cost2": 87799.26,
                  "Cost3": 187799.26,
                  "Target": 600000.00,
                  "Budget": 294000.00
              },
              {
                  "Week": "Week 29 - 32",
                  "Revenue": 610000.00,
                  "Cost": 350000.00,
                  "Cost1": 243200.18,
                  "Cost2": 106799.82,
                  "Cost3": 206799.82,
                  "Target": 600000.00,
                  "Budget": 308000.00
              },
              {
                  "Week": "Week 33 - 37",
                  "Revenue": 751000.83,
                  "Cost": 390000.00,
                  "Cost1": 280800.24,
                  "Cost2": 109199.76,
                  "Cost3": 209199.76,
                  "Target": 600000.00,
                  "Budget": 322000.00
              },
              {
                  "Week": "Week 38 - 42",
                  "Revenue": 800000.63,
                  "Cost": 450000.00,
                  "Cost1": 320000.08,
                  "Cost2": 129999.92,
                  "Cost3": 409199.76,
                  "Target": 700000.00,
                  "Budget": 336000.00
              },
              {
                  "Week": "Week 43 - 47",
                  "Revenue": 881000.19,
                  "Cost": 480000.00,
                  "Cost1": 360800.09,
                  "Cost2": 119199.91,
                  "Cost3": 210109.01,
                  "Target": 700000.00,
                  "Budget": 350000.00
              },
              {
                  "Week": "Week 47 - 52",
                  "Revenue": 904000.04,
                  "Cost": 560000.00,
                  "Cost1": 403200.08,
                  "Cost2": 156799.92,
                  "Cost3": 139199.01,
                  "Target": 700000.00,
                  "Budget": 364000.00
              }]
    },
        settingsModel : {
            dataset : {
                name: "Dataset",
                defaultSelected : 1,
                values : [{
                    name : "Small",
                    value : this.dataPath
                },{
                    name : "Medium",
                    value : this.dataPath
                },{
                    name : "Large",
                    value : this.dataPath
                }]
            },
            series : {
                name : "Series",
                defaultSelected : 1,
                enabled : false,
                values : [{
                    name : "1 Series",
                    value : ["Revenue"]
                }, {
                    name : '2 Series',
                    value : ["Revenue", "Cost"]
                }]
            },
            dataLabel : {
                name : "Value Label",
                defaultState : false
            },
            axisTitle : {
                name : "Axis Title",
                defaultState : false
            },
            chartType : {
                name : "Chart Type",
                defaultSelected : 1,
                values : [{
                    name : "Column + Line",
                    vizType : "combination",
                    value : ["Revenue", "Cost"]
                }, {
                    name : 'Stacked Column + Line',
                    vizType : "stacked_combination",
                    value : ["Revenue", "Cost2", "Cost1"]
                }]
            },
            dimensions: {
                Small: [{
                    name: 'Seasons',
                    value: "{Seasons}"
                }],
                Medium: [{
                    name: 'Week',
                    value: "{Week}"
                }],
                Large: [{
                    name: 'Week',
                    value: "{Week}"
                }]
            },
            measures: [{
               name: 'Cost',
               value: '{Cost}'
            },{
               name: 'Cost1',
               value: '{Cost1}'
            },{
               name: 'Cost2',
               value: '{Cost2}'
            },{
               name: 'Revenue',
               value: '{Revenue}'
            }]
        },

        oVizFrame : null,
        datasetRadioGroup : null,
        onInit: function () {
            Format.numericFormatter(ChartFormatter.getInstance());
            var formatPattern = ChartFormatter.DefaultPattern;
            // Sample data
            var oData = {
                "TimePeriod": [
                    { Key: "D", Text: "Day" },
                    { Key: "W", Text: "Week" },
                    { Key: "M", Text: "Month" },
                    { Key: "Y", Text: "Year" },
                ],
                "TimeProfile": [
                    { Key: "1", Text: "0+6" },
                    { Key: "2", Text: "0+12" },
                    { Key: "3", Text: "0+36" },
                    { Key: "4", Text: "0+64" },

                   {
                    "Period":"Value",
                    "Col1Name":"Value",
                    "Col1Descriptio":"Description",

                    "Col2Name":"Value",
                    "Col3Descriptio":"Description",

                    "Col4Name":"Value",
                    "Col4Descriptio":"Description",
                    
                    "ColVisible":"boolean value"
                   } 
                ],                
                "milk": [{
                      "Week": "Week 1 - 4",
                      "Revenue": 431000.22,
                      "Cost": 230000.00,
                      "Cost1": 24800.63,
                      "Cost2": 205199.37,
                      "Cost3": 199999.37,
                      "Target": 500000.00,
                      "Budget": 210000.00
                  },
                  {
                      "Week": "Week 5 - 8",
                      "Revenue": 494000.30,
                      "Cost": 238000.00,
                      "Cost1": 99200.39,
                      "Cost2": 138799.61,
                      "Cost3": 200199.37,
                      "Target": 500000.00,
                      "Budget": 224000.00
                  },
                  {
                      "Week": "Week 9 - 12",
                      "Revenue": 491000.17,
                      "Cost": 221000.00,
                      "Cost1": 70200.54,
                      "Cost2": 150799.46,
                      "Cost3": 80799.46,
                      "Target": 500000.00,
                      "Budget": 238000.00
                  },
                  {
                      "Week": "Week 13 - 16",
                      "Revenue": 536000.34,
                      "Cost": 280000.00,
                      "Cost1": 158800.73,
                      "Cost2": 121199.27,
                      "Cost3": 108800.46,
                      "Target": 500000.00,
                      "Budget": 252000.00
                  },
                  {
                      "Week": "Week 17 - 20",
                      "Revenue": 675000.00,
                      "Cost": 230000.00,
                      "Cost1": 140000.91,
                      "Cost2": 89999.09,
                      "Cost3": 100099.09,
                      "Target": 600000.00,
                      "Budget": 266000.00
                  },
                  {
                      "Week": "Week 21 - 24",
                      "Revenue": 680000.00,
                      "Cost": 250000.00,
                      "Cost1": 172800.15,
                      "Cost2": 77199.85,
                      "Cost3": 57199.85,
                      "Target": 600000.00,
                      "Budget": 280000.00
                  },
                  {
                      "Week": "Week 25 - 28",
                      "Revenue": 659000.14,
                      "Cost": 325000.00,
                      "Cost1": 237200.74,
                      "Cost2": 87799.26,
                      "Cost3": 187799.26,
                      "Target": 600000.00,
                      "Budget": 294000.00
                  },
                  {
                      "Week": "Week 29 - 32",
                      "Revenue": 610000.00,
                      "Cost": 350000.00,
                      "Cost1": 243200.18,
                      "Cost2": 106799.82,
                      "Cost3": 206799.82,
                      "Target": 600000.00,
                      "Budget": 308000.00
                  },
                  {
                      "Week": "Week 33 - 37",
                      "Revenue": 751000.83,
                      "Cost": 390000.00,
                      "Cost1": 280800.24,
                      "Cost2": 109199.76,
                      "Cost3": 209199.76,
                      "Target": 600000.00,
                      "Budget": 322000.00
                  },
                  {
                      "Week": "Week 38 - 42",
                      "Revenue": 800000.63,
                      "Cost": 450000.00,
                      "Cost1": 320000.08,
                      "Cost2": 129999.92,
                      "Cost3": 409199.76,
                      "Target": 700000.00,
                      "Budget": 336000.00
                  },
                  {
                      "Week": "Week 43 - 47",
                      "Revenue": 881000.19,
                      "Cost": 480000.00,
                      "Cost1": 360800.09,
                      "Cost2": 119199.91,
                      "Cost3": 210109.01,
                      "Target": 700000.00,
                      "Budget": 350000.00
                  },
                  {
                      "Week": "Week 47 - 52",
                      "Revenue": 904000.04,
                      "Cost": 560000.00,
                      "Cost1": 403200.08,
                      "Cost2": 156799.92,
                      "Cost3": 139199.01,
                      "Target": 700000.00,
                      "Budget": 364000.00
                  }]
            };
            var oModel = new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(oModel,"oModelData");
            //this.uiTableGenerat();

            var oVizFrame = this.oVizFrame = this.getView().byId("idVizFrame");
            
            oVizFrame.setVizProperties({
                plotArea: {
                    dataLabel: {
                        formatString: formatPattern.SHORTFLOAT_MFD2,
                        visible: false
                    },
                    dataShape: {
                        primaryAxis: ["line", "bar", "bar"]
                    }
                },
                valueAxis: {
                    label: {
                        formatString: formatPattern.SHORTFLOAT
                    },
                    title: {
                        visible: false
                    }
                },
                categoryAxis: {
                    title: {
                        visible: false
                    }
                },
                title: {
                    visible: false
                }
            });
           var dataModel = new JSONModel(this.dataPath);
           oVizFrame.setModel(dataModel);
            this.oVizFrame.setVizType("stacked_combination");
            this.oVizFrame.removeAllFeeds();
                //var dim = this.settingsModel.dimensions[selectedDataset.name];
                var feed = ['Week'];
                // for (var i = 0; i < dim.length; i++) {
                //     feed.push(dim[i].name);
                // }
                var bindValue = ["Revenue","Cost2","Cost1"]
                var feedValueAxis = new FeedItem({
                    'uid': "valueAxis",
                    'type': "Measure",
                    'values': bindValue
                });
                var feedCategoryAxis = new FeedItem({
                    'uid': "categoryAxis",
                    'type': "Dimension",
                    'values': feed
                });
                this.oVizFrame.addFeed(feedValueAxis);
                this.oVizFrame.addFeed(feedCategoryAxis);

            var oPopOver = this.getView().byId("idPopOver");
            oPopOver.connect(oVizFrame.getVizUid());
            oPopOver.setFormatString(formatPattern.STANDARDFLOAT);
        },

        onAfterRenderingz : function(){
            this.datasetRadioGroup = this.getView().byId('datasetRadioGroup');
            this.datasetRadioGroup.setSelectedIndex(this.settingsModel.dataset.defaultSelected);

            var seriesRadioGroup = this.getView().byId('seriesRadioGroup');
            seriesRadioGroup.setSelectedIndex(this.settingsModel.series.defaultSelected);
            seriesRadioGroup.setEnabled(this.settingsModel.series.enabled);
        },
        onDatasetSelected : function(oEvent){
            if (!oEvent.getParameters().selected) {
                return;
            }
            var datasetRadio = oEvent.getSource();
            if (this.oVizFrame && datasetRadio.getSelected()){
                var bindValue = datasetRadio.getBindingContext().getObject();

                var dataset = {
                    data: {
                        path: "/milk"
                    }
                };
                var dim = this.settingsModel.dimensions[bindValue.name];
                dataset.dimensions = dim;
                dataset.measures = this.settingsModel.measures;
                var oDataset = new FlattenedDataset(dataset);
                this.oVizFrame.setDataset(oDataset);

                var dataModel = new JSONModel(this.dataPath);// + bindValue.value);
                this.oVizFrame.setModel(dataModel);

                var feeds = this.oVizFrame.getFeeds();
                for (var i = 0; i < feeds.length; i++) {
                    if (feeds[i].getUid() === "categoryAxis") {
                        var categoryAxisFeed = feeds[i];
                        this.oVizFrame.removeFeed(categoryAxisFeed);
                        var feed = [];
                        for (var i = 0; i < dim.length; i++) {
                            feed.push(dim[i].name);
                        }
                        categoryAxisFeed.setValues(feed);
                        this.oVizFrame.addFeed(categoryAxisFeed);
                        break;
                    }
                }
            }
        },
        onDataLabelChanged : function(oEvent){
            if (this.oVizFrame){
                this.oVizFrame.setVizProperties({
                    plotArea: {
                        dataLabel: {
                            visible: oEvent.getParameter('state')
                        }
                    }
                });
            }
        },
        onAxisTitleChanged : function(oEvent){
            if (this.oVizFrame){
                var state = oEvent.getParameter('state');
                this.oVizFrame.setVizProperties({
                    valueAxis: {
                        title: {
                            visible: state
                        }
                    },
                    categoryAxis: {
                        title: {
                            visible: state
                        }
                    }
                });
            }
        },
        onChartTypeSelected : function(oEvent){
            if (!oEvent.getParameters().selected) {
                return;
            }
            var chartTypeRadio = oEvent.getSource();
            if (this.oVizFrame && chartTypeRadio.getSelected()){
                var bindValue = chartTypeRadio.getBindingContext().getObject();
                this.oVizFrame.setVizType(bindValue.vizType);
                var selectedDataset = this.settingsModel.dataset.values[this.datasetRadioGroup.getSelectedIndex()];
                var dataModel = new JSONModel(this.dataPath);
                this.oVizFrame.setModel(dataModel);
                this.oVizFrame.removeAllFeeds();
                var dim = this.settingsModel.dimensions[selectedDataset.name];
                var feed = [];
                for (var i = 0; i < dim.length; i++) {
                    feed.push(dim[i].name);
                }
                var feedValueAxis = new FeedItem({
                    'uid': "valueAxis",
                    'type': "Measure",
                    'values': bindValue.value
                });
                var feedCategoryAxis = new FeedItem({
                    'uid': "categoryAxis",
                    'type': "Dimension",
                    'values': feed
                });
                this.oVizFrame.addFeed(feedValueAxis);
                this.oVizFrame.addFeed(feedCategoryAxis);
            }
        },
        uiTableGenerat: function () {
            var oTable = this.byId("idTable"); // assuming XML has id="idTable"
            var oModel = new sap.ui.model.json.JSONModel();
          
            //col
            var aData = [
              { Name: "ABC", Visible:true },
              { Name: "XYZ", Visible:false },
              { Name: "Col3", Visible:true },
              { Name: "Col4", Visible:false },
              { Name: "Col5", Visible:true },
              { Name: "Col6", Visible:false },
              { Name: "Col7", Visible:true },
              { Name: "Col8", Visible:true },
              { Name: "Col9", Visible:true },
              { Name: "Col10", Visible:true },
              { Name: "Col11", Visible:true },
              { Name: "Col12", Visible:true },
              { Name: "Col13", Visible:true },
              { Name: "Col14", Visible:true },
              { Name: "Col15", Visible:true },
              { Name: "Col16", Visible:true },
              { Name: "Col17", Visible:true },
              { Name: "Col18", Visible:true },
              { Name: "Col19", Visible:true },
              { Name: "Col20", Visible:true },
            ];

            var aTableData = [
                { "Period": "Capacity (h)", "ABC": "23", "Col2": "54", "Col3": "12", "Col4": "87", "Col5": "20", "Col6": "75", "Col7": "31"},
                { "Period": "Load Planned (h)", "Col1": "23", "Col2": "54", "Col3": "12", "Col4": "87", "Col5": "20", "Col6": "75", "Col7": "31"},
                { "Period": "Load Planned (h)", "Col1": "23", "Col2": "54", "Col3": "12", "Col4": "87", "Col5": "20", "Col6": "75", "Col7": "31"},
                { "Period": "Available (h)", "Col1": "23", "Col2": "54", "Col3": "12", "Col4": "87", "Col5": "20", "Col6": "75", "Col7": "31"},
                { "Period": "Utilization In %", "Col1": "23", "Col2": "54", "Col3": "12", "Col4": "87", "Col5": "20", "Col6": "75", "Col7": "31"},
                { "Period": "Period", "Col1": "23", "Col2": "54", "Col3": "12", "Col4": "87", "Col5": "20", "Col6": "75", "Col7": "31"},
                { "Period": "Capacity (pcs)", "Col1": "23", "Col2": "54", "Col3": "12", "Col4": "87", "Col5": "20", "Col6": "75", "Col7": "31"},
                { "Period": "Load (pcs)", "Col1": "23", "Col2": "54", "Col3": "12", "Col4": "87", "Col5": "20", "Col6": "75", "Col7": "31"},
                { "Period": "Available (pcs)", "Col1": "23", "Col2": "54", "Col3": "12", "Col4": "87", "Col5": "20", "Col6": "75", "Col7": "31"},
            ];
            oModel.setData({ results: aTableData });
            oTable.setModel(oModel);
            oTable.bindRows("/results");
            oTable.setVisibleRowCount(9);
            oTable.setFixedColumnCount(1);

            //first col is fixed
            oTable.addColumn(new sap.ui.table.Column({
                width:"15rem",
                label: new sap.m.Label({ text: 'Period' }),
                template: new sap.m.Text({ text: "{Period}" }),
                sortProperty: "{Period}",
                filterProperty: "{Period}"
              }));

            for(var i=0;i<=19;i++){
                var bindColName = "Col"+(i+1);
                oTable.addColumn(new sap.ui.table.Column({
                    width:"5rem",
                    visible:aData[i].Visible,
                    label: new sap.m.Label({ text: aData[i].Name }),
                    template: new sap.m.Text({ text: "{"+bindColName+"}" }),
                    sortProperty: aData[i].Name,
                    filterProperty: aData[i].Name
                  }));
            }
        }
    });
});