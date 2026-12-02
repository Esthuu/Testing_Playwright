import { test, expect } from "@playwright/test";
import * as fs from "fs";
import { HomePage } from "../pages/homePage";
import { ProductListingPage } from "../pages/productListingPage";
import { ProductDetailsPage } from "../pages/productDetailsPage";
import { CartPage } from "../pages/cartPage";
import { CheckoutPage } from "../pages/checkoutPage";
import { ShippingPage } from "../pages/shippingPage";
import { PaymentPage } from "../pages/paymentPage";
import { OrderPage } from "../pages/orderPage";

const testData = JSON.parse(fs.readFileSync("testData/testData.json", "utf-8"));

/**
 * Common description for all the tests in this file:
 * A customer opens AcademyBugs.com, adds products to the cart, checks out with
 * billing details, creates an account, selects shipping and payment, reviews
 * the order and submits it.
 * More tests of the order flow can be added inside this describe.
 */
test.describe("AcademyBugs - Place an order as a new customer", () => {

  /**
   * TC-ORDER-01
   * A new customer adds two products, creates an account during checkout
   * and submits the order.
   */
  test("TC-ORDER-01 - Verify a new customer can add two products, create an account during checkout and place an order", async ({ page }) => {

    const homePage = new HomePage(page);
    const productListingPage = new ProductListingPage(page);
    const productDetailsPage = new ProductDetailsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const shippingPage = new ShippingPage(page);
    const paymentPage = new PaymentPage(page);
    const orderPage = new OrderPage(page);

    // timestamp is added so a new account can be created on every run
    const email = testData.billing.email.replace("@", `${Date.now()}@`);

    await test.step("Step 1: Open the link https://academybugs.com/", async () => {
      await homePage.openApplication();
      await homePage.closeWelcomePopup();

      await expect(homePage.getBrand(testData.labels.brand), "When link opens user able to see AcademyBugs.com to be visible").toBeVisible();
    });

    await test.step("Step 2: Click Find Bugs on the navigation bar", async () => {
      await homePage.clickFindBugs();

      await expect(productListingPage.getFirstProduct(), "When Find Bugs is clicked user able to see the list of products to be visible").toBeVisible();
    });

    await test.step("Step 3: Click the product DNK Yellow Shoes", async () => {
      await productListingPage.openProduct(testData.products.first);

      await expect(productDetailsPage.getProductTitle(testData.products.first), "When product is clicked user able to see DNK Yellow Shoes details page to be visible").toBeVisible();
    });

    await test.step("Step 4: Click Add to Cart", async () => {
      await productDetailsPage.clickAddToCart();

      await expect(page, "When Add to Cart is clicked user able to see the Shopping Cart page").toHaveURL(/cart/);
      await expect(cartPage.getCartProduct(testData.products.first), "When product is added user able to see DNK Yellow Shoes in the cart to be visible").toBeVisible();
    });

    await test.step("Step 5: Click Continue Shopping", async () => {
      await cartPage.clickContinueShopping();

      await expect(homePage.findBugsLink, "When Continue Shopping is clicked user able to see Find Bugs navigation link to be visible").toBeVisible();
    });

    await test.step("Step 6: Click Find Bugs on the navigation bar", async () => {
      await homePage.clickFindBugs();

      await expect(productListingPage.getFirstProduct(), "When Find Bugs is clicked user able to see the list of products to be visible").toBeVisible();
    });

    await test.step("Step 7: Click the product Flamingo Tshirt", async () => {
      await productListingPage.openProduct(testData.products.second);

      await expect(productDetailsPage.getProductTitle(testData.products.second), "When product is clicked user able to see Flamingo Tshirt details page to be visible").toBeVisible();
    });

    await test.step("Step 8: Click Add to Cart", async () => {
      await productDetailsPage.clickAddToCart();

      await expect(cartPage.getCartProduct(testData.products.first), "When second product is added user able to see DNK Yellow Shoes in the cart to be visible").toBeVisible();
      await expect(cartPage.getCartProduct(testData.products.second), "When second product is added user able to see Flamingo Tshirt in the cart to be visible").toBeVisible();
      await expect(cartPage.getTotalsLabel(testData.labels.cartSubtotal), "When both products are added user able to see Cart Subtotal to be visible").toBeVisible();
      await expect(cartPage.getGrandTotal(testData.labels.grandTotal), "When both products are added user able to see Grand Total to be visible").toBeVisible();
    });

    await test.step("Step 9: Click Checkout", async () => {
      await cartPage.clickCheckout();

      await expect(checkoutPage.countrySelect, "When Checkout is clicked user able to see the Checkout Details page with Country to be visible").toBeVisible();
    });

    await test.step("Step 10: Enter billing details, tick Create Account, enter password and click Continue", async () => {
      await checkoutPage.fillBillingDetails(testData.billing, email);
      await checkoutPage.createAccount(testData.billing, testData.account.password);
      await checkoutPage.clickContinueToShipping();

      await expect(page, "When account is created user able to see the Shipping step").toHaveURL(/checkout_shipping/);
      await expect(shippingPage.getShippingMethod(testData.shipping.methodIndex), "When Shipping step opens user able to see the shipping methods to be visible").toBeVisible();
    });

    await test.step("Step 11: Select Standard 7-10 Days and observe the totals", async () => {
      await shippingPage.selectShippingMethod(testData.shipping.methodIndex);

      await expect(shippingPage.getShippingMethod(testData.shipping.methodIndex), "When shipping method is selected user able to see Standard 7-10 Days to be checked").toBeChecked();
      await expect(shippingPage.getTotalsLabel(testData.labels.shipping), "When shipping method is selected user able to see Shipping amount to be visible").toBeVisible();
      await expect(shippingPage.getGrandTotal(testData.labels.grandTotal), "When shipping method is selected user able to see Grand Total to be visible").toBeVisible();
    });

    await test.step("Step 12: Click Continue to Payment", async () => {
      await shippingPage.clickContinueToPayment();

      await expect(paymentPage.getPaymentMethod(testData.payment.method), "When Continue to Payment is clicked user able to see Pay by Direct Deposit to be visible").toBeVisible();
    });

    await test.step("Step 13: Observe the Grand Total on the review", async () => {
      await expect(paymentPage.getReviewHeading(testData.labels.reviewCart), "When payment page opens user able to see REVIEW YOUR CART to be visible").toBeVisible();
      await expect(paymentPage.getReviewProduct(testData.products.first), "When review opens user able to see DNK Yellow Shoes to be visible").toBeVisible();
      await expect(paymentPage.getReviewProduct(testData.products.second), "When review opens user able to see Flamingo Tshirt to be visible").toBeVisible();
      await expect(paymentPage.getReviewHeading(testData.labels.reviewTotals), "When review opens user able to see REVIEW CART TOTALS to be visible").toBeVisible();
      await expect(paymentPage.getGrandTotal(testData.labels.grandTotal), "When review opens user able to see Grand Total to be visible").toBeVisible();
    });

    await test.step("Step 14: Click Submit Order", async () => {
      await paymentPage.clickSubmitOrder();

      await expect(orderPage.getMessageHeading(testData.labels.testingSiteHeading), "When Submit Order is clicked user able to see Testing site message to be visible").toBeVisible();
    });

  });

});