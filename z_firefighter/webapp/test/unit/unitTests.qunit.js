/* global QUnit */
// https://api.qunitjs.com/config/autostart/
QUnit.config.autostart = false;

sap.ui.require([
	"comsapfiori/z_firefighter/test/unit/AllTests"
], function (Controller) {
	"use strict";
	QUnit.start();
});