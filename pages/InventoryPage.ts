import {Locator, Page, expect} from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly productsTitle: Locator;
    readonly cartLink: Locator;
    readonly cartBarge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productsTitle = page.getByText('Products');
        this.cartLink = page.getByTestId('shopping-cart-link');
        this.cartBarge = page.getByTestId('shopping-cart-badge');
    }

    async verifyProductsPage() {
        await expect(this.productsTitle).toBeVisible();
    }

    async addBackpackToCart() {
        await this.page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    }

    async verifyCartBargeCount(expectedCount: number) {
        await expect(this.cartBarge).toHaveText(expectedCount.toString());
    }

    async opencart() {
        await this.cartLink.click();
    }

}