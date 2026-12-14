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
  const links = await api("/api/links");
  $("#list").replaceChildren(...links.map((l) => {
    const li = el("li", "");
    const short = `${location.origin}/s/${l.code}`;
    li.append(el("a", short, { href: short, target: "_blank" }), el("span", `${l.clicks} click(s)`));
    return li;
  }));
}
$("#form").onsubmit = async (e) => {
  e.preventDefault();
  await api("/api/links", "POST", { url: e.target.url.value });
  e.target.reset();
  load();
};
window.onfocus = load;
load();
