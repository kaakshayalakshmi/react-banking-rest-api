import React, { useState } from "react";
import CustomerForm from "./CustomerForm";
import AccountForm from "./AccountForm";
import "./App.css";

export default function App() {
  const [step, setStep] = useState(1);
  const [customer, setCustomer] = useState(null);

  return (
    <main>
      <h1>Customer & Account Opening</h1>
      {step === 1 ? (
        <CustomerForm
          customer={customer}
          onSave={setCustomer}
          onNext={() => setStep(2)}
        />
      ) : (
        <AccountForm customer={customer} onBack={() => setStep(1)} />
      )}
    </main>
  );
}
