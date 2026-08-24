// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  // retries :2,
  timeout: 30 * 1000, // this timeout for every test or 30 * 1000 0r 30000; test level timeout
  expect : {
  timeout: 12000, //timeout at global level, assertion level timeout
  },
  reporter : 'html',
  use: {
    actionTimeout: 10 * 1000, //10 * 1000
    navigationTimeout: 30 * 1000,
    browserName : 'chromium', //webkit for edge browser, firefox. chromium for chrome
    headless : false,
    screenshot : 'on',
    trace : 'retain-on-failure'   //if 'on' -- for every test you will get the traces, no matter it passed or failed
                          // if 'off'  -- there will not be any traces
  },

});
 module.exports = config
