import { Page, Locator } from "@playwright/test";

export class ShippingPage {

  page: Page;
  shippingRadios: Locator;
  continueToPaymentButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.shippingRadios = page.getByRole("radio");
    this.continueToPaymentButton = page.getByRole("button", { name: "CONTINUE TO PAYMENT" }).first();
  }

  /**
   * Returns the visible text of a shipping method such as Standard 7-10 Days.
   * @param methodName shipping method name
   */
  getShippingMethodText(methodName: string): Locator {
    return this.page.getByText(methodName).locator("visible=true").first();
  }

  /**
   * Returns the radio button of a shipping method by its position in the list.
   * The methods are listed in this order: Standard 7-10 Days, In-Store Pickup,
   * Priority 3 Day, Ground 5-7 Days, Priority 2 Day and Next Day Air.
   * @param index position of the method starting from 0
   */
  getShippingMethod(index: number): Locator {
    return this.shippingRadios.nth(index);
  }

  /**
   * Selects a shipping method by its position in the list.
   * @param index position of the method starting from 0
   */
  async selectShippingMethod(index: number) {
    await this.getShippingMethod(index).check();
  }

  /**
   * Returns a visible label from the totals section.
   * @param label label text such as Shipping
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
   * Clicks Continue to Payment.
   */
  async clickContinueToPayment() {
    await this.continueToPaymentButton.click();
  }

}