import React from "react";

export default function Field({
  label, name, type = "text", value, onChange,
  error, readOnly = false, disabled = false, options
}) {
  return (
    <label htmlFor={name}>
      {label}
      {options ? (
        <select id={name} name={name} value={value}
          onChange={onChange} disabled={disabled}>
          <option value="">Select account type</option>
          {options.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input id={name} name={name} type={type} value={value}
          onChange={onChange} readOnly={readOnly} disabled={disabled} />
      )}
      {error && <span className="error">{error}</span>}
    </label>
  );
}
