import { Page, Locator } from "@playwright/test";

export class ProductDetailsPage {

  page: Page;
  addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.getByRole("button", { name: "ADD TO CART" });
  }

  /**
   * Returns the visible product title shown on the details page.
   * The page has a hidden copy of the title, so only the visible one is used.
   * @param productName name of the product
   */
  getProductTitle(productName: string): Locator {
    return this.page.getByRole("heading", { name: productName }).locator("visible=true").first();
  }

  /**
   * Clicks the Add to Cart button.
   */
  async clickAddToCart() {
    await this.addToCartButton.click();
  }

}