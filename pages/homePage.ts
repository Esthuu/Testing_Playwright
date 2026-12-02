import { Page, Locator } from "@playwright/test";

export class HomePage {

  page: Page;
  closePopupButton: Locator;
  findBugsLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.closePopupButton = page.getByRole("button", { name: "×" });
    this.findBugsLink = page.getByRole("link", { name: "Find Bugs" });
  }

  /**
   * Opens the application using the url from the env file.
   */
  async openApplication() {
    await this.page.goto(process.env.BASE_URL as string);
  }

  /**
   * Closes the welcome popup if it is displayed.
   */
  async closeWelcomePopup() {
    try {
      await this.closePopupButton.click({ timeout: 5000 });
    } catch {
      // popup not displayed, nothing to close
    }
  }

  /**
   * Returns the brand text shown in the navigation bar.
   * @param brand brand text to look for
   */
  getBrand(brand: string): Locator {
    return this.page.getByText(brand).first();
  }

  /**
   * Clicks Find Bugs on the navigation bar.
   */
  async clickFindBugs() {
    await this.findBugsLink.click();
  }

}