import { initializeTimes, updateTimes } from "./BookingPage";

beforeEach(() => {
  global.fetchAPI = jest.fn(() => ["17:00", "18:00", "19:00"]);
});

test("initializeTimes returns available times from fetchAPI", () => {
  const result = initializeTimes();

  expect(fetchAPI).toHaveBeenCalled();
  expect(result).toEqual(["17:00", "18:00", "19:00"]);
});

test("updateTimes returns available times based on selected date", () => {
  const mockState = [];
  const mockAction = {
    type: "UPDATE_TIMES",
    date: "2026-02-27",
  };

  const result = updateTimes(mockState, mockAction);

  expect(fetchAPI).toHaveBeenCalledWith(new Date("2026-02-27"));
  expect(result).toEqual(["17:00", "18:00", "19:00"]);
});

test("updateTimes returns same state for unknown action", () => {
  const initialState = ["17:00"];

  const result = updateTimes(initialState, { type: "UNKNOWN" });

  expect(result).toEqual(initialState);
});