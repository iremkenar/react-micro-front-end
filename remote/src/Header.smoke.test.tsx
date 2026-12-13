// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Header from "./Header";

test("renders Remote Header", () => {
  render(<Header />);
  expect(screen.getByText("Remote Header")).toBeTruthy();
});
