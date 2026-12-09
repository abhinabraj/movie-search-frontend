import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SearchBar } from "./SearchBar";

const push = vi.fn();
const replace = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push,
    replace,
  }),
}));

describe("SearchBar", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    push.mockReset();
    replace.mockReset();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("exposes a labeled search landmark", () => {
    render(<SearchBar />);

    expect(
      screen.getByRole("search", { name: "Search movies" }),
    ).toBeInTheDocument();
  });

  it("does not navigate on initial mount", () => {
    render(<SearchBar initialQuery="batman" />);

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(push).not.toHaveBeenCalled();
    expect(replace).not.toHaveBeenCalled();
  });

  it("debounces typing and replaces the URL with the trimmed query", () => {
    render(<SearchBar />);

    const input = screen.getByLabelText("Search for a movie");
    fireEvent.change(input, { target: { value: "  batman  " } });

    expect(replace).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(350);
    });

    expect(replace).toHaveBeenCalledWith("/?query=batman");
  });

  it("submits immediately and pushes a new history entry", () => {
    render(<SearchBar />);

    const input = screen.getByLabelText("Search for a movie");
    fireEvent.change(input, { target: { value: "inception" } });
    fireEvent.submit(input.closest("form")!);

    expect(push).toHaveBeenCalledWith("/?query=inception");

    // Debounce timer firing afterwards should not trigger a duplicate replace
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(replace).not.toHaveBeenCalled();
  });

  it("clears the input and navigates back to /", () => {
    render(<SearchBar initialQuery="batman" />);

    const clearButton = screen.getByRole("button", { name: "Clear search" });
    fireEvent.click(clearButton);

    expect(screen.getByLabelText("Search for a movie")).toHaveValue("");
    expect(push).toHaveBeenCalledWith("/");
  });
});
