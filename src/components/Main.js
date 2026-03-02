/* global fetchAPI, submitAPI */
import React, { useReducer } from 'react';
import { Routes, Route } from 'react-router-dom';
import Homepage from './Homepage';
import BookingPage from './BookingPage';
import ConfirmedBooking from './ConfirmedBooking';

export const updateTimes = (state, action) => {
    switch (action.type) {
        case "UPDATE_TIMES":
            // Controllo se l'API esiste, altrimenti ritorno lo stato attuale
            return window.fetchAPI ? window.fetchAPI(new Date(action.payload)) : state;
        default:
            return state;
    }
};

export const initializeTimes = () => {
    // Orari di emergenza se l'API non risponde
    const defaultTimes = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
    return window.fetchAPI ? window.fetchAPI(new Date()) : defaultTimes;
};

function Main() {
    const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);

    const submitForm = (formData) => {
        if (window.submitAPI) {
            const success = window.submitAPI(formData);
            if (success) return true; // La navigazione la gestiamo nel form o passiamo navigate
        }
        return false;
    };

    return (
        <main>
            <Routes>
                <Route path="/" element={<Homepage />} />
                <Route
                    path="/booking"
                    element={<BookingPage availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />}
                />
                <Route path="/confirmed" element={<ConfirmedBooking />} />
            </Routes>
        </main>
    );
}

export default Main;

/*import { Routes, Route } from 'react-router-dom';
import Homepage from './Homepage';
import BookingPage from './BookingPage';

function Main() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/booking" element={<BookingPage />} />
      </Routes>
    </main>
  );
}
export default Main;*/





/*import React, { useReducer } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import React from "react";
//import BookingForm from "./BookingForm";

/* Funzione per inizializzare lo stato
  export const initializeTimes = () => {
  return ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
};

// Reducer
export const updateTimes = (state, action) => {
  switch (action.type) {
    case "UPDATE_TIMES":
      return initializeTimes();
    default:
      return state;
  }
};

function Main() {
  /*const [availableTimes, dispatch] = useReducer(
    updateTimes,
    [],
    initializeTimes
  );

  return (
    <main>
      <h1>Little Lemon</h1>
      <h3>Chicago</h3>
      <p>Little Lemon is an Italian Restaurant.</p>
    </main>
  );
}

export default Main;

/*<BookingForm
        availableTimes={availableTimes}
        dispatch={dispatch}
      />*/