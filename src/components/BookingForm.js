import React, { useState } from "react";

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    guests: 1,
    occasion: "Birthday",
  });

  const [touched, setTouched] = useState({});
  const today = new Date().toISOString().split("T")[0];

  //Validation
  const errors = {
    name: !form.name.trim()
        ? "Name is required"
        : form.name.trim().length < 2
        ? "Name must be at least 2 letters"
        : "",
    date: !form.date
        ? "Date is required"
        : "",
    time: !form.time
        ? "Time is required"
        : "",
    guests: form.guests < 1 || form.guests > 10
        ? "Guests must be between 1 and 10"
        : "",
  };

  const isFormValid = Object.values(errors).every((e) => e === "");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === "guests" ? Number(value) : value }));

    if (name === "date") {
      dispatch({ type: "UPDATE_TIMES", payload: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) submitForm(form);
  };

  return (
    <form id="form" onSubmit={handleSubmit} style={{ display: "grid", maxWidth: 600, gap: 15, width: "100%" }}>
      {/* Name Field */}
      <label htmlFor="name">Name</label>
      <input
        type="text"
        id="name"
        name="name"
        placeholder="Your Name"
        value={form.name}
        onChange={handleChange}
        onBlur={() => setTouched({ ...touched, name: true })}
        required
      />
      {touched.name && errors.name && (
        <span style={{ color: "red" }}>{errors.name}</span>
      )}

      {/* Date Field */}
      <label htmlFor="res-date">Choose date</label>
      <input
        type="date" id="res-date" name="date" min={today}
        value={form.date} onChange={handleChange} onBlur={() => setTouched({...touched, date: true})}
        required
      />
      {touched.date && errors.date && <span style={{color: "red"}}>{errors.date}</span>}

      {/* Time Field */}
      <label htmlFor="res-time">Choose time</label>
      <select
       id="res-time" name="time" value={form.time} onChange={handleChange} onBlur={() => setTouched({...touched, time: true})} required>
        <option value="">Select a time</option>
        {availableTimes.map(t => <option key={t}>{t}</option>)}
      </select>
      {touched.time && errors.time && <span style={{color: "red"}}>{errors.time}</span>}

      {/* Guests Field */}
      <label htmlFor="guests">Number of guests</label>
      <input
        type="number" id="guests" name="guests" min="1" max="10"
        value={form.guests} onChange={handleChange} onBlur={() => setTouched({ ...touched, guests: true })} required
      />
      {touched.guests && errors.guests && <span style={{ color: "red" }}>{errors.guests}</span>}

      {/* Occasion Field */}
      <label htmlFor="occasion">Occasion</label>
      <select id="occasion" name="occasion" value={form.occasion} onChange={handleChange}>
        <option>Birthday</option>
        <option>Anniversary</option>
        <option>Other</option>
      </select>

      <button type="submit" disabled={!isFormValid} aria-label="On Click">
        Make Your Reservation
      </button>
    </form>
  );
}

export default BookingForm;


/*import React, { useState } from "react";

// Simulate API call
const submitAPI = (formData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Submitted:", formData);
      resolve(true);
    }, 400);
  });
};

function BookingForm({ availableTimes = [], onDateChange }) {
  const [form, setForm] = useState({
    date: "",
    time: "",
    guests: 1,
    occasion: "Birthday",
  });

  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  // JS validation
  const errors = {
    date: !form.date ? "Date is required" : "",
    time: !form.time ? "Time is required" : "",
    guests:
      form.guests < 1 || form.guests > 10
        ? "Guests must be between 1 and 10"
        : "",
    occasion: !form.occasion ? "Occasion is required" : "",
  };

  const isFormValid = Object.values(errors).every((e) => e === "");

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedValue = name === "guests" ? Number(value) : value;

    setForm((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    if (name === "date" && onDateChange) {
      onDateChange(value);
    }
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({
      ...prev,
      [e.target.name]: true,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsSubmitting(true);
    const success = await submitAPI(form);
    setIsSubmitting(false);

    if (success) {
      alert("Booking successful!");
      setForm({
        date: "",
        time: "",
        guests: 1,
        occasion: "Birthday",
      });
      setTouched({});
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "grid", maxWidth: 300, gap: 12 }}
      aria-label="Booking Form"
    >
      {/* Date }
      <label htmlFor="date">Choose date</label>
      <input
        type="date"
        id="date"
        name="date"
        min={today}
        value={form.date}
        onChange={handleChange}
        onBlur={handleBlur}
        aria-label="On Click"
      />
      {touched.date && errors.date && (
        <span style={{ color: "red", fontSize: 12 }}>{errors.date}</span>
      )}

      {/* Time }
      <label htmlFor="time">Choose time</label>
      <select
        id="time"
        name="time"
        value={form.time}
        onChange={handleChange}
        onBlur={handleBlur}
        aria-label="On Click"
      >
        <option value="">Select a time</option>
        {availableTimes.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      {touched.time && errors.time && (
        <span style={{ color: "red", fontSize: 12 }}>{errors.time}</span>
      )}

      {/* Guests }
      <label htmlFor="guests">Number of guests</label>
      <input
        type="number"
        id="guests"
        name="guests"
        min="1"
        max="10"
        value={form.guests}
        onChange={handleChange}
        onBlur={handleBlur}
        aria-label="On Click"
      />
      {touched.guests && errors.guests && (
        <span style={{ color: "red", fontSize: 12 }}>{errors.guests}</span>
      )}

      {/* Occasion }
      <label htmlFor="occasion">Occasion</label>
      <select
        id="occasion"
        name="occasion"
        value={form.occasion}
        onChange={handleChange}
        onBlur={handleBlur}
        aria-label="On Click"
      >
        <option value="Birthday">Birthday</option>
        <option value="Anniversary">Anniversary</option>
      </select>
      {touched.occasion && errors.occasion && (
        <span style={{ color: "red", fontSize: 12 }}>{errors.occasion}</span>
      )}

      {/* Submit }
      <button
        type="submit"
        disabled={!isFormValid || isSubmitting}
        aria-label="On Click"
      >
        {isSubmitting ? "Submitting..." : "Make Your Reservation"}
      </button>
    </form>
  );
}

export default BookingForm;*/