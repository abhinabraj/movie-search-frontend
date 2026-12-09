import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Pagination } from "./Pagination";

describe("Pagination", () => {
  it("renders nothing when there is only one page", () => {
    const { container } = render(
      <Pagination query="dune" page={1} totalPages={1} totalResults={1} />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it("renders page links and disables Previous on page 1", () => {
    render(
      <Pagination query="batman" page={1} totalPages={3} totalResults={26} />,
    );

    expect(
      screen.getByRole("navigation", { name: "Search results pagination" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Page 1 of 3 (26 results)")).toBeInTheDocument();

    const prev = screen.getByRole("link", { name: "Previous" });
    expect(prev).toHaveAttribute("aria-disabled", "true");
    expect(prev).not.toHaveAttribute("href");

    const current = screen.getByText("1");
    expect(current).toHaveAttribute("aria-current", "page");

    const next = screen.getByRole("link", { name: "Next" });
    expect(next).toHaveAttribute("href", "/?query=batman&page=2");

    const page3 = screen.getByRole("link", { name: "Go to page 3" });
    expect(page3).toHaveAttribute("href", "/?query=batman&page=3");
  });

  it("links Previous back to page 1 without a page param when on page 2", () => {
    render(
      <Pagination query="batman" page={2} totalPages={3} totalResults={26} />,
    );

    const prev = screen.getByRole("link", { name: "Previous" });
    expect(prev).toHaveAttribute("href", "/?query=batman");

    const next = screen.getByRole("link", { name: "Next" });
    expect(next).toHaveAttribute("href", "/?query=batman&page=3");
  });
});
