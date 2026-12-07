import {test, expect} from '../fixtures/fixtures';
import {users} from '../test_data/users';

import { checkoutData, checkoutPrices} from '../test_data/checkout_data';

test.describe('Standard User Checkout Flow', () => {
    test('should complete checkout successfully', async ({prepareCheckout, checkoutPage, page}) => {
        await prepareCheckout(users.standard_user);
        await checkoutPage.fillCheckoutInformation(
            checkoutData.validCustomer.firstName, 
            checkoutData.validCustomer.lastName, 
            checkoutData.validCustomer.postalCode);
        await checkoutPage.verifyCheckoutInformation(
            checkoutData.validCustomer.firstName, 
            checkoutData.validCustomer.lastName,
            checkoutData.validCustomer.postalCode);
        await checkoutPage.clickContinue();
        await checkoutPage.verifyOverviewPage();

        await checkoutPage.verifyProduct('Sauce Labs Backpack');

        await checkoutPage.verifyPrices(
            checkoutPrices.backpack.subtotal, 
            checkoutPrices.backpack.tax,
            checkoutPrices.backpack.total);
        await checkoutPage.clickFinish();
        await checkoutPage.verifyCheckoutComplete();
    });

    test('cancel checkout and return to cart', async ({
        prepareCheckout, checkoutPage, cartPage, page}) => {
        await prepareCheckout(users.standard_user);
        await checkoutPage.cancelCheckout();
        await cartPage.verifyProduct('Sauce Labs Backpack');
    });
});