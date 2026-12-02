import { Page, Locator } from "@playwright/test";

export class OrderPage {

  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Returns the message heading shown after the order is submitted.
   * @param heading heading text
   */
  getMessageHeading(heading: string): Locator {
    return this.page.getByRole("heading", { name: heading });
  }

}