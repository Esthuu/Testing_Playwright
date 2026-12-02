import { Page, Locator } from "@playwright/test";

export class PaymentPage {

  page: Page;
  submitOrderButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.submitOrderButton = page.getByRole("button", { name: "SUBMIT ORDER" }).first();
  }

  /**
   * Returns the visible payment method text.
   * @param methodName payment method name
   */
  getPaymentMethod(methodName: string): Locator {
    return this.page.getByText(methodName).locator("visible=true").first();
  }

  /**
   * Returns a visible section heading of the review such as REVIEW YOUR CART.
   * @param heading heading text
   */
  getReviewHeading(heading: string): Locator {
    return this.page.getByText(heading, { exact: true }).locator("visible=true").first();
  }

  /**
   * Returns the visible product text shown in the review.
   * @param productName name of the product
   */
  getReviewProduct(productName: string): Locator {
    return this.page.getByText(productName).locator("visible=true").first();
  }

  /**
   * Returns the visible grand total line shown in the review.
   * @param label grand total label text
   */
  getGrandTotal(label: string): Locator {
    return this.page.getByText(label).locator("visible=true").first();
  }

  /**
   * Clicks Submit Order.
   */
  async clickSubmitOrder() {
    await this.submitOrderButton.click();
  }

}