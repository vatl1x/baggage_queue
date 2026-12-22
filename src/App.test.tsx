import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Provider } from "react-redux";
import App from "./App";
import { resetService } from "./api/claimsApi";
import { setupStore } from "./store";

beforeEach(() => {
  vi.useFakeTimers();
  resetService();
  window.history.pushState({}, "", "/");
});

afterEach(() => {
  vi.useRealTimers();
});

async function advance(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

function renderApp() {
  const store = setupStore();
  return render(
    <Provider store={store}>
      <App />
    </Provider>,
  );
}

describe("App", () => {
  it("ignore late success from previous filter", async () => {
    renderApp();

    fireEvent.click(screen.getByRole("button", { name: "Новые" }));
    await advance(50);
    fireEvent.click(screen.getByRole("button", { name: "В работе" }));

    await advance(100);
    expect(screen.getByRole("button", { name: /BAG-102/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /BAG-103/ })).toBeInTheDocument();

    await advance(800);
    expect(screen.getByRole("button", { name: /BAG-102/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /BAG-103/ })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /BAG-101/ })).toBeNull();
  });

  it("ignore late error after newer success", async () => {
    window.history.pushState({}, "", "/?mode=errorOnce");
    renderApp();

    fireEvent.click(screen.getByRole("button", { name: "В работе" }));

    await advance(100);
    expect(screen.getByRole("button", { name: /BAG-102/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /BAG-103/ })).toBeInTheDocument();

    await advance(800);
    expect(screen.queryByText("Ошибка загрузки")).toBeNull();
    expect(screen.getByRole("button", { name: /BAG-102/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /BAG-103/ })).toBeInTheDocument();
  });

  it("retry request after error", async () => {
    window.history.pushState({}, "", "/?mode=errorOnce");
    renderApp();

    await advance(800);
    expect(screen.getByText("Ошибка загрузки")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Повторить" }));

    await advance(150);
    expect(screen.queryByText("Ошибка загрузки")).toBeNull();
    expect(screen.getByRole("button", { name: /BAG-101/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /BAG-102/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /BAG-103/ })).toBeInTheDocument();
  });
});
