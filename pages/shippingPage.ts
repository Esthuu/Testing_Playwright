import { Page, Locator } from "@playwright/test";

export class ShippingPage {
  page: Page;
  continueToPaymentButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.continueToPaymentButton = page.getByRole("button", { name: "CONTINUE TO PAYMENT" });
  }

  /**
   * Returns the shipping method option.
   * @param methodName - shipping method text
   * @returns shipping method locator
   **/
  shippingMethod(methodName: string): Locator {
    return this.page.getByText(methodName).first();
  }

  /**
   * Selects the given shipping method.
   * @param methodName - shipping method text
   **/
  async selectShippingMethod(methodName: string) {
    await this.shippingMethod(methodName).click();
  }

  /**
   * Clicks Continue to Payment.
   **/
  async continueToPayment() {
    await this.continueToPaymentButton.click();
  }
}