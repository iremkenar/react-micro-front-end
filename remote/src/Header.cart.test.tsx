import { act, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Header from "./Header";

test("Header shows Cart: 1 after a cart:add event on window", () => {
  render(<Header />);
  expect(screen.getByText("Cart: 0")).toBeTruthy();
  act(() => {
    window.dispatchEvent(new CustomEvent("cart:add", { detail: { id: 2 } }));
  });
  expect(screen.getByText("Cart: 1")).toBeTruthy();
  expect(screen.getByText("Remote Header")).toBeTruthy();
});
