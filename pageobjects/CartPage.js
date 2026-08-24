//lecture - 91

const { expect } = require('@playwright/test');

class CartPage {

    constructor(page) {
        this.page = page;
        this.cartProducts = page.locator("div li").first();
        // this.cartProductName = page.locator("h3:has-text('ZARA COAT 3')");
        this.checkoutBtn = page.locator("text=Checkout");
    }

    async verifyProductIsDisplayed(productName) {
        await this.cartProducts.waitFor();
        const bool = await this.getProductLocator(productName).isVisible();
        expect(bool).toBeTruthy();
    }

    async Checkout()
    {
        await this.checkoutBtn.click();
    }

    getProductLocator(productName)
    {
       return this.page.locator("h3:has-text('"+productName+"')");
    }


}
module.exports = {CartPage};

