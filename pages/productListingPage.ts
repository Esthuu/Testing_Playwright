import { Page, Locator } from "@playwright/test";

export class ProductListingPage {

  page: Page;
  productCards: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCards = page.locator(".ec_product_li");
  }

  /**
   * Returns the first product shown in the product list.
   */
  getFirstProduct(): Locator {
    return this.productCards.first();
  }

  /**
   * Opens the product details page of the given product.
   * @param productName name of the product to open
   */
  async openProduct(productName: string) {
    await this.productCards
      .filter({ hasText: productName })
      .first()
      .locator("a")
      .first()
      .click();
  }

}