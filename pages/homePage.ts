import { Page, Locator } from "@playwright/test";
import testData from "../testdata/testdata.json";

export class HomePage {
  page: Page;
  brandName: Locator;
  findBugsLink: Locator;
  closeTipButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.brandName = page.getByText(testData.home.brandName).first();
    this.findBugsLink = page.getByRole("link", { name: testData.home.findBugsLink });
    this.closeTipButton = page.getByRole("button", { name: "×" });
  }

  /**
   * Opens the application using the base url from the env file.
   **/
  async openApplication() {
    await this.page.goto(process.env.BASE_URL as string);
  }

  /**
   * Closes the tour tip popup only when it is shown.
   **/
  async closeTourTip() {
    const isTipShown = await this.closeTipButton
      .waitFor({ state: "visible", timeout: 5000 })
      .then(() => true)
      .catch(() => false);

    if (isTipShown) {
      await this.closeTipButton.click();
    }
  }

  /**
   * Clicks the Find Bugs link on the navigation bar.
   **/
  async clickFindBugs() {
    await this.findBugsLink.click();
  }
}