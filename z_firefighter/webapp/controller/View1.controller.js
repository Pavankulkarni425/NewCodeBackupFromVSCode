sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
], (Controller,Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("com.sap.fiori.zfirefighter.controller.View1", {
        onInit: function () {
            var oData = {
              "SFVisible":false
            };
            var oModel = new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(oModel, "oModelData");
            this.listData();
        },

        listData: function () {
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData();
            var aArray = [
                {
                    title: "Object 1",
                    number: "100",
                    unit: "USD",
                    intro: "Introduction Text 1",
                    
                    attributes: [{ value: "Attribute 1" }, { value: "Attribute 2" }],
                    statusText: "Active",
                    statusState: "Success"
                },
                {
                    title: "Object 2",
                    number: "200",
                    unit: "EUR",
                    intro: "Introduction Text 2",
                    
                    attributes: [{ value: "Attribute 1" }, { value: "Attribute 2" }],
                    statusText: "Pending",
                    statusState: "Warning"
                },
                {
                    "title": "Object 3",
                    "number": "300",
                    "unit": "INR",
                    "intro": "Introduction Text 3",
                    
                    "attributes": [
                      { "value": "Cash on Delivery" },
                      { "value": "Limited Stock" }
                    ],
                    "statusText": "Delayed",
                    "statusState": "Error"
                  },
                  {
                    "title": "Object 4",
                    "number": "400",
                    "unit": "GBP",
                    "intro": "Introduction Text 4",
                    
                    "attributes": [
                      { "value": "New Arrival" },
                      { "value": "Exclusive Offer" }
                    ],
                    "statusText": "Available",
                    "statusState": "Success"
                  },
                  {
                    "title": "Object 5",
                    "number": "500",
                    "unit": "JPY",
                    "intro": "Introduction Text 5",
                   
                    "attributes": [
                      { "value": "Pre-Order" },
                      { "value": "Ships in 7 Days" }
                    ],
                    "statusText": "Upcoming",
                    "statusState": "None"
                  },
                  {
                    "title": "Object 6",
                    "number": "600",
                    "unit": "CAD",
                    "intro": "Introduction Text 6",
                   
                    "attributes": [
                      { "value": "Free Returns" },
                      { "value": "No Warranty" }
                    ],
                    "statusText": "Out of Stock",
                    "statusState": "Error"
                  },
                  {
                    "title": "Object 7",
                    "number": "700",
                    "unit": "AUD",
                    "intro": "Introduction Text 7",
                    
                    "attributes": [
                      { "value": "Best Seller" },
                      { "value": "30-Day Returns" }
                    ],
                    "statusText": "Available",
                    "statusState": "Success"
                  },
                  {
                    "title": "Object 8",
                    "number": "800",
                    "unit": "CNY",
                    "intro": "Introduction Text 8",
                   
                    "attributes": [
                      { "value": "Eco-Friendly" },
                      { "value": "Limited Edition" }
                    ],
                    "statusText": "Pending Approval",
                    "statusState": "Warning"
                  },
                  {
                    "title": "Object 9",
                    "number": "900",
                    "unit": "MXN",
                    "intro": "Introduction Text 9",
                    
                    "attributes": [
                      { "value": "Under Review" },
                      { "value": "Awaiting Shipment" }
                    ],
                    "statusText": "Processing",
                    "statusState": "Information"
                  },
                  {
                    "title": "Object 10",
                    "number": "1000",
                    "unit": "ZAR",
                    "intro": "Introduction Text 10",
                    
                    "attributes": [
                      { "value": "High Priority" },
                      { "value": "Expedited Shipping" }
                    ],
                    "statusText": "In Progress",
                    "statusState": "Warning"
                  },
                  {
      "title": "Object 11",
      "number": "1100",
      "unit": "USD",
      "intro": "Introduction Text 11",
     
      "attributes": [
        { "value": "Exclusive Product" },
        { "value": "Ships Tomorrow" }
      ],
      "statusText": "Hot Deal",
      "statusState": "Success"
    },
    {
      "title": "Object 12",
      "number": "1200",
      "unit": "EUR",
      "intro": "Introduction Text 12",
      
      "attributes": [
        { "value": "Premium Support" },
        { "value": "24/7 Availability" }
      ],
      "statusText": "Requires Attention",
      "statusState": "Warning"
    },
    {
      "title": "Object 13",
      "number": "1300",
      "unit": "INR",
      "intro": "Introduction Text 13",
      
      "attributes": [
        { "value": "Fast Shipping" },
        { "value": "High Ratings" }
      ],
      "statusText": "Popular Choice",
      "statusState": "Success"
    },
    {
      "title": "Object 14",
      "number": "1400",
      "unit": "GBP",
      "intro": "Introduction Text 14",
      
      "attributes": [
        { "value": "Health & Wellness" },
        { "value": "Certified Organic" }
      ],
      "statusText": "Limited Stock",
      "statusState": "Warning"
    },
    {
      "title": "Object 15",
      "number": "1500",
      "unit": "JPY",
      "intro": "Introduction Text 15",
 
      "attributes": [
        { "value": "Customizable" },
        { "value": "User Friendly" }
      ],
      "statusText": "Recommended",
      "statusState": "Success"
    },
    {
      "title": "Object 16",
      "number": "1600",
      "unit": "CAD",
      "intro": "Introduction Text 16",
     
      "attributes": [
        { "value": "Tech-Savvy" },
        { "value": "Latest Model" }
      ],
      "statusText": "New Release",
      "statusState": "Information"
    },
    {
      "title": "Object 17",
      "number": "1700",
      "unit": "AUD",
      "intro": "Introduction Text 17",
    
      "attributes": [
        { "value": "Travel-Friendly" },
        { "value": "Compact Design" }
      ],
      "statusText": "Upcoming",
      "statusState": "None"
    },
    {
      "title": "Object 18",
      "number": "1800",
      "unit": "CNY",
      "intro": "Introduction Text 18",
      
      "attributes": [
        { "value": "Fast Processing" },
        { "value": "Reliable Supplier" }
      ],
      "statusText": "Pending Confirmation",
      "statusState": "Warning"
    },
    {
      "title": "Object 19",
      "number": "1900",
      "unit": "MXN",
      "intro": "Introduction Text 19",
      
      "attributes": [
        { "value": "User Recommended" },
        { "value": "Top Rated" }
      ],
      "statusText": "Backordered",
      "statusState": "Error"
    },
    {
      "title": "Object 20",
      "number": "2000",
      "unit": "ZAR",
      "intro": "Introduction Text 20",
     
      "attributes": [
        { "value": "Bulk Discount" },
        { "value": "Flexible Payment Options" }
      ],
      "statusText": "On Sale",
      "statusState": "Success"
    },
    {
      "title": "Object 21",
      "number": "2100",
      "unit": "USD",
      "intro": "Introduction Text 21",
     
      "attributes": [
        { "value": "Flexible Returns" },
        { "value": "Eco-Friendly Packaging" }
      ],
      "statusText": "Processing",
      "statusState": "Information"
    },
    {
      "title": "Object 22",
      "number": "2200",
      "unit": "EUR",
      "intro": "Introduction Text 22",
     
      "attributes": [
        { "value": "AI-Powered Features" },
        { "value": "Custom Integrations" }
      ],
      "statusText": "In Development",
      "statusState": "Warning"
    }
            ];
            oModelData.ItemList = aArray;
            oModel.updateBindings(true);
        },

        // onAmountLiveChange: function (oEvent) {
        //     // Get the input value
        //     var sValue = oEvent.getParameter("value");
        //     var oInput = oEvent.getSource();
        //     var oMessageText = this.byId("validationMessage");

        //     // Define validation criteria (only positive numbers with up to 2 decimal places)
        //     var oAmountRegex = /^[0-9]+(\.[0-9]{1,2})?$/;

        //     // Perform validation
        //     if (oAmountRegex.test(sValue) || sValue === "") {
        //         // Valid input
        //         oInput.setValueState("None");
        //         oMessageText.setText("");
        //     } else {
        //         // Invalid input
        //         oInput.setValueState("Error");
        //         oMessageText.setText("Please enter a valid amount (e.g., 123.45).");
        //     }
        // }
        onItemSelect:function(oEvent){
            debugger;
            var oItem=oEvent.getSource().getBindingContext("oModelData").getObject()
            var oModel = this.getView().getModel("oModelData");
            var oModelData = oModel.getData();
            oModelData.NewDatainfo = oItem;
            oModelData.SFVisible = true
            oModel.updateBindings(true);
        },
        onSearch: function (oEvent) {
            var sQuery = oEvent.getParameters("newValue").newValue;
            var oFilter = new Filter({
                filters: [
                    new Filter("number", FilterOperator.Contains, sQuery),
                    new Filter("value", FilterOperator.Contains, sQuery)
                ]
            });
           var oList =  this.getView().byId("masterList");
           var oBinding = oList.getBinding("items");
            oBinding.filter([oFilter]);
            
        },
        formData: function () {
          var oModel = this.getView().getModel("oModelData");
          var oModelData = oModel.getData();
          var obj = {
              
              "SupplierName": "David",
              "Street": "23rd street",
              "HouseNumber":"22A",
              "ZIPCode": "DA123",
              "City":"Bengaluru",
              "Country": "India",
            }
            oModelData.Operation = "Create";
          oModelData.NewEmpinfo = obj;

          }
    });

});