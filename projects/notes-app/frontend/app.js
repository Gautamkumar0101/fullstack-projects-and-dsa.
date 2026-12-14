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
  const notes = await api(`/api/notes?q=${encodeURIComponent($("#search").value)}`);
  $("#summary").textContent = `${notes.length} note(s)`;
  $("#list").replaceChildren(...notes.map((n) => {
    const li = el("li", "");
    const text = el("div", "");
    text.append(el("strong", n.title), el("p", n.body));
    li.append(text, el("button", "Delete", { onclick: async () => { await api(`/api/notes/${n.id}`, "DELETE"); load(); } }));
    return li;
  }));
}
$("#form").onsubmit = async (e) => {
  e.preventDefault();
  const f = e.target.elements;
  await api("/api/notes", "POST", { title: f.title.value, body: f.body.value });
  f.title.value = f.body.value = "";
  load();
};
$("#search").oninput = load;
load();
