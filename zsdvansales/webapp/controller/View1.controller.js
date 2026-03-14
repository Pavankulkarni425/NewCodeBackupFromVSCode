sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/ui/model/odata/v2/ODataModel",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
], (Controller, Fragment, ODataModel, JSONModel, MessageBox, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("com.sd.van.zsdvansales.controller.View1", {
        onInit() {
            var sURL = this.getOwnerComponent().getModel().sServiceUrl;
            this.oDataModel = new ODataModel(sURL);
            this.oDataModel.setUseBatch(false);
            var oData = {};
            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel, "oModelData");
            this.resetFormData();
            this.getProducts();
            //this.getCoustomerList();
           // this.getProductList();
        },

        resetFormData: function () {
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData();
            oModelData.FormData = {
                "SalesRep": "",
                "CustomerCode": "",
                "CustomerName":"",
                "SalesOrderNo":""
            }
            oModelData.Operation = "Create";
            oModelData.MainProductList = [];
            oModel.updateBindings(true);
        },

        getProducts: function () {
            var that = this;
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData();
            let oFilter = [];
            var sEntityset = "/Products";
            this.oDataModel.read(sEntityset, {
                success: function (oData) {
                    oModelData.CustomerList = oData.results;
                    oModel.updateBindings(true);
                },
                error: function (oError) {
                    oModelData.CustomerList = [];
                    oModel.updateBindings(true);
                    var sText = JSON.parse(oError.responseText).error.message.value;
                    MessageBox.error(sText);
                }
            });
        },

        onSelectionChangeOperation:function(oEvent){
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData();
            oModelData.FormData.SalesRep = "";
            oModelData.FormData.CustomerCode = "";
            oModelData.FormData.CustomerName = "";
            oModelData.FormData.SalesOrderNo = "";
            //oModelData.FormData.ProductValue = "";
            oModelData.MainProductList = [];
            oModel.updateBindings(true);
        },

        getCoustomerList: function () {
            var that = this;
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData();
            let oFilter = [];
            var sEntityset = "/Customer_F4Set";
            this.oDataModel.read(sEntityset, {
                success: function (oData) {
                    oModelData.CustomerList = oData.results;
                    oModel.updateBindings(true);
                },
                error: function (oError) {
                    oModelData.CustomerList = [];
                    oModel.updateBindings(true);
                    var sText = JSON.parse(oError.responseText).error.message.value;
                    MessageBox.error(sText);
                }
            });
        },

        //Customer Value Help
        onValueHelpRequesCustomer: function () {
            const oView = this.getView();
            // Create the dialog only once
            if (!this._pDialog) {
                this._pDialog = Fragment.load({
                    id: oView.getId(),
                    name: "com.sd.van.zsdvansales.fragments.Customer", // Path to the fragment file
                    controller: this
                }).then(function (oDialog) {
                    oView.addDependent(oDialog);
                    return oDialog;
                });
            }

            this._pDialog.then(function (oDialog) {
                oDialog.open();
            });
        },
        onPressCloseDialog: function () {
            this._pDialog.then(function (oDialog) {
                oDialog.close();
            });
        },

        //on Search Customer Value Help
        onSearchCustomer: function (oEvent) {
            var sQuery = oEvent.getParameter("value");
            var oFilter = new Filter({
                filters: [
                    new Filter("Kunnr", FilterOperator.Contains, sQuery),
                    new Filter("Mcod1", FilterOperator.Contains, sQuery)
                ]
            });
            var oBinding = oEvent.getParameter("itemsBinding");
            oBinding.filter([oFilter]);
        },

        //On Confirm Customer Value Help
        onConfirmCustomer: function (oEvent) {
            debugger;
            var oSelectedItem = oEvent.getParameter("selectedItem");
            var oData = oSelectedItem.getBindingContext("oModelData").getObject();
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData();
            oModelData.FormData.CustomerCode = oData.Kunnr;
            oModel.updateBindings(true);
        },


        onValueHelpRequest: function () {
            const oView = this.getView();

            // Create the dialog only once
            if (!this._pProdcutDialog) {
                this._pProdcutDialog = Fragment.load({
                    id: oView.getId(),
                    name: "com.sd.van.zsdvansales.fragments.Product", // Path to the fragment file
                    controller: this
                }).then(function (oDialog) {
                    oView.addDependent(oDialog);
                    return oDialog;
                });
            }

            this._pProdcutDialog.then(function (oDialog) {
                oDialog.open();
            });
        },
        onPressProductCloseDialog: function () {
            this._pProdcutDialog.then(function (oDialog) {
                oDialog.close();
            });
        },
        getProductList: function () {
            debugger;
            var that = this;
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData();
            let oFilter = [];
            var sEntityset = "/Get_ProductSearchSet";
            this.oDataModel.read(sEntityset, {
                success: function (oData) {
                    oModelData.ProductList = oData.results;
                    oModel.updateBindings(true);
                },
                error: function (oError) {
                    oModelData.ProductList = [];
                    oModel.updateBindings(true);
                    var sText = JSON.parse(oError.responseText).error.message.value;
                    MessageBox.error(sText);
                }
            });
        },
        onPressAdd: function (oEvent) {
            debugger;
            var oSelectedItem = oEvent.getSource().getParent().getBindingContext("oModelData").getObject()
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData();
            var oObject = {
                "Material": oSelectedItem.Material,
                "Quantity": "0.000",
                "Uom": oSelectedItem.Uom,
                "Barcode": oSelectedItem.Barcode,
                "MaterialDesc": oSelectedItem.MaterialDesc,
                "DeliveryDate": new Date(),
                "StorageLocation": oSelectedItem.StorageLoc,
                "Stock": oSelectedItem.Stock
            }


            oModel.updateBindings(true);

            for (var i = 0; i < oModelData.MainProductList.length; i++) {
                if (oModelData.MainProductList[i].Material === oSelectedItem.Material) {
                    sap.m.MessageToast.show("Material already exists!");
                    return; // Stop further execution
                }
                else {
                    oModelData.MainProductList.push(oObject);
                }
            }

            // Add the material if no duplicate is found
            oModelData.MainProductList.push({
                "Material": oSelectedItem.Material,
                "Quantity": "0.000",
                "Uom": oSelectedItem.Uom,
                "Barcode": oSelectedItem.Barcode,
                "MaterialDesc": oSelectedItem.MaterialDesc,
                "DeliveryDate": new Date(),
                "StorageLocation": oSelectedItem.StorageLoc,
                "Stock": oSelectedItem.Stock
            });

            this.getView().getModel("oModelData").updateBindings(true);

        },
       
        onPressDelete: function (oEvent) {
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData();
        
            // Get the current row's context and the index
            var oContext = oEvent.getSource().getParent().getBindingContext("oModelData");
            var iIndex = oContext.getPath().split("/").pop(); // Extract the index
        
            // Remove the selected row from the MainProductList array
            oModelData.MainProductList.splice(iIndex, 1);
        
            // Update the model and refresh bindings
            oModel.setProperty("/MainProductList", oModelData.MainProductList);
            sap.m.MessageToast.show("Material deleted successfully!");
        },


        onValueHelpRequestSalesOrder:function(){
            const oView = this.getView();
            // Create the dialog only once
            if (!this._pSalesOrderDialog) {
                this._pSalesOrderDialog = Fragment.load({
                    id: oView.getId(),
                    name: "com.sd.van.zsdvansales.fragments.SalesOrder", // Path to the fragment file
                    controller: this
                }).then(function (oDialog) {
                    oView.addDependent(oDialog);
                    return oDialog;
                });
            }

            this._pSalesOrderDialog.then(function (oDialog) {
                oDialog.open();
            });
         },
         onPressCloseDialog: function () {
            this._pSalesOrderDialog.then(function (oDialog) {
                oDialog.close();
            });
        },

    });
});