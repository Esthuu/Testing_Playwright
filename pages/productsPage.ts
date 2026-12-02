import { Page, Locator } from "@playwright/test";

export class ProductsPage {
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly plusButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.getByRole("button", {
      name: "ADD TO CART",
    });
    this.plusButton = page.getByRole("button", {
      name: "+",
    });
  }

  // Product image link, located by the product id used on academybugs.com
  productLink(productId: string): Locator {
    return this.page
      .locator(`#ec_product_image_effect_${productId}`)
      .getByRole("link")
      .filter({ hasText: /^$/ });
  }

  productName(productName: string): Locator {
    return this.page.getByText(productName).first();
  }

  async openProduct(productId: string): Promise<void> {
    await this.productLink(productId).click();
  }

  // The quantity starts at 1, so click "+" (quantity - 1) times
  async setQuantity(quantity: number): Promise<void> {
    for (let count = 1; count < quantity; count++) {
      await this.plusButton.click();
    }
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  // Open a product, set quantity and add it to the cart
  async addProduct(productId: string, quantity: number = 1): Promise<void> {
    await this.openProduct(productId);
    await this.setQuantity(quantity);
    await this.addToCart();
  }
}

// Default export too, so both import styles work
export default ProductsPage;