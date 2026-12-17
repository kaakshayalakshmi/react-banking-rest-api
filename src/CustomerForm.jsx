import React, { useState } from "react";
import Field from "./Field";
import { saveCustomer } from "./api";

const fields = [
  ["name", "Full Name", "text"],
  ["mobile", "Mobile", "tel"],
  ["email", "Email", "email"],
  ["dob", "Date of Birth", "date"],
  ["pan", "PAN", "text"],
  ["address", "Address", "text"]
];

export function validate(form) {
  const errors = {};
  if (!/^[A-Za-z ]+$/.test(form.name.trim()) ||
      form.name.replace(/ /g, "").length < 3) {
    errors.name = "Enter at least 3 letters.";
  }
  if (!/^[6-9]\d{9}$/.test(form.mobile)) {
    errors.mobile = "Enter a valid 10-digit mobile number.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Enter a valid email address.";
  }
  const today = new Date();
  const birth = new Date(form.dob + "T00:00:00");
  let age = today.getFullYear() - birth.getFullYear();
  if (today.getMonth() < birth.getMonth() ||
      (today.getMonth() === birth.getMonth() &&
       today.getDate() < birth.getDate())) {
    age--;
  }
  if (!form.dob || !Number.isFinite(age) || age < 18) {
    errors.dob = "You must be at least 18 years old.";
  }
  if (!/^[A-Z]{5}\d{4}[A-Z]$/.test(form.pan)) {
    errors.pan = "Enter PAN in ABCDE1234F format.";
  }
  if (!form.address.trim()) errors.address = "Address is required.";
  return errors;
}

export default function CustomerForm({ customer, onSave, onNext }) {
  const [form, setForm] = useState(customer ? {
    name: customer.name, mobile: customer.mobile, email: customer.email,
    dob: customer.dob, pan: customer.pan, address: customer.address
  } : {
    name: "", mobile: "", email: "", dob: "", pan: "", address: ""
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: name === "pan" ? value.toUpperCase() : value });
    setErrors({ ...errors, [name]: "" });
    setServerError("");
    onSave(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving || customer) return;
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSaving(true);
    setServerError("");
    try {
      const saved = await saveCustomer(form);
      onSave({ ...saved, customerId: "C" + (1000 + saved.id) });
    } catch (error) {
      if (error.message === "PAN already exists") {
        setErrors({ pan: error.message });
      } else {
        setServerError(error.message);
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <small>Step 1 of 2</small>
      <h2>Customer Details</h2>
      {fields.map(([name, label, type]) => (
        <Field key={name} name={name} label={label} type={type}
          value={form[name]} onChange={handleChange}
          error={errors[name]} disabled={saving || !!customer} />
      ))}
      {serverError && <p className="error" role="alert">{serverError}</p>}
      <div className="actions">
        <button disabled={saving || !!customer}>
          {saving ? "Saving..." : "Save Customer"}
        </button>
        <button type="button" onClick={onNext} disabled={!customer || saving}>
          Open Account
        </button>
      </div>
      <p role="status">{customer ? "Customer saved: " + customer.customerId :
        "Save the customer to enable Open Account."}</p>
    </form>
  );
}
