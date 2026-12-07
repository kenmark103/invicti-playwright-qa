import {test as base } from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {InventoryPage} from '../pages/InventoryPage';
import {CartPage} from '../pages/CartPage';
import {CheckoutPage} from '../pages/CheckoutPage';

type AppFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;

    prepareCheckout: (user: TestUser) => Promise<void>;
};

type TestUser = {
    username: string;
    password: string;
};

export const test = base.extend<AppFixtures>({
    loginPage: async ({page}, use) => {
        const loginPage = new LoginPage(page);  
        await use(loginPage);
    },
    inventoryPage: async ({page}, use) => {
        const inventoryPage = new InventoryPage(page);
        await use(inventoryPage);
    },
    cartPage: async ({page}, use) => {
        const cartPage = new CartPage(page);    
        await use(cartPage);
    },
    checkoutPage: async ({page}, use) => {
        const checkoutPage = new CheckoutPage(page);
        await use(checkoutPage);
    },
    prepareCheckout: async ({loginPage, inventoryPage, cartPage, checkoutPage}, use) => {
        const prepareCheckout = async (user: TestUser) => {
            await loginPage.goto();
            await loginPage.login(user.username, user.password);
            await inventoryPage.verifyProductsPage();
            await inventoryPage.addBackpackToCart();
            await inventoryPage.verifyCartBargeCount(1);
            await inventoryPage.opencart();
            await cartPage.verifyProduct('Sauce Labs Backpack');
            await cartPage.proceedToCheckout();
        };
        await use(prepareCheckout);
    },
});

export {expect} from '@playwright/test';