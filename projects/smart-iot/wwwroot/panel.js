const el = (id) => document.getElementById(id);
let token = "",
  historyById = new Map();
async function api(route, method = "GET", body) {
  const r = await fetch(route, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    body: JSON.stringify(body),
  });
  if (!r.ok) {
    if (r.status === 401 && token) location.reload();
    throw Error(
      {
        400: "Alanları kontrol edin.",
        401: "Oturum açılamadı.",
        409: "Bu isim kayıtlı.",
        429: "Bir dakika sonra yeniden deneyin.",
      }[r.status] || "İstek başarısız.",
    );
  }
  return r.status === 204 ? null : r.json();
}
async function run(f) {
  el("status").textContent = "";
  try {
    await f();
  } catch (e) {
    el("status").textContent = e.message;
  }
}
el("account").onsubmit = (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  run(async () => {
    if (e.submitter.value === "new") await api("/auth/register", "POST", data);
    token = (await api("/auth/login", "POST", data)).token;
    e.target.reset();
    e.target.hidden = true;
    el("console").hidden = false;
    await refresh();
  });
};
el("logout").onclick = () => location.reload();
el("create").onsubmit = (e) => {
  e.preventDefault();
  run(async () => {
    await api("/devices", "POST", { label: e.target.device.value, on: false });
    e.target.reset();
    await refresh();
  });
};
async function refresh() {
  const rows = await api("/devices");
  const list = el("items");
  for (const child of [...list.children])
    if (!rows.some((x) => child.id === "d" + x.id)) child.remove();
  for (const item of rows) {
    const { id, label, on, temperature, humidity } = item,
      path = "/devices/" + id;
    let a = el("d" + id);
    if (!a) {
      a = document.createElement("article");
      a.id = "d" + id;
      a.innerHTML =
        '<h2></h2><p></p><canvas width="750" height="96" aria-label="Simüle edilen sıcaklık eğrisi"></canvas><button></button> <button>Adı değiştir</button> <button>Sil</button>';
      list.append(a);
    }
    a.querySelector("h2").textContent = label;
    a.querySelector("p").textContent =
      (on ? "Açık" : "Kapalı") + " · " + temperature + " °C · Nem %" + humidity;
    const data = [...(historyById.get(id) || []), temperature].slice(-40);
    historyById.set(id, data);
    const ctx = a.querySelector("canvas").getContext("2d");
    ctx.clearRect(0, 0, 750, 96);
    ctx.strokeStyle = "#baafff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    data.forEach((x, i) => ctx.lineTo(i * 19, 88 - (x - 18) * 11));
    ctx.stroke();
    const [power, rename, remove] = a.querySelectorAll("button");
    power.textContent = on ? "Kapat" : "Aç";
    const mutate = (method, data) =>
      run(async () => {
        await api(path, method, data);
        await refresh();
      });
    power.onclick = () => mutate("PUT", { label, on: !on });
    rename.onclick = () => {
      const v = prompt("Yeni ad", label);
      if (v) mutate("PUT", { label: v, on });
    };
    remove.onclick = () => {
      if (confirm("Sanal cihaz silinsin mi?")) mutate("DELETE");
    };
  }
}
setInterval(() => {
  if (token && !document.hidden) run(refresh);
}, 4000);
