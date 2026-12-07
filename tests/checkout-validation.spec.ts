import {test, expect} from '../fixtures/fixtures';
import {users} from '../test_data/users';
import { checkoutData, checkoutPrices} from '../test_data/checkout_data';

test.describe('Standard User Checkout Flow', () => {

    test.beforeEach(async ({prepareCheckout, checkoutPage, page}) => {
        await prepareCheckout(users.standard_user);});
    
    test('Reject checkout with missing first name', async ({
        checkoutPage, page}) => {
        await checkoutPage.fillCheckoutInformation(
            checkoutData.invalidCustomer.firstName,
            checkoutData.invalidCustomer.lastName, 
            checkoutData.invalidCustomer.postalCode);
    await checkoutPage.clickContinue();
    await expect(page.getByText('Error: First Name is required')).toBeVisible();
    });

    test('Reject checkout with missing last name', async ({
        checkoutPage, page}) => {
        await checkoutPage.fillCheckoutInformation( 
            checkoutData.validCustomer.firstName,
            checkoutData.invalidCustomer.lastName,
            checkoutData.invalidCustomer.postalCode);
    await checkoutPage.clickContinue();
    await expect(page.getByText('Error: Last Name is required')).toBeVisible();
    });

    test('Reject checkout with missing postal code', async ({
        checkoutPage, page}) => {
        await checkoutPage.fillCheckoutInformation(
            checkoutData.validCustomer.firstName,
            checkoutData.validCustomer.lastName,
            checkoutData.invalidCustomer.postalCode);
    await checkoutPage.clickContinue();
    await expect(page.getByText('Error: Postal Code is required')).toBeVisible();
    }); 
          
});