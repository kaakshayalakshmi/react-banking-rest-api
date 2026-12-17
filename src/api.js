const API_URL = "http://localhost:3001";

async function postData(resource, data) {
  const res = await fetch(API_URL + "/" + resource, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error("Unable to save data. Please try again.");
  }

  return await res.json();
}

export async function saveCustomer(customer) {
  const res = await fetch(
    API_URL + "/customers?pan=" + encodeURIComponent(customer.pan)
  );

  if (!res.ok) {
    throw new Error("Unable to check PAN.");
  }

  const existingCustomers = await res.json();

  if (existingCustomers.length > 0) {
    throw new Error("PAN already exists");
  }

  return await postData("customers", customer);
}

export async function openAccount(account) {
  return await postData("accounts", account);
}
