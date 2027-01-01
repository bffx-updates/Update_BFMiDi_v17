// ═══════════════════════════════════════════════════════════════════════════
//  DESENHOS DO ATUALIZADOR: que cabo entra em que porta
//
//  Fotos em 3D montadas em camadas (production/passos/*.webp, feitas por
//  tools/passos_3d/): a porta, a sombra, a ponta de metal e o corpo do plugue
//  com o fio. A câmera das fotos não tem perspectiva, então o plugue anda em
//  linha reta com um translate, e um recorte some com a parte da ponta que já
//  entrou. Só a porta aparece, nunca a controladora (pedido do dono).
//
//  A porta DEVICE é USB-B na BFMiDi S3 e USB-C na BFMiDi 1, 2 e 3 (`deviceC`);
//  a HOST é USB-C em todas. Antes de saber o modelo, os desenhos que não pedem
//  nada mostram o lado do computador, que é igual para todos.
//
//  `art(kind, { deviceC })` devolve o HTML do quadro. As classes .cena-* vivem no
//  CSS da página; o movimento só existe sem "reduzir movimento".
// ═══════════════════════════════════════════════════════════════════════════

// Medidas do quadro, em % (saem do camadas.py): p = centro da porta, x e z = 1 mm
// no plano dela, f = 1 mm para fora, m e c = posição e largura da ponta e do corpo
// com o plugue encaixado, clip = o recorte da ponta.
const PORTAS = {"b":{"p":[52.0,46.5],"x":[1.0204,0.2396],"z":[0.0,-1.0958],"f":[-0.6131,0.3987],"m":[44.8312,37.8499,17.1875],"c":[-3.997,39.7249,61.4844],"clip":"polygon(evenodd, -60.00% -60.00%, 160.00% -60.00%, 160.00% 160.00%, -60.00% 160.00%, -60.00% -60.00%, 47.81% 42.63%, 49.46% 41.24%, 73.68% 25.49%, 79.38% 26.83%, 81.03% 28.99%, 81.03% 36.08%, 56.81% 51.83%, 47.81% 49.72%, 47.81% 42.63%, 47.71% 49.71%, 56.29% 51.73%, 56.29% 44.97%, 54.71% 42.92%, 49.29% 41.64%, 47.71% 42.96%, 47.71% 49.71%, 47.81% 42.63%, -60.00% -60.00%)"},"c":{"p":[52.0,46.5],"x":[1.0204,0.2396],"z":[0.0,-1.0958],"f":[-0.6131,0.3987],"m":[45.4562,41.4436,15.0781],"c":[-3.997,42.2249,61.9531],"clip":"polygon(evenodd, -60.00% -60.00%, 160.00% -60.00%, 160.00% 160.00%, -60.00% 160.00%, -60.00% -60.00%, 47.86% 45.26%, 47.88% 45.04%, 47.93% 44.83%, 48.01% 44.64%, 48.12% 44.47%, 48.25% 44.33%, 48.41% 44.22%, 72.63% 28.47%, 72.81% 28.40%, 73.00% 28.36%, 73.21% 28.35%, 73.42% 28.38%, 79.63% 29.84%, 79.84% 29.91%, 80.05% 30.01%, 80.24% 30.14%, 80.42% 30.30%, 80.58% 30.49%, 80.72% 30.69%, 80.83% 30.91%, 80.91% 31.14%, 80.96% 31.37%, 80.97% 31.60%, 80.97% 31.60%, 80.96% 31.82%, 80.91% 32.02%, 80.83% 32.21%, 80.72% 32.38%, 80.58% 32.52%, 80.42% 32.63%, 56.20% 48.38%, 56.02% 48.45%, 55.83% 48.50%, 55.62% 48.50%, 55.41% 48.47%, 49.20% 47.01%, 48.99% 46.94%, 48.79% 46.84%, 48.59% 46.71%, 48.41% 46.55%, 48.25% 46.37%, 48.12% 46.16%, 48.01% 45.94%, 47.93% 45.72%, 47.88% 45.49%, 47.86% 45.26%, 47.86% 45.26%, 54.96% 48.56%, 55.16% 48.59%, 55.35% 48.59%, 55.54% 48.55%, 55.71% 48.48%, 55.86% 48.38%, 55.99% 48.24%, 56.10% 48.08%, 56.17% 47.90%, 56.22% 47.70%, 56.23% 47.49%, 56.23% 47.49%, 56.22% 47.28%, 56.17% 47.06%, 56.10% 46.84%, 55.99% 46.63%, 55.86% 46.44%, 55.71% 46.26%, 55.54% 46.11%, 55.35% 45.98%, 55.16% 45.89%, 54.96% 45.82%, 49.04% 44.44%, 48.84% 44.41%, 48.65% 44.41%, 48.46% 44.45%, 48.29% 44.52%, 48.14% 44.62%, 48.01% 44.76%, 47.90% 44.92%, 47.83% 45.10%, 47.78% 45.30%, 47.77% 45.51%, 47.77% 45.51%, 47.78% 45.72%, 47.83% 45.94%, 47.90% 46.16%, 48.01% 46.37%, 48.14% 46.56%, 48.29% 46.74%, 48.46% 46.89%, 48.65% 47.02%, 48.84% 47.11%, 49.04% 47.18%, 54.96% 48.56%, 47.86% 45.26%, -60.00% -60.00%)"},"a":{"p":[52.0,46.5],"x":[1.0204,0.2396],"z":[0.0,-1.0958],"f":[-0.6131,0.3987],"m":[42.9562,37.6155,22.7344],"c":[-3.997,40.6624,63.6719],"clip":"polygon(evenodd, -60.00% -60.00%, 160.00% -60.00%, 160.00% 160.00%, -60.00% 160.00%, -60.00% -60.00%, 45.88% 42.72%, 45.88% 42.64%, 45.90% 42.57%, 45.93% 42.50%, 45.97% 42.44%, 46.02% 42.39%, 46.08% 42.35%, 70.30% 26.60%, 70.36% 26.57%, 70.43% 26.56%, 70.50% 26.55%, 70.58% 26.57%, 82.47% 29.36%, 82.55% 29.38%, 82.62% 29.42%, 82.69% 29.47%, 82.76% 29.52%, 82.81% 29.59%, 82.86% 29.66%, 82.90% 29.74%, 82.93% 29.82%, 82.95% 29.91%, 82.95% 29.99%, 82.95% 34.13%, 82.95% 34.21%, 82.93% 34.29%, 82.90% 34.35%, 82.86% 34.41%, 82.81% 34.46%, 82.76% 34.50%, 58.54% 50.25%, 58.47% 50.28%, 58.40% 50.30%, 58.33% 50.30%, 58.25% 50.29%, 46.36% 47.49%, 46.28% 47.47%, 46.21% 47.43%, 46.14% 47.39%, 46.08% 47.33%, 46.02% 47.26%, 45.97% 47.19%, 45.93% 47.11%, 45.90% 47.03%, 45.88% 46.94%, 45.88% 46.86%, 45.88% 42.72%, 57.66% 50.30%, 57.74% 50.31%, 57.81% 50.30%, 57.87% 50.29%, 57.93% 50.26%, 57.99% 50.23%, 58.03% 50.18%, 58.07% 50.12%, 58.10% 50.06%, 58.12% 49.99%, 58.12% 49.91%, 58.12% 45.96%, 58.12% 45.89%, 58.10% 45.81%, 58.07% 45.73%, 58.03% 45.65%, 57.99% 45.58%, 57.93% 45.52%, 57.87% 45.47%, 57.81% 45.42%, 57.74% 45.39%, 57.66% 45.36%, 46.34% 42.70%, 46.26% 42.69%, 46.19% 42.70%, 46.13% 42.71%, 46.07% 42.74%, 46.01% 42.77%, 45.97% 42.82%, 45.93% 42.88%, 45.90% 42.94%, 45.88% 43.01%, 45.88% 43.09%, 45.88% 47.04%, 45.88% 47.11%, 45.90% 47.19%, 45.93% 47.27%, 45.97% 47.35%, 46.01% 47.42%, 46.07% 47.48%, 46.13% 47.53%, 46.19% 47.58%, 46.26% 47.61%, 46.34% 47.64%, 57.66% 50.30%, 45.88% 42.72%, -60.00% -60.00%)"}};
const ALVO = { b: [17.6, 16.8, 3], c: [15.6, 9.6, 4.8], a: [18.6, 10.8, 2.4] };   // o contorno azul, em mm
const LONGE = 25;                                                                 // mm fora da porta

const n = (v) => Number(v.toFixed(3));

// t = b | c | a · label = DEVICE | HOST · move = in | out | "" (encaixado)
// gear = cabo de um pedal (escuro) · ping = a página está ouvindo a porta · data = dados no fio
function cena(kind, t, { label = "", move = "", gear = false, ping = false, data = false } = {}) {
  const p = PORTAS[t], [w, h, r] = ALVO[t];
  const plane = `matrix(${p.x[0]} ${p.x[1]} ${n(-p.z[0])} ${n(-p.z[1])} ${p.p[0]} ${p.p[1]})`;
  const img = (name, b, cls) => `<img class="cena-i ${cls || ""}" src="passos/${t}-${name}.webp" alt=""${b ? ` style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}%"` : ""}>`;
  const at = (d) => [n(p.p[0] + p.f[0] * d), n(p.p[1] + p.f[1] * d)];
  const [x0, y0] = at(74), run = 34;
  const dots = data ? `<svg class="cena-s" viewBox="0 0 100 100"><g class="cena-data" style="--gx:${n(-p.f[0] * run)}px;--gy:${n(-p.f[1] * run)}px">${[1, 2, 3].map((k) => `<circle class="d${k}" cx="${x0}" cy="${y0}" r=".95"/>`).join("")}</g></svg>` : "";
  return `<div class="cena is-${kind}${move ? " is-" + move : ""}${gear ? " is-gear" : ""}" aria-hidden="true"><div class="cena-q" style="--fx:${n(p.f[0] * LONGE)}%;--fy:${n(p.f[1] * LONGE)}%">
    ${img("painel")}
    <svg class="cena-s" viewBox="0 0 100 100"><g transform="${plane}">
      ${label ? `<rect class="cena-lbl" x="${label === "HOST" ? -12.5 : -16.5}" y="-21.6" width="${label === "HOST" ? 25 : 33}" height="8.8" rx="1.5"/><text class="cena-lbl-t" x="0" y="-14.9" text-anchor="middle">${label}</text>` : ""}
      <rect class="cena-alvo" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${r}"/>
      ${ping ? `<rect class="cena-ping" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${r}"/>` : ""}</g></svg>
    ${img("sombra", null, "cena-sombra")}
    <div class="cena-fenda" style="clip-path:${p.clip}"><div class="cena-anda">${img("metal", p.m)}</div></div>
    <div class="cena-anda">${img("corpo", p.c)}</div>${dots}</div></div>`;
}

// plug      o cabo do computador entra na DEVICE
// pc        a outra ponta entra no computador
// idle      o cabo no lugar
// scan      a página lê a controladora pelo cabo
// flash     dados indo pelo cabo
// ── USB HOST ──
// oneCable  o cabo do computador SAI da porta HOST ("deixe um cabo só")
// gearOut   o cabo do pedal ou do hub SAI da HOST
// hostPlug  o cabo do computador ENTRA na HOST
// hostIdle · hostFlash   os de cima, na porta HOST
// Da controladora encontrada até o fim o quadro é das novidades: os desenhos de
// gravação só aparecem se a lista delas não carregar.
export function art(kind, { deviceC = null } = {}) {
  const dev = (o) => (deviceC === null ? cena(kind, "a", o) : cena(kind, deviceC ? "c" : "b", { label: "DEVICE", ...o }));
  const host = (o) => cena(kind, "c", { label: "HOST", ...o });
  switch (kind) {
    case "plug": return cena(kind, deviceC ? "c" : "b", { label: "DEVICE", move: "in" });
    case "pc": return cena(kind, "a", { move: "in" });
    case "scan": return dev({ ping: true, data: true });
    case "flash": return dev({ data: true });
    case "oneCable": return host({ move: "out" });
    case "gearOut": return host({ move: "out", gear: true });
    case "hostPlug": return host({ move: "in" });
    case "hostIdle": return host();
    case "hostFlash": return host({ data: true });
    default: return dev();
  }
}

// As imagens entram no cache enquanto a pessoa lê: a troca de passo não espera.
export function preload() {
  for (const t of ["b", "c", "a"]) for (const k of ["painel", "sombra", "metal", "corpo"]) new Image().src = `passos/${t}-${k}.webp`;
}
