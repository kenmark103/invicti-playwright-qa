import {Locator, Page, expect} from '@playwright/test';

export class CheckoutPage {
    readonly page: Page
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator

    readonly continueButton: Locator;
    readonly finishButton: Locator;

    readonly subtotal: Locator;
    readonly tax: Locator
    readonly total: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
        this.continueButton = page.getByRole('button', { name: 'continue' });
        this.finishButton = page.getByRole('button', { name: 'finish' });
        this.subtotal = page.getByTestId('subtotal-label');
        this.tax = page.getByTestId('tax-label');
        this.total = page.getByTestId('total-label');
    }

    async fillCheckoutInformation(firstName: string, lastName: string, postalCode: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    async verifyCheckoutInformation(firstName: string, lastName: string, postalCode: string) {
        await expect(this.firstNameInput).toHaveValue(firstName);
        await expect(this.lastNameInput).toHaveValue(lastName);
        await expect(this.postalCodeInput).toHaveValue(postalCode);
    }

    async cancelCheckout() {
        await this.page.getByRole('button', { name: 'cancel' }).click();
    }

    async clickContinue() {
        await this.continueButton.click();
    }
    async verifyOverviewPage() {   
        await expect(this.page.getByText('Overview')).toBeVisible();
    }

    async verifyProduct(productName: string) {
        await expect(this.page.getByText(productName, { exact: true })).toBeVisible();
    }

    async verifyPrices(subtotal: string, tax: string, total: string) {
        await expect(this.subtotal).toContainText(subtotal);
        await expect(this.tax).toContainText(tax);
        await expect(this.total).toContainText(total);
    }

    async clickFinish() {
        await this.finishButton.click();
    }

    async verifyCheckoutComplete() {
        await expect(this.page.getByText('Thank you for your order!')).toBeVisible();
    }
}