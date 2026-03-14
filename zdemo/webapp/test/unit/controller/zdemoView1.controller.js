/*global QUnit*/

sap.ui.define([
	"comsapfiori/zdemo/controller/zdemoView1.controller"
], function (Controller) {
	"use strict";

	QUnit.module("zdemoView1 Controller");

	QUnit.test("I should test the zdemoView1 controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
