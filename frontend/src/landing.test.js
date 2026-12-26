import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { request } from "./api";
import AboutPage from "./landing_page/about/AboutPage";
import Footer from "./landing_page/Footer";
import HomePage from "./landing_page/home/HomePage";
import Navbar from "./landing_page/Navbar";
import PricingPage from "./landing_page/pricing/PricingPage";
import ProductPage from "./landing_page/products/ProductPage";
import Signup from "./landing_page/signup/Signup";
import SupportPage from "./landing_page/support/SupportPage";

jest.mock("./api", () => ({ request: jest.fn(), DASHBOARD_URL: "/#dashboard" }));

const show = (page) => render(<MemoryRouter>{page}</MemoryRouter>);

test("no page has an empty link", () => {
  show(
    <>
      <Navbar />
      <HomePage />
      <AboutPage />
      <ProductPage />
      <PricingPage />
      <SupportPage />
      <Footer />
    </>
  );
  const empty = [...document.querySelectorAll("a")].filter((a) =>
    ["", "#", null].includes(a.getAttribute("href"))
  );
  expect(empty).toEqual([]);
});

test("signup sends the form and shows server errors", async () => {
  request.mockRejectedValue(new Error("This email is already registered"));
  show(<Signup />);
  userEvent.type(screen.getByLabelText("Name"), "Asha");
  userEvent.type(screen.getByLabelText("Email"), "asha@example.com");
  userEvent.type(screen.getByLabelText("Password"), "password123");
  userEvent.click(screen.getByRole("button", { name: "Sign up" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("already registered");
  expect(request).toHaveBeenCalledWith("/signup", {
    name: "Asha",
    email: "asha@example.com",
    password: "password123",
  });
});

test("support search filters topics and a ticket can be created", async () => {
  request.mockResolvedValue({});
  show(<SupportPage />);
  userEvent.type(screen.getByLabelText("Search help topics"), "profit");
  expect(screen.queryByText("Charts")).not.toBeInTheDocument();
  userEvent.click(screen.getByRole("button", { name: "Profit and loss" }));
  userEvent.type(screen.getByLabelText("Describe your issue"), "My profit looks wrong");
  userEvent.click(screen.getByRole("button", { name: "Create ticket" }));
  expect(await screen.findByRole("status")).toHaveTextContent("Ticket created");
});
