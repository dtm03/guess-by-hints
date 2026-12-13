import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { act } from "react";
import { createRoot } from "react-dom/client";
import axios from "axios";
import App from "./App";
import { DEMO_ROUNDS } from "./data/demoRounds";

vi.mock("axios", () => ({ default: { post: vi.fn() } }));
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container;
let root;

const advance = (ms) => act(async () => vi.advanceTimersByTime(ms));

const open = async (path) => {
  window.history.pushState({}, "", path);
  await act(async () => root.render(<App />));
};

const navigate = (path) =>
  act(async () => {
    window.history.pushState({}, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));
  });

const click = (selector, text) =>
  act(async () =>
    [...container.querySelectorAll(selector)]
      .find((element) => element.textContent.includes(text))
      .click(),
  );

const typeGuess = (value) =>
  act(async () => {
    const input = container.querySelector("input");
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    ).set.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });

const submit = () => click("button", "Guess");

const currentTitle = () =>
  DEMO_ROUNDS.movie.find(({ hints }) =>
    container.textContent.includes(hints[0]),
  ).title;

beforeEach(() => {
  vi.useFakeTimers();
  axios.post.mockReset();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.useRealTimers();
});

test("counts a correct guess once when it is submitted twice", async () => {
  await open("/movie?demo=1");
  await typeGuess(currentTitle());
  await submit();
  await submit();
  await click("button", "Skip Movie");
  await advance(1000);

  expect(container.textContent).toContain("Movies Guessed1");
  expect(container.textContent).toContain("Points25");
  expect(container.textContent).toContain("Rounds Played1");
});

test("ignores empty guesses and repeats while feedback is showing", async () => {
  await open("/movie?demo=1");
  await submit();
  expect(container.textContent).toContain("Wrong guesses left: 3 / 3");

  await typeGuess("not a real title");
  await submit();
  await submit();
  expect(container.textContent).toContain("Wrong guesses left: 2 / 3");

  await advance(300);
  await submit();
  expect(container.textContent).toContain("Wrong guesses left: 1 / 3");
});

test("reveals the answer after the last wrong guess, then starts over", async () => {
  await open("/movie?demo=1");
  const title = currentTitle();
  await typeGuess("not a real title");
  for (let i = 0; i < 3; i++) {
    await submit();
    await advance(300);
  }
  expect(container.textContent).toContain(`You should have guessed: ${title}`);
  expect(container.textContent).toContain("Rounds Played1");

  await advance(3000);
  expect(container.textContent).toContain("Wrong guesses left: 3 / 3");
  expect(container.textContent).toContain("Rounds Played1");
});

test("skipping during wrong-guess feedback leaves the next round untouched", async () => {
  await open("/movie?demo=1");
  await typeGuess("not a real title");
  await submit();
  await click("button", "Skip Movie");
  await submit();
  await advance(300);

  expect(container.textContent).toContain("Wrong guesses left: 3 / 3");
  expect(container.textContent).toContain("Rounds Played1");
});

test("reuses a pending AI request after leaving and reopening a game", async () => {
  let respond;
  axios.post.mockReturnValue(new Promise((resolve) => (respond = resolve)));
  await open("/book");
  await navigate("/");
  await navigate("/book");

  const text = ["Alpha", "Beta", "Gamma"]
    .map(
      (title) =>
        `Book: ${title}\n` +
        [1, 2, 3, 4, 5].map((n) => `Hint ${n}: ${title} ${n}`).join("\n"),
    )
    .join("\n---\n");
  await act(async () =>
    respond({ data: { candidates: [{ content: { parts: [{ text }] } }] } }),
  );

  expect(axios.post).toHaveBeenCalledTimes(1);
  expect(axios.post.mock.calls[0][2]).toEqual({
    params: { mode: "book", kind: "batch" },
  });
  expect(container.textContent).toContain("Hint 1: Alpha 1");
});

test("switching directly to the other game discards the old round's timers", async () => {
  await open("/movie?demo=1");
  await typeGuess(currentTitle());
  await submit();
  await navigate("/book?demo=1");
  const bookPage = container.innerHTML;
  await advance(5000);

  expect(container.textContent).toContain("Books Guessed0");
  expect(container.textContent).toContain("Points0");
  expect(container.innerHTML).toBe(bookPage);
});
