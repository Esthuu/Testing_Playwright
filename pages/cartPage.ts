import { Page, Locator } from "@playwright/test";

export class CartPage {

  page: Page;
  continueShoppingLink: Locator;
  checkoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.continueShoppingLink = page.getByRole("link", { name: "Continue Shopping" });
    this.checkoutLink = page.getByRole("link", { name: "Checkout" });
  }

  /**
   * Returns the visible product text shown in the cart.
   * @param productName name of the product
   */
  getCartProduct(productName: string): Locator {
    return this.page.getByText(productName).locator("visible=true").first();
  }

  /**
   * Returns a visible label from the cart totals section.
   * @param label label text such as Cart Totals or Cart Subtotal
   */
  getTotalsLabel(label: string): Locator {
    return this.page.getByText(label, { exact: true }).locator("visible=true").first();
  }

  /**
   * Returns the visible grand total line which has the amount.
   * @param label grand total label text
   */
  getGrandTotal(label: string): Locator {
    return this.page.getByText(label).locator("visible=true").first();
  }

  /**
   * Clicks Continue Shopping.
   */
  async clickContinueShopping() {
    await this.continueShoppingLink.click();
  }

  /**
   * Clicks Checkout.
   */
  async clickCheckout() {
    await this.checkoutLink.click();
  }

}