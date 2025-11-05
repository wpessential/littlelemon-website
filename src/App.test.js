import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./components/BookingForm";

test("renders booking form", () => {
  render(<BookingForm onConfirm={() => {}} />);
  expect(screen.getByText(/book a table/i)).toBeInTheDocument();
});

test("shows validation errors on empty submit", () => {
  render(<BookingForm onConfirm={() => {}} />);
  fireEvent.click(screen.getByRole("button"));
  expect(screen.getByText(/please select a date/i)).toBeInTheDocument();
});
