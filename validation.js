export function validateForm(data) {
  const errors = {};

  if (!data.date) errors.date = "Date is required";
  if (!data.time) errors.time = "Time is required";
  if (!data.guests || data.guests < 1)
    errors.guests = "Guests must be at least 1";

  return errors;
}
