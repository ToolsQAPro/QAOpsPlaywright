// const base = require('@playwright/test');
import {test as baseTest} from '@playwright/test';

interface TestDataForOrder {
    username: string;
    password: string;
    productName: string;
};

export const customTest = baseTest.extend<{testDataForOrder:TestDataForOrder}>(
    {
        testDataForOrder:{
            username: "helloindia@gmail.com",
            password: "Learning@830$3mK2",
            productName: "iphone 13 pro"
        }

    }

)