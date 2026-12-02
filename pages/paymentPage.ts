import { Page, Locator } from "@playwright/test";
import testData from "../testdata/testdata.json";

export class PaymentPage {
  page: Page;
  reviewCartText: Locator;
  submitOrderButton: Locator;
  messageHeading: Locator;
  storefrontText: Locator;
  exploreText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.reviewCartText = page.getByText("REVIEW YOUR CART");
    this.submitOrderButton = page.getByRole("button", { name: "SUBMIT ORDER" });
    this.messageHeading = page.getByRole("heading", { name: testData.orderMessages.heading });
    this.storefrontText = page.getByText(testData.orderMessages.storefront);
    this.exploreText = page.getByText(testData.orderMessages.explore);
  }

  /**
   * Returns the payment method option.
   * @param methodName - payment method text
   * @returns payment method locator
   **/
  paymentMethod(methodName: string): Locator {
    return this.page.getByText(methodName).first();
  }

  /**
   * Returns a product shown in the order review.
   * @param productName - name of the product
   * @returns review product locator
   **/
  reviewProduct(productName: string): Locator {
    return this.page.getByText(productName).first();
  }

  /**
   * Clicks Submit Order.
   **/
  async submitOrder() {
    await this.submitOrderButton.click();
  }
}