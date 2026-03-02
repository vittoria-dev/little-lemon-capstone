// BookingForm.test.js
import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./BookingForm";

describe("BookingForm HTML5 attributes", () => {
  beforeEach(() => {
    render(<BookingForm availableTimes={["17:00", "18:00"]} />);
  });

  test("Name input has placeholder and required attribute", () => {
    const nameInput = screen.getByLabelText(/Name/i);
    expect(nameInput).toBeRequired();
    expect(nameInput).toHaveAttribute("placeholder", "Your Name");
  });

  test("Date input has required and min attributes", () => {
    const dateInput = screen.getByLabelText(/Choose date/i);
    expect(dateInput).toBeRequired();
    expect(dateInput).toHaveAttribute("min");
  });

  test("Time select has required attribute", () => {
    const timeSelect = screen.getByLabelText(/Choose time/i);
    expect(timeSelect).toBeRequired();
  });

  test("Guests input has required, min and max attributes", () => {
    const guestsInput = screen.getByLabelText(/Number of guests/i);
    expect(guestsInput).toBeRequired();
    expect(guestsInput).toHaveAttribute("min", "1");
    expect(guestsInput).toHaveAttribute("max", "10");
  });

  test("Occasion select has required attribute", () => {
    const occasionSelect = screen.getByLabelText(/Occasion/i);
    expect(occasionSelect).toBeRequired();
  });
});

describe("BookingForm JS validation (errors)", () => {
  test("Shows error when required fields are empty on blur", () => {
    render(<BookingForm availableTimes={["17:00"]} />);

    const dateInput = screen.getByLabelText(/Choose date/i);
    const timeSelect = screen.getByLabelText(/Choose time/i);

    fireEvent.blur(dateInput);
    fireEvent.blur(timeSelect);

    expect(screen.getByText("Date is required")).toBeInTheDocument();
    expect(screen.getByText("Time is required")).toBeInTheDocument();
  });

  test("Shows error for guests out of range", () => {
    render(<BookingForm availableTimes={["17:00"]} />);
    const nameInput = screen.getByLabelText(/Name/i);
    const guestsInput = screen.getByLabelText(/Number of guests/i);

    // Empty name → "Name is required"
    fireEvent.blur(nameInput);
    expect(screen.getByText("Name is required")).toBeInTheDocument();

    // One letter → "Name must be at least 2 letters"
    fireEvent.change(nameInput, { target: { value: "A" } });
    fireEvent.blur(nameInput);
    expect(screen.getByText("Name must be at least 2 letters")).toBeInTheDocument();

    // Valid name → no error
    fireEvent.change(nameInput, { target: { value: "Alex" } });
    fireEvent.blur(nameInput);
    expect(screen.queryByText("Name is required")).not.toBeInTheDocument();
    expect(screen.queryByText("Name must be at least 2 letters")).not.toBeInTheDocument();

    fireEvent.change(guestsInput, { target: { value: 0 } });
    fireEvent.blur(guestsInput);

    expect(
      screen.getByText("Guests must be between 1 and 10")
    ).toBeInTheDocument();
  });

  test("No errors for valid input", () => {
    render(<BookingForm availableTimes={["17:00"]} />);

    const nameInput = screen.getByLabelText(/Name/i);
    const dateInput = screen.getByLabelText(/Choose date/i);
    const timeSelect = screen.getByLabelText(/Choose time/i);
    const guestsInput = screen.getByLabelText(/Number of guests/i);

    fireEvent.change(nameInput, { target: { value: "Alex" } });
    fireEvent.change(dateInput, { target: { value: "2026-03-01" } });
    fireEvent.change(timeSelect, { target: { value: "17:00" } });
    fireEvent.change(guestsInput, { target: { value: 4 } });

    fireEvent.blur(nameInput);
    fireEvent.blur(dateInput);
    fireEvent.blur(timeSelect);
    fireEvent.blur(guestsInput);

    // Check no errors are visible
    expect(screen.queryByText("Name is required")).not.toBeInTheDocument();
    expect(screen.queryByText("Name must be at least 2 letters")).not.toBeInTheDocument();
    expect(screen.queryByText("Date is required")).not.toBeInTheDocument();
    expect(screen.queryByText("Time is required")).not.toBeInTheDocument();
    expect(
      screen.queryByText("Guests must be between 1 and 10")
    ).not.toBeInTheDocument();
  });
});