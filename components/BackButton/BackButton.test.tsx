import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { BackButton } from "./BackButton";

const back = vi.fn();
const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    back,
    push,
  }),
}));

describe("BackButton", () => {
  beforeEach(() => {
    back.mockReset();
    push.mockReset();
  });

  it("calls router.back() when browser history has a previous entry", () => {
    Object.defineProperty(window, "history", {
      value: { length: 2 },
      configurable: true,
    });

    render(<BackButton />);
    fireEvent.click(screen.getByRole("button", { name: "Back to movies" }));

    expect(back).toHaveBeenCalledTimes(1);
    expect(push).not.toHaveBeenCalled();
  });

  it("falls back to router.push('/') when opened directly with no history", () => {
    Object.defineProperty(window, "history", {
      value: { length: 1 },
      configurable: true,
    });

    render(<BackButton />);
    fireEvent.click(screen.getByRole("button", { name: "Back to movies" }));

    expect(push).toHaveBeenCalledWith("/");
    expect(back).not.toHaveBeenCalled();
  });
});
