import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
const cwd = fileURLToPath(new URL("../", import.meta.url));
const app = spawn(
  process.env.DOTNET_EXE || "dotnet",
  ["bin/Release/net10.0/Smart.dll", "--test-mode=true"],
  { cwd, stdio: ["ignore", "ignore", "inherit"], windowsHide: true },
);
const base = "http://127.0.0.1:5198";
let count = 0;
async function call(route, method, body, status, token) {
  const res = await fetch(base + route, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    body: JSON.stringify(body),
  });
  assert.equal(res.status, status, method + " " + route + " -> " + res.status);
  count++;
  return res.status === 200 || res.status === 201 ? res.json() : null;
}
try {
  for (let i = 0; i < 60; i++) {
    if (app.exitCode !== null) throw Error("server failed");
    try {
      if ((await fetch(base)).ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  const spec = await call("/swagger/v1/swagger.json", "GET", undefined, 200);
  assert(spec.paths["/devices/{id}"].delete);
  await call("/devices", "GET", undefined, 401);
  await call("/devices", "GET", undefined, 401, "invalid");
  await call("/auth/register", "POST", { name: "a", password: "no" }, 400);
  async function account() {
    const user = { name: randomUUID(), password: randomUUID() };
    await call("/auth/register", "POST", user, 201);
    await call("/auth/register", "POST", user, 409);
    await call("/auth/login", "POST", { ...user, password: randomUUID() }, 401);
    return (await call("/auth/login", "POST", user, 200)).token;
  }
  const a = await account(),
    b = await account(),
    cmd = { label: "LED", on: false };
  await call("/devices", "POST", { ...cmd, label: " " }, 400, a);
  const item = await call("/devices", "POST", cmd, 201, a),
    path = "/devices/" + item.id;
  assert.equal(item.on, false);
  assert.deepEqual(await call("/devices", "GET", undefined, 200, b), []);
  for (const method of ["GET", "PUT", "DELETE"])
    await call(path, method, method === "PUT" ? cmd : undefined, 404, b);
  const state = await call(path, "PUT", { label: "Room", on: true }, 200, a);
  assert.equal(state.on, true);
  assert.equal(state.label, "Room");
  assert(Number.isFinite(state.humidity));
  assert.equal((await call(path, "GET", undefined, 200, a)).on, true);
  await call(path, "DELETE", undefined, 204, a);
  await call(path, "GET", undefined, 404, a);
  console.log(count, "HTTP checks passed");
} finally {
  app.kill();
}
