import React, { useState } from "react";
import Field from "./Field";
import { openAccount } from "./api";

export function validate(form) {
  const errors = {};
  if (!["SAVINGS", "CURRENT"].includes(form.accountType)) {
    errors.accountType = "Select an account type.";
  }
  if (form.accountType === "CURRENT" && form.gstin.trim().length !== 15) {
    errors.gstin = "GSTIN must contain 15 characters.";
  }
  if (form.nominee.trim() && !/^[A-Za-z ]+$/.test(form.nominee.trim())) {
    errors.nominee = "Enter letters only.";
  }
  return errors;
}

export default function AccountForm({ customer, onBack }) {
  const [form, setForm] = useState({
    accountType: "", gstin: "", nominee: ""
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [account, setAccount] = useState(null);
  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    const updated = { ...form, [name]: value };
    if (name === "accountType" && value !== "CURRENT") {
      updated.gstin = "";
    }
    setForm(updated);
    setErrors({ ...errors, [name]: "", ...(name === "accountType" ? { gstin: "" } : {}) });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving || account) return;
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSaving(true);
    setMessage("");
    try {
      const result = await openAccount({ ...form, customerId: customer.id });
      setAccount({ ...result, accountNumber: "ACC" + (10000 + result.id) });
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <small>Step 2 of 2</small>
      <h2>Open Account</h2>
      <Field label="Customer ID" name="customerId"
        value={customer.customerId} readOnly />
      <Field label="Customer Name" name="customerName"
        value={customer.name} readOnly />
      <fieldset disabled={saving || !!account}>
        <Field label="Account Type" name="accountType"
          value={form.accountType} onChange={handleChange}
          options={["SAVINGS", "CURRENT"]} error={errors.accountType} />
        {form.accountType === "CURRENT" && (
          <Field label="GSTIN" name="gstin" value={form.gstin}
            onChange={handleChange} error={errors.gstin} />
        )}
        <Field label="Nominee Name (optional)" name="nominee"
          value={form.nominee} onChange={handleChange} error={errors.nominee} />
      </fieldset>
      <div className="actions">
        <button type="button" onClick={onBack} disabled={saving}>Back</button>
        <button disabled={saving || !!account}>{saving ? "Saving..." : "Open Account"}</button>
      </div>
      {message && <p className="error" role="alert">{message}</p>}
      {account && <p role="status">Account opened successfully! Account number: {account.accountNumber}</p>}
    </form>
  );
}
