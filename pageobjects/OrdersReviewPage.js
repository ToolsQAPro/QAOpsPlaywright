//Lecture - 91
const { expect } = require('@playwright/test');

class OrdersReviewPage {

    constructor(page) {
        this.page = page;
        this.selectCountry = page.locator("[placeholder*='Country']");
        this.dropdown = page.locator(".ta-results");
        this.emailId = page.locator(".user__name [type='text']").first();
        this.palceOrderBtn = page.locator(".action__submit");
        this.orderConfirmationText = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted")

    }

    async searchCountryAndSelect(countryCode, countryName) {
        await this.selectCountry.type(countryCode, { delay: 100 }); //pressSequencially
        await this.dropdown.waitFor();
        const optionsCount = await this.dropdown.locator("button").count();
        for (let i = 0; i < optionsCount; ++i) {
            const text = await this.dropdown.locator("button").nth(i).textContent();
            if (text.trim() === countryName) //text.includes(India)
            {
                await this.dropdown.locator("button").nth(i).click();
                break;
            }
        }


    }

    async verifyEmailId(username) {

        await expect(this.emailId).toHaveText(username);

    }

    async submitAndGetOrdeId() {
        await this.palceOrderBtn.click();
        await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. ");
        return await this.orderId.textContent();
    }

}
module.exports = { OrdersReviewPage };