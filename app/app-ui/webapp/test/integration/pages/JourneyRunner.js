sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"appui/test/integration/pages/locationProjectionList",
	"appui/test/integration/pages/locationProjectionObjectPage"
], function (JourneyRunner, locationProjectionList, locationProjectionObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('appui') + '/test/flpSandbox.html#appui-tile',
        pages: {
			onThelocationProjectionList: locationProjectionList,
			onThelocationProjectionObjectPage: locationProjectionObjectPage
        },
        async: true
    });

    return runner;
});

