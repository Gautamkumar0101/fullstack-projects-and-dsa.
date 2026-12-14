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
  const polls = await api("/api/polls");
  $("#list").replaceChildren(...polls.map((p) => {
    const li = el("li", "");
    const box = el("div", "");
    box.append(el("strong", p.question), el("br", ""));
    p.options.forEach((o, i) => box.append(el("button", `${o.text} (${o.votes})`, {
      onclick: async () => { await api(`/api/polls/${p.id}/vote`, "POST", { option: i }); load(); },
    }), " "));
    li.append(box);
    return li;
  }));
}
$("#form").onsubmit = async (e) => {
  e.preventDefault();
  const f = e.target.elements;
  await api("/api/polls", "POST", { question: f.question.value, options: f.options.value.split(",") });
  e.target.reset();
  load();
};
load();
