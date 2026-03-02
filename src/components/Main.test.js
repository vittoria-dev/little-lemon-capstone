import { initializeTimes, updateTimes } from "./Main";

test("initializeTimes returns correct initial times", () => {
  const result = initializeTimes();

  expect(result).toEqual([
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00",
    "22:00",
  ]);
});

test("updateTimes returns the same state when action type is unknown", () => {
  const initialState = ["17:00", "18:00"];

  const result = updateTimes(initialState, { type: "UNKNOWN" });

  expect(result).toEqual(initialState);
});