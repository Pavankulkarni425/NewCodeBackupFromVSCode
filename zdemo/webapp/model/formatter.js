sap.ui.define([], function () {
    "use strict";

    return {
        colorText: function (value) {
            this.data("cssRowClass", "redRow", true);
            return value;
        },

        toUpper: function (value) {
            return value ? value.toUpperCase() : value;
        }
    };
});
