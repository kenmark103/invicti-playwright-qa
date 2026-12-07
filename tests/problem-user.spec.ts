import {test, expect} from '../fixtures/fixtures';
import {users} from '../test_data/users';

import { checkoutData, checkoutPrices} from '../test_data/checkout_data';

test.describe('Problem User Checkout Flow', () => {

    test('verify information fields retain values', async ({prepareCheckout, checkoutPage, page}) => {
        await prepareCheckout(users.problem_user);
        await checkoutPage.fillCheckoutInformation(
            checkoutData.validCustomer.firstName, 
            checkoutData.validCustomer.lastName, 
            checkoutData.validCustomer.postalCode);
        await checkoutPage.verifyCheckoutInformation(
            checkoutData.validCustomer.firstName, 
            checkoutData.validCustomer.lastName,
            checkoutData.validCustomer.postalCode);
        });
    
    test('complete backpack checkout successfully', async ({prepareCheckout, checkoutPage, page}) => {
        await prepareCheckout(users.problem_user);
        await checkoutPage.fillCheckoutInformation(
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
});