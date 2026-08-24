// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';
import { permission } from 'node:process';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  // retries :1, //for flaky test
  // workers :1,
  timeout: 30 * 1000, // this timeout for every test or 30 * 1000 0r 30000; test level timeout
  expect: {
    timeout: 12000, //timeout at global level, assertion level timeout
  },
  reporter: 'html',
  projects: [
    {
      name: 'safari',
      use: {
        // actionTimeout: 10 * 1000, //10 * 1000
        // navigationTimeout: 30 * 1000,
        browserName: 'webkit', //webkit for edge browser, firefox. chromium for chrome
        headless: true,
        screenshot: 'off',
        trace: 'retain-on-failure',   //if 'on' -- for every test you will get the traces, no matter it passed or failed
        // if 'off'  -- there will not be any traces
        ...devices['iPhone 11 Pro']
      }
    },
    {
      name: 'chrome',
      use: {
    // actionTimeout: 10 * 1000, //10 * 1000
    // navigationTimeout: 30 * 1000,
    browserName : 'chromium', //webkit for edge browser, firefox. chromium for chrome
    headless : false,
    screenshot : 'on',
    video : 'retain-on-failure',
    ignoreHttpsErrors : true,
    permissions : ['geolocation'],
    trace : 'retain-on-failure'   //if 'on' -- for every test you will get the traces, no matter it passed or failed
                          // if 'off'  -- there will not be any traces
    // viewport : {width:720,height:720}
  }
    }
    
  ]
  ,

});
module.exports = config
