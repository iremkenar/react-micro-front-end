import { expect, test } from "vitest";
import "./PromoBanner";

test("promo-banner renders its text attribute inside the shadow root", () => {
  const banner = document.createElement("promo-banner");
  banner.setAttribute("text", "Free shipping today");
  document.body.appendChild(banner);
  expect(banner.shadowRoot?.textContent).toContain("Free shipping today");
});
