import BookingForm from "./BookingForm";

function BookingPage({ availableTimes, dispatch, submitForm }) {
  return (
    <div className="booking-container">
      <section className="booking-header">
        <h1>Reserve a Table</h1>
      </section>

      {/* Passiamo semplicemente le props che arrivano da Main al Form */}
      <BookingForm
        availableTimes={availableTimes}
        dispatch={dispatch}
        submitForm={submitForm}
      />
    </div>
  );
}

export default BookingPage;

/*
import { useReducer, useEffect } from "react";
import BookingForm from "./BookingForm";

// Orari di default (fallback)
const defaultTimes = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];

// reducer minimo: aggiorna gli orari con quelli ricevuti
const updateTimes = (state, action) => {
  switch (action.type) {
    case "UPDATE_TIMES":
      return action.times;
    default:
      return state;
  }
};

function BookingPage() {
  const [availableTimes, dispatch] = useReducer(updateTimes, defaultTimes);

  // carica gli orari dall'API dopo il mount
  useEffect(() => {
    if (typeof fetchAPI === "function") {
      const todayTimes = fetchAPI(new Date()) || defaultTimes;
      dispatch({ type: "UPDATE_TIMES", times: todayTimes });
    }
  }, []);

  // aggiorna orari quando cambia la data
  const handleDateChange = (date) => {
    if (typeof fetchAPI === "function") {
      const times = fetchAPI(new Date(date)) || defaultTimes;
      dispatch({ type: "UPDATE_TIMES", times });
    }
  };

  return <BookingForm availableTimes={availableTimes} onDateChange={handleDateChange} />;
}

export default BookingPage;*/