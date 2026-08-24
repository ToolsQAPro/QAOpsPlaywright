//lecture - 91

// const { test, expect } = require('@playwright/test');
import {test, expect, Locator, Page} from '@playwright/test';

export class CartPage {

    cartProducts : Locator;
    checkoutBtn : Locator;
    page : Page;

    constructor(page:Page) {
        this.page = page;
        this.cartProducts = page.locator("div li").first();
        // this.cartProductName = page.locator("h3:has-text('ZARA COAT 3')");
        this.checkoutBtn = page.locator("text=Checkout");
    }

    async verifyProductIsDisplayed(productName:string) {
        await this.cartProducts.waitFor();
        const bool = await this.getProductLocator(productName).isVisible();
        expect(bool).toBeTruthy();
    }

    async Checkout()
    {
        await this.checkoutBtn.click();
    }

    getProductLocator(productName:string)
    {
       return this.page.locator("h3:has-text('"+productName+"')");
    }


}
module.exports = {CartPage};