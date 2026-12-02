import { test, expect } from "@playwright/test";
import testData from "../testdata/testdata.json";
import { HomePage } from "../pages/homePage";
import { ProductsPage } from "../pages/productsPage";
import { CartPage } from "../pages/cartPage";
import { CheckoutPage } from "../pages/checkoutPage";
import { ShippingPage } from "../pages/shippingPage";
import { PaymentPage } from "../pages/paymentPage";
import { verifyTotalsAreShown, buildUniqueEmail } from "../utils/commonUtils";

/**
 * Test description:
 * A new customer adds two products to the cart, checks out by creating
 * an account, selects a shipping method, pays by direct deposit and
 * submits the order. Amounts are verified only for presence.
 **/
test("Verify a new customer can add two products, create an account during checkout and place an order", async ({ page }) => {
  const homePage = new HomePage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const shippingPage = new ShippingPage(page);
  const paymentPage = new PaymentPage(page);

  const { first, second } = testData.products;
  const email = buildUniqueEmail(testData.billing.emailPrefix, testData.billing.emailDomain);

  await test.step('Step 1: Open the link and user is able to see "AcademyBugs.com" in the navigation bar', async () => {
    await homePage.openApplication();
    await homePage.closeTourTip();
    await expect(homePage.brandName).toBeVisible();
  });

  await test.step('Step 2: Click "Find Bugs" and user is able to see the product list', async () => {
    await homePage.clickFindBugs();
    await expect(productsPage.productLink(first.id)).toBeVisible();
    await expect(productsPage.productLink(second.id)).toBeVisible();
  });

  await test.step('Step 3: Click the first product and user is able to see "DNK Yellow Shoes" details page', async () => {
    await productsPage.openProduct(first.id);
    await expect(productsPage.productName(first.name)).toBeVisible();
  });

  await test.step('Step 4: Click "ADD TO CART" and user is able to see "DNK Yellow Shoes" in the shopping cart', async () => {
    await productsPage.setQuantity(first.quantity);
    await productsPage.addToCart();
    await expect(cartPage.cartProduct(first.name)).toBeVisible();
    await expect(cartPage.continueShoppingLink).toBeVisible();
  });

  await test.step('Step 5: Click "Continue Shopping" and user is able to see the home page with "Find Bugs"', async () => {
    await cartPage.clickContinueShopping();
    await expect(homePage.findBugsLink).toBeVisible();
  });

  await test.step('Step 6: Click "Find Bugs" again and user is able to see the product list', async () => {
    await homePage.clickFindBugs();
    await expect(productsPage.productLink(second.id)).toBeVisible();
  });

  await test.step('Step 7: Click the second product and user is able to see "Flamingo Tshirt" details page', async () => {
    await productsPage.openProduct(second.id);
    await expect(productsPage.productName(second.name)).toBeVisible();
  });

  await test.step('Step 8: Click "ADD TO CART" and user is able to see both products with "Cart Subtotal", "Shipping" and "Grand Total"', async () => {
    await productsPage.setQuantity(second.quantity);
    await productsPage.addToCart();
    await expect(cartPage.cartTotalsText).toBeVisible();
    await expect(cartPage.cartProduct(first.name)).toBeVisible();
    await expect(cartPage.cartProduct(second.name)).toBeVisible();
    await verifyTotalsAreShown(page);
  });

  await test.step('Step 9: Click "Checkout" and user is able to see the checkout details page with "First Name*"', async () => {
    await cartPage.clickCheckout();
    await expect(checkoutPage.firstNameInput).toBeVisible();
  });

  await test.step('Step 10: Enter billing details, tick create account and user is able to see the shipping step with "CONTINUE TO PAYMENT"', async () => {
    await checkoutPage.fillBillingDetails(testData.billing, email);
    await checkoutPage.createAccount(testData.account);
    await checkoutPage.continueToShipping();
    await expect(shippingPage.continueToPaymentButton).toBeVisible();
  });

  await test.step('Step 11: Select "Standard 7-10 Days" and user is able to see the totals', async () => {
    await shippingPage.selectShippingMethod(testData.shippingMethod.name);
    await verifyTotalsAreShown(page);
  });

  await test.step('Step 12: Click "CONTINUE TO PAYMENT" and user is able to see "Pay by Direct Deposit"', async () => {
    await shippingPage.continueToPayment();
    await expect(paymentPage.paymentMethod(testData.payment.method)).toBeVisible();
  });

  await test.step('Step 13: Check the review and user is able to see both products with "Grand Total"', async () => {
    await expect(paymentPage.reviewCartText).toBeVisible();
    await expect(paymentPage.reviewProduct(first.name)).toBeVisible();
    await expect(paymentPage.reviewProduct(second.name)).toBeVisible();
    await verifyTotalsAreShown(page);
  });

  await test.step('Step 14: Click "SUBMIT ORDER" and user is able to see "Testing site" message', async () => {
    await paymentPage.submitOrder();
    await expect(paymentPage.messageHeading).toBeVisible();
    await expect(paymentPage.storefrontText).toBeVisible();
    await expect(paymentPage.exploreText).toBeVisible();
  });
});