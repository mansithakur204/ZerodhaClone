import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import api from "./api";
import Home from "./components/Home";

jest.mock("./api", () => ({
  __esModule: true,
  default: { get: jest.fn(), post: jest.fn(), delete: jest.fn() },
  errorMessage: (err) => err.message,
  LANDING_URL: "/",
}));
jest.mock("react-chartjs-2", () => ({ Bar: () => null, Doughnut: () => null, Line: () => null }));

const db = {};

beforeEach(() => {
  Object.assign(db, {
    "/me": { name: "Test User", email: "test@example.com" },
    "/watchlist": ["INFY"],
    "/stocks": {
      stocks: [
        { name: "INFY", price: 1500, percent: -1.6, isDown: true },
        { name: "SBIN", price: 400, percent: 0.5, isDown: false },
      ],
      indices: [{ name: "NIFTY 50", price: 19400, percent: 0.4, isDown: false }],
    },
    "/allHoldings": [{ _id: "h1", name: "INFY", qty: 2, avg: 1000 }],
    "/allPositions": [],
    "/allOrders": [],
    "/funds": { balance: 5000, openingBalance: 5000, payin: 0, payout: 0 },
  });
  api.get.mockImplementation(async (url) => ({
    data: url.endsWith("/history") ? [{ time: 1, price: 1500 }] : db[url],
  }));
  api.post.mockReset();
});

const open = async (path = "/") => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Home />
    </MemoryRouter>
  );
  await screen.findByText("NIFTY 50");
};

const order = { _id: "o1", name: "INFY", qty: 2, price: 1500, product: "CNC", orderType: "MARKET" };

test("summary is calculated from holdings and live prices", async () => {
  await open();
  expect(screen.getByText("Hi, Test!")).toBeInTheDocument();
  expect(screen.getByText("1.00k")).toBeInTheDocument();
  expect(screen.getByText("+50.00%")).toBeInTheDocument();
});

test("buying sends one order, closes the window and shows it in Orders", async () => {
  await open();
  userEvent.click(screen.getByRole("button", { name: "Buy INFY" }));
  const form = screen.getByRole("form", { name: "Buy INFY" });
  userEvent.clear(within(form).getByLabelText("Quantity"));
  userEvent.type(within(form).getByLabelText("Quantity"), "2");
  expect(within(form).getByText(/Required ₹3,000.00/)).toBeInTheDocument();

  const saved = { ...order, mode: "BUY", status: "COMPLETE", filledPrice: 1500, createdAt: new Date() };
  api.post.mockImplementation(async () => {
    db["/allOrders"] = [saved];
    return { data: saved };
  });
  userEvent.click(within(form).getByRole("button", { name: "Buy" }));

  await waitFor(() => expect(screen.queryByRole("form")).not.toBeInTheDocument());
  expect(api.post).toHaveBeenCalledTimes(1);
  expect(api.post.mock.calls[0][1]).toMatchObject({ name: "INFY", qty: 2, mode: "BUY" });
  expect(screen.getByRole("status")).toHaveTextContent("Bought 2 INFY");

  userEvent.click(screen.getByRole("link", { name: "Orders" }));
  expect(screen.getByText("Orders (1)")).toBeInTheDocument();
  expect(screen.getByText("COMPLETE")).toBeInTheDocument();
});

test("a rejected sell keeps the window open and shows the reason", async () => {
  await open();
  userEvent.click(screen.getByRole("button", { name: "Sell INFY" }));
  api.post.mockResolvedValue({
    data: { ...order, mode: "SELL", status: "REJECTED", reason: "Not enough INFY quantity to sell" },
  });
  userEvent.click(screen.getByRole("button", { name: "Sell" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("Not enough INFY");
  expect(api.post.mock.calls[0][1].mode).toBe("SELL");
});

test("cancel closes the window without an order", async () => {
  await open();
  userEvent.click(screen.getByRole("button", { name: "Buy INFY" }));
  userEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(screen.queryByRole("form")).not.toBeInTheDocument();
  expect(api.post).not.toHaveBeenCalled();
});

test("search finds stocks outside the watchlist and can add them", async () => {
  await open();
  expect(screen.queryByText("SBIN")).not.toBeInTheDocument();
  userEvent.type(screen.getByLabelText("Search stocks"), "sbi");
  api.post.mockResolvedValue({ data: ["INFY", "SBIN"] });
  userEvent.click(screen.getByRole("button", { name: "Add SBIN to watchlist" }));
  expect(
    await screen.findByRole("button", { name: "Remove SBIN from watchlist" })
  ).toBeInTheDocument();
});

test("adding funds updates the balance", async () => {
  await open("/funds");
  userEvent.click(screen.getByRole("button", { name: "Add funds" }));
  const dialog = screen.getByRole("dialog");
  userEvent.type(within(dialog).getByLabelText("Amount (₹)"), "250");
  api.post.mockImplementation(async () => {
    db["/funds"] = { ...db["/funds"], balance: 5250, payin: 250 };
    return { data: db["/funds"] };
  });
  userEvent.click(within(dialog).getByRole("button", { name: "Add funds" }));
  expect(await screen.findByText("5,250.00")).toBeInTheDocument();
  expect(api.post).toHaveBeenCalledWith("/funds/add", { amount: 250 });
});

test.each(["/holdings", "/positions", "/orders", "/apps"])("%s opens", async (path) => {
  await open(path);
  expect(document.querySelector(".content")).not.toBeEmptyDOMElement();
});

test("chart window and profile menu open", async () => {
  await open();
  userEvent.click(screen.getByRole("button", { name: "INFY chart" }));
  expect(await screen.findByText(/Last few minutes/)).toBeInTheDocument();
  userEvent.click(screen.getByRole("button", { name: "Close" }));
  userEvent.click(screen.getByRole("button", { name: /Test User/ }));
  expect(screen.getByRole("button", { name: "Logout" })).toBeInTheDocument();
});
