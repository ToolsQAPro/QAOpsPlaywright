module.exports = { default: '--publish-quiet'}

//we covered - rerun feature, html report, tags, hooks,tagged hooks, scenario outline, data driven, screenshot taking,
// below are commnads to run the tests
//npx cucumber-js features/Ecommerce.feature --parallel 2 --exit --format html:cucumber-report.html

//npx cucumber-js features/Ecommerce.feature --parallel 2 --exit 

//npx cucumber-js --tags "@Smoke" --exit

//npx cucumber-js features/ErrorValidations.feature --exit

//npx cucumber-js --tags "@Regression" --retry 1  --exit --format html:cucumber-report.html   

//Cucumber framework --> //npm run <script_name> example --> npm run CucumberRegression ; this is mention in package.json file

//mocha freamework --> //npm run regression

//below is azure command in parallel 
//npx playwright test --config=playwright.service.config.js --workers=2