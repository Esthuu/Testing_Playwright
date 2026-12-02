import { Page, Locator } from "@playwright/test";

export class CartPage {
  page: Page;
  continueShoppingLink: Locator;
  checkoutLink: Locator;
  cartTotalsText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.continueShoppingLink = page.getByRole("link", { name: "Continue Shopping" });
    this.checkoutLink = page.getByRole("link", { name: "Checkout" });
    this.cartTotalsText = page.getByText("Cart Totals");
  }

  /**
   * Returns a product shown in the cart.
   * @param productName - name of the product
   * @returns cart product locator
   **/
  cartProduct(productName: string): Locator {
    return this.page.getByText(productName).first();
  }

  /**
   * Clicks Continue Shopping to go back to the home page.
   **/
  async clickContinueShopping() {
    await this.continueShoppingLink.click();
  }

  /**
   * Clicks the Checkout link.
   **/
  async clickCheckout() {
    await this.checkoutLink.click();
  }
}