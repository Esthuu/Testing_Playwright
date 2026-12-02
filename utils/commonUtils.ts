import { Page, expect } from "@playwright/test";
import testData from "../testdata/testdata.json";

/**
 * Checks that Cart Subtotal, Shipping and Grand Total are displayed.
 * Only the presence of the amounts is verified, not their values.
 * @param page - current browser page
 **/
export async function verifyTotalsAreShown(page: Page) {
  const { labels } = testData;

  await expect(page.getByText(labels.cartSubtotal).first()).toBeVisible();
  await expect(page.getByText(labels.shipping).first()).toBeVisible();
  await expect(page.getByText(labels.grandTotal).first()).toBeVisible();
}

/**
 * Builds a unique email so the account can be created on every run.
 * @param prefix - text before the timestamp
 * @param domain - email domain
 * @returns unique email address
 **/
export function buildUniqueEmail(prefix: string, domain: string) {
  return `${prefix}.${Date.now()}@${domain}`;
}