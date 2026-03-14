
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/Fragment",
  ], function (Controller, JSONModel,Fragment) {
    "use strict";
  
    return Controller.extend("com.sap.fiori.zdemo.controller.zdemoView1", {
      onInit: function () {
        // sample model
        var oModel = new JSONModel({
          items: [
            { key: "1", text: "Alpha", status:"E"},
            { key: "2", text: "Bravo", status:"S"},
            { key: "3", text: "Charlie", status:"E"},
            { key: "4", text: "Delta", status:"I"}
          ]
        });
        this.getView().setModel(oModel);
      },
  
      onAfterRendering: function () {
        // attach once
        if (this._bHandlersAttached) {
          console.log("[ComboDebug] handlers already attached - skipping");
          return;
        }
  
        var oCombo = this.byId("myCombo");
        if (!oCombo) {
          console.warn("[ComboDebug] ComboBox with id 'myCombo' not found");
          return;
        }
  
        console.log("[ComboDebug] attaching handlers to ComboBox myCombo (id=" + oCombo.getId() + ")");
  
        // central function to add classes when the list/popup exists
        var fnAddClassesToList = function () {
          // Try public API first; fall back to known private properties
          var oList = (typeof oCombo.getList === "function") ? oCombo.getList()
                    : (oCombo._getList ? oCombo._getList() : (oCombo._oList ? oCombo._oList : null));
          if (!oList) {
            // no list yet
            return false;
          }
  
          try {
            if (!oList.hasStyleClass("myComboList")) {
              oList.addStyleClass("myComboList");
              console.log("[ComboDebug] added myComboList to list (id=" + oList.getId() + ")");
            }
  
            oList.getItems().forEach(function (oItem) {
                console.log(oItem.mProperties.title);
                console.log(oItem.mAggregations.customData[0].mProperties.value);
              if (!oItem.hasStyleClass("myComboItemE")) {
                if(oItem.mAggregations.customData[0].mProperties.value === "E"){
                    oItem.addStyleClass("myComboItemE");
                }
              }
            });
            // success
            return true;
          } catch (e) {
            console.error("[ComboDebug] error while adding classes to list/items:", e);
            return false;
          }
        };
  
        // Handler for ComboBox open event
        var fnOnOpen = function () {
          console.log("[ComboDebug] ComboBox open event fired");
          // try to add classes immediately; if list not available yet, start short poll
          if (!fnAddClassesToList()) {
            // short polling: try a few times (this covers timing differences)
            var attempts = 0;
            var maxAttempts = 10;
            var interval = setInterval(function () {
              attempts++;
              if (fnAddClassesToList() || attempts >= maxAttempts) {
                clearInterval(interval);
                if (attempts >= maxAttempts) {
                  console.warn("[ComboDebug] list not found after polling on open");
                }
              }
            }, 100); // try every 100ms up to ~1s
          }
        };
  
        // Handler for ComboBox close event - cleanup if you want
        var fnOnClose = function () {
          console.log("[ComboDebug] ComboBox close event fired - cleaning up classes");
          var oList = (typeof oCombo.getList === "function") ? oCombo.getList()
                    : (oCombo._getList ? oCombo._getList() : (oCombo._oList ? oCombo._oList : null));
          if (!oList) {
            return;
          }
          if (oList.hasStyleClass("myComboList")) {
            oList.removeStyleClass("myComboList");
          }
          oList.getItems().forEach(function (oItem) {
            if (oItem.hasStyleClass("myComboItemE")) {
              oItem.removeStyleClass("myComboItemE");
            }
          });
        };
  
        // Attach events (preferred)
        try {
          oCombo.attachEvent("open", fnOnOpen);
          oCombo.attachEvent("close", fnOnClose);
          console.log("[ComboDebug] attached open/close events via attachEvent");
        } catch (e) {
          console.warn("[ComboDebug] attachEvent failed, will rely on polling fallback:", e);
        }
  
        // Fallback: If for some reason the open event never fires in your environment,
        // attempt to add classes now if the list is already created (some apps instantiate popups early).
        if (!fnAddClassesToList()) {
          // short poll for initial creation (covers cases where popup is created early/late)
          var initAttempts = 0;
          var initMax = 100;
          var initInterval = setInterval(function () {
            initAttempts++;
            if (fnAddClassesToList() || initAttempts >= initMax) {
              clearInterval(initInterval);
              if (initAttempts >= initMax) {
                console.log("[ComboDebug] initial list not found during init polling");
              } else {
                console.log("[ComboDebug] list found during init polling and classes applied");
              }
            }
          }, 150);
        } else {
          console.log("[ComboDebug] list already existed and classes applied during init");
        }
  
        // store refs so we can detach later
        this._bHandlersAttached = true;
        this._fnOnOpen = fnOnOpen;
        this._fnOnClose = fnOnClose;
        console.log("[ComboDebug] setup complete");
      },
  
      onExit: function () {
        // detach if controller/view destroyed
        var oCombo = this.byId("myCombo");
        if (oCombo && this._fnOnOpen && this._fnOnClose) {
          try {
            oCombo.detachEvent("open", this._fnOnOpen);
            oCombo.detachEvent("close", this._fnOnClose);
            console.log("[ComboDebug] detached open/close handlers on exit");
          } catch (e) {
            console.warn("[ComboDebug] detachEvent failed:", e);
          }
        }
      },
      ////////////////////////////////////////////////////////////////////////////
      onOpenDialog: function () {
        var oData = {
          PlannerSet: [
              {
                  Name: "SAP Beispiel1",
                  Planner: "001",
                  Plant: "0070",
                  PlantText: "KUKA Hungária Kft.",
                  Selected: false
              },
              {
                  Name: "SAP Test2",
                  Planner: "002",
                  Plant: "0080",
                  PlantText: "KUKA Germany",
                  Selected: true
              },
              {
                Name: "SAP Beispiel3",
                Planner: "001",
                Plant: "0070",
                PlantText: "KUKA Hungária Kft.",
                Selected: false
            },
            {
                Name: "SAP Test4",
                Planner: "002",
                Plant: "0080",
                PlantText: "KUKA Germany",
                Selected: true
            },
            {
              Name: "SAP Beispiel5",
              Planner: "001",
              Plant: "0070",
              PlantText: "KUKA Hungária Kft.",
              Selected: false
          },
          {
              Name: "SAP Test6",
              Planner: "002",
              Plant: "0080",
              PlantText: "KUKA Germany",
              Selected: true
          }
          ]
      };
      // Create JSON Model
      var oModel = new JSONModel(oData);

      // Set model to view with name
      this.getView().setModel(oModel, "oModelData");
        var oView = this.getView();

        // Load fragment only once (lazy loading)
        if (!this._oSelectDialog) {
            Fragment.load({
                id: oView.getId(), // important for unique IDs
                name: "com.sap.fiori.zdemo.view.fragments.SelectDialog",
                controller: this
            }).then(function (oDialog) {
                this._oSelectDialog = oDialog;
                oView.addDependent(oDialog);
                oDialog.open();
            }.bind(this));
        } else {
            this._oSelectDialog.open();
        }
    },

    onSelectAll:function(){
      debugger;
      var oList = this.byId("idPlannerList");
      var aSelectedItems = oList.getSelectedItems();
    },

    onUnselectAll: function () {
      var oList = this.byId("idPlannerList");
      var oModel = this.getView().getModel("oModelData");
      var aData = oModel.getProperty("/PlannerSet");
  
      aData.forEach(function (oItem) {
          oItem.Selected = false;
      });
  
      oModel.setProperty("/PlannerSet", aData);
  
      oList.removeSelections(true);
  },

    onCancel: function () {
        this.byId("idSelectDialog").close();
    },

    onConfirmSelection: function () {
        var oList = this.byId("idPlannerList");
        var aSelectedItems = oList.getSelectedItems();

        // Example: get selected objects
        var aSelectedData = aSelectedItems.map(function (oItem) {
            return oItem.getBindingContext("oModelData").getObject();
        });

        console.log("Selected Items:", aSelectedData);

        this.byId("idSelectDialog").close();
    },

    onLiveSearch: function (oEvent) {
        var sValue = oEvent.getParameter("newValue");
        var oList = this.byId("idPlannerList");
        var oBinding = oList.getBinding("items");

        if (sValue) {
            var aFilters = [
                new sap.ui.model.Filter([
                    new sap.ui.model.Filter("Name", sap.ui.model.FilterOperator.Contains, sValue),
                    new sap.ui.model.Filter("PlantText", sap.ui.model.FilterOperator.Contains, sValue)
                ], false)
            ];
            oBinding.filter(aFilters);
        } else {
            oBinding.filter([]);
        }
    },

    onExit: function () {
        if (this._oSelectDialog) {
            this._oSelectDialog.destroy();
            this._oSelectDialog = null;
        }
    },


    onNavToView2:function(){
      debugger;
      var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("View2", {
          empno: Math.random()
      });
    }
    });
  });