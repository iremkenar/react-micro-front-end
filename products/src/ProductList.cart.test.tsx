import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import ProductList from "./ProductList";

const received: Event[] = [];
const record = (event: Event) => received.push(event);

afterEach(() => {
  window.removeEventListener("cart:add", record);
  received.length = 0;
});

test("first Add to cart button dispatches one cart:add with id 1", () => {
  window.addEventListener("cart:add", record);
  render(<ProductList />);
  fireEvent.click(screen.getAllByRole("button", { name: "Add to cart" })[0]);
  expect(received).toHaveLength(1);
  expect(received[0].type).toBe("cart:add");
  expect((received[0] as CustomEvent).detail).toEqual({ id: 1 });
});
