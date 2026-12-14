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
  const todos = await api("/api/todos");
  $("#summary").textContent = `${todos.filter((t) => !t.done).length} task(s) left`;
  $("#list").replaceChildren(...todos.map((t) => {
    const li = el("li", "");
    li.append(
      el("span", t.title, { className: t.done ? "done" : "", onclick: async () => { await api(`/api/todos/${t.id}`, "PATCH"); load(); } }),
      el("button", "Delete", { onclick: async () => { await api(`/api/todos/${t.id}`, "DELETE"); load(); } })
    );
    return li;
  }));
}
$("#form").onsubmit = async (e) => {
  e.preventDefault();
  await api("/api/todos", "POST", { title: e.target.title.value });
  e.target.reset();
  load();
};
load();
