import { Page, Locator } from "@playwright/test";
import testData from "../testdata/testdata.json";

export class CheckoutPage {
  page: Page;
  countryDropdown: Locator;
  stateDropdown: Locator;
  firstNameInput: Locator;
  lastNameInput: Locator;
  addressInput: Locator;
  cityInput: Locator;
  zipCodeInput: Locator;
  phoneInput: Locator;
  emailInput: Locator;
  retypeEmailInput: Locator;
  createAccountCheckbox: Locator;
  contactFirstNameInput: Locator;
  contactLastNameInput: Locator;
  passwordInput: Locator;
  retypePasswordInput: Locator;
  continueToShippingButtons: Locator;
  continueToPaymentButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.countryDropdown = page.locator("#ec_cart_billing_country");
    this.stateDropdown = page.locator(`#ec_cart_billing_state_${testData.billing.countryCode}`);
    this.firstNameInput = page.getByRole("textbox", { name: "First Name*" });
    this.lastNameInput = page.getByRole("textbox", { name: "Last Name*" });
    this.addressInput = page.getByRole("textbox", { name: "Address*" });
    this.cityInput = page.getByRole("textbox", { name: "City*" });
    this.zipCodeInput = page.getByRole("textbox", { name: "Zip Code*" });
    this.phoneInput = page.getByRole("textbox", { name: "Phone*" });
    this.emailInput = page.getByRole("textbox", { name: "Email*", exact: true });
    this.retypeEmailInput = page.getByRole("textbox", { name: "Retype Email*" });
    this.createAccountCheckbox = page.locator("#ec_create_account_selector");
    this.contactFirstNameInput = page.locator("#ec_contact_first_name");
    this.contactLastNameInput = page.locator("#ec_contact_last_name");
    this.passwordInput = page.getByRole("textbox", { name: "Password*", exact: true });
    this.retypePasswordInput = page.getByRole("textbox", { name: "Retype Password*" });
    this.continueToShippingButtons = page.getByRole("button", { name: "CONTINUE TO SHIPPING" });
    this.continueToPaymentButton = page.getByRole("button", { name: "CONTINUE TO PAYMENT" });
  }

  /**
   * Fills the billing address section.
   * @param billing - billing data from the json file
   * @param email - unique email used for the order
   **/
  async fillBillingDetails(billing: typeof testData.billing, email: string) {
    await this.countryDropdown.selectOption(billing.countryCode);
    await this.firstNameInput.fill(billing.firstName);
    await this.lastNameInput.fill(billing.lastName);
    await this.addressInput.fill(billing.address);
    await this.cityInput.fill(billing.city);
    await this.stateDropdown.selectOption(billing.stateCode);
    await this.zipCodeInput.fill(billing.zipCode);
    await this.phoneInput.fill(billing.phone);
    await this.emailInput.fill(email);
    await this.retypeEmailInput.fill(email);
  }

  /**
   * Ticks Create Account and fills the account details.
   * @param account - account data from the json file
   **/
  async createAccount(account: typeof testData.account) {
    await this.createAccountCheckbox.check();
    await this.contactFirstNameInput.fill(account.firstName);
    await this.contactLastNameInput.fill(account.lastName);
    await this.passwordInput.fill(account.password);
    await this.retypePasswordInput.fill(account.password);
  }

  /**
   * Clicks Continue to Shipping. If the page stays on billing,
   * the second continue button is clicked as well.
   **/
  async continueToShipping() {
    await this.continueToShippingButtons.first().click();

    const isShippingStepShown = await this.continueToPaymentButton
      .waitFor({ state: "visible", timeout: 5000 })
      .then(() => true)
      .catch(() => false);

    if (!isShippingStepShown) {
      await this.continueToShippingButtons.nth(1).click();
    }
  }
}