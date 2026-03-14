/* global QUnit */
// https://api.qunitjs.com/config/autostart/
QUnit.config.autostart = false;

sap.ui.require([
	"comsapfiori/zkukaag_demo/test/unit/AllTests"
], function (Controller) {
	"use strict";
	QUnit.start();
});