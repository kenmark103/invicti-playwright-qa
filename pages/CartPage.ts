import {Page, Locator, expect} from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkoutButton = page.getByRole('button', { name: 'checkout' });
    }

    async verifyProduct(productName: string) {
        await expect(this.page.getByText(productName, { exact: true })).toBeVisible();
    }

    async verifyItemCount(expectedCount: number) {
        await expect(this.page.getByTestId('shopping-cart-badge')).toHaveText(expectedCount.toString());
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }   

}