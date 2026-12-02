import { Page, Locator } from "@playwright/test";

export class CheckoutPage {

  page: Page;
  countrySelect: Locator;
  stateSelect: Locator;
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
  continueToShippingButton: Locator;
  shippingOptions: Locator;

  constructor(page: Page) {
    this.page = page;
    this.countrySelect = page.locator("#ec_cart_billing_country");
    this.stateSelect = page.locator("select[id^='ec_cart_billing_state']:visible");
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
    this.continueToShippingButton = page.getByRole("button", { name: "CONTINUE TO SHIPPING" });
    this.shippingOptions = page.getByRole("radio");
  }

  /**
   * Fills the billing details on the checkout details page.
   * @param billing billing data from the json file
   * @param email email to be used for this run
   */
  async fillBillingDetails(billing: Record<string, string>, email: string) {
    await this.countrySelect.selectOption({ label: billing.country });
    await this.firstNameInput.fill(billing.firstName);
    await this.lastNameInput.fill(billing.lastName);
    await this.addressInput.fill(billing.address);
    await this.cityInput.fill(billing.city);
    await this.stateSelect.selectOption({ label: billing.state });
    await this.zipCodeInput.fill(billing.zipCode);
    await this.phoneInput.fill(billing.phone);
    await this.emailInput.fill(email);
    await this.retypeEmailInput.fill(email);
  }

  /**
   * Ticks Create Account and fills the account details.
   * @param billing billing data from the json file
   * @param password password from the json file
   */
  async createAccount(billing: Record<string, string>, password: string) {
    await this.createAccountCheckbox.check();
    await this.contactFirstNameInput.fill(billing.firstName);
    await this.contactLastNameInput.fill(billing.lastName);
    await this.passwordInput.fill(password);
    await this.retypePasswordInput.fill(password);
  }

  /**
   * Clicks Continue to Shipping and waits for the shipping options.
   * If the shipping options are not shown after the first click, the next visible
   * Continue to Shipping button is clicked, as the recorded flow also did.
   */
  async clickContinueToShipping() {
    await this.continueToShippingButton.first().click();
    try {
      await this.shippingOptions.first().waitFor({ state: "visible", timeout: 8000 });
    } catch {
      await this.continueToShippingButton.locator("visible=true").last().click();
    }
  }

}