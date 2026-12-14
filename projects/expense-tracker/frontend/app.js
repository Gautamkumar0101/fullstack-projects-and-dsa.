const $ = (s) => document.querySelector(s);
async function api(url, method = "GET", body) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const data = res.status === 204 ? null : await res.json();
  $("#error").textContent = res.ok ? "" : data.error;
  if (!res.ok) throw new Error(data.error);
  return data;
}
function el(tag, text, props = {}) {
  return Object.assign(document.createElement(tag), { textContent: text, ...props });
}

async function load() {
  const { expenses, total } = await api("/api/expenses");
  $("#summary").textContent = `Total: ₹${total.toFixed(2)}`;
  $("#list").replaceChildren(...expenses.map((x) => {
    const li = el("li", "");
    li.append(el("span", `${x.label} — ₹${x.amount.toFixed(2)}`),
      el("button", "Delete", { onclick: async () => { await api(`/api/expenses/${x.id}`, "DELETE"); load(); } }));
    return li;
  }));
}
$("#form").onsubmit = async (e) => {
  e.preventDefault();
  const f = e.target.elements;
  await api("/api/expenses", "POST", { label: f.label.value, amount: f.amount.value });
  e.target.reset();
  load();
};
load();
