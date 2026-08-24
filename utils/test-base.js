const base = require('@playwright/test');



exports.customtest = base.test.extend(
    {
        testDataForOrder: {
            username: "helloindia@gmail.com",
            password: "Learning@830$3mK2",
            productName: "iphone 13 pro"
        }

    }

)