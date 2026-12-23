const I = {
    p0: "img/placa-flores-naturais.webp",
    p1: "img/placa-glam.webp",
    p2: "img/placa-romance.webp",
    p3: "img/placa-imperial.webp",
    c0: "img/cuia-flores-naturais.webp",
    c1: "img/cuia-glam.webp",
    c2: "img/cuia-romance.webp",
    c3: "img/cuia-imperial.webp",
  },
  N = ["Flores Naturais", "Glam", "Romance", "Imperial"],
  $ = (s) => document.querySelector(s),
  all = (s) => document.querySelectorAll(s),
  fill = (s, a, f) => ($(s).innerHTML = a.map(f).join(""));
fill(
  "#stage",
  N,
  (n, i) =>
    `<div class="sl"><img class="cuia" src="${I["c" + i]}" alt="Cuia ${n}"><img class="placa" src="${I["p" + i]}" alt="Coleção ${n}"></div>`,
);
const C = [
  [
    "Linha Autoral & Flores Naturais (Afetiva)",
    "Lançamento autoral. Onde a memória ganha forma. Trabalhamos com hortênsias naturais secas em diversas cores e também eternizamos flores de buquês, casamentos, formaturas ou datas especiais com todo o cuidado artesanal.",
    "flores com valor sentimental enviadas por você.",
    "New signature line. Where memories take shape: dried hydrangeas and your own flowers from weddings, graduations or special dates.",
  ],
  [
    "Linha Glam (Luxo & Brilho)",
    "Criada para quem ama brilho sofisticado e presença marcante. Reúne pigmentos cintilantes, aplicação generosa de folhas de ouro champanhe e detalhes em strass que iluminam cada mate.",
    "bocal dourado, strass finos, iniciais em relevo e porongo preto ou natural.",
    "For lovers of sophisticated shine: shimmering pigments, champagne gold leaf and rhinestones.",
  ],
  [
    "Linha Romance (Delicadeza)",
    "Inspirada na leveza e no afeto. Traz paleta em rosé seda, creme pérola e efeitos translúcidos combinados com corações, borboletas e pérolas delicadas em uma composição suave, acolhedora e feminina.",
    "pingentes de borboleta, corações, pérolas e hortênsias em tons pastel.",
    "Silk rosé and pearl cream, translucent effects, hearts, butterflies and pearls.",
  ],
  [
    "Linha Imperial (Clássica & Imponente)",
    "Clássica, imponente e atemporal. Inspirada em pedras naturais, apresenta veios marmorizados em tons profundos como preto, vermelho, verde e creme com acabamento dourado espelhado.",
    "bocal e base harmonizados com alto brilho espelhado.",
    "Classic and timeless: stone-inspired marbled veins in deep tones with a mirrored gold finish.",
  ],
];
let en = false;
function tr() {
  all("[data-en]").forEach((e) => {
    e.dataset.pt ??= e.textContent;
    e.textContent = en ? e.dataset.en : e.dataset.pt;
  });
  document.documentElement.lang = en ? "en" : "pt-BR";
}
fill("#filtros", N, (n, i) => `<button class="fl" data-i="${i}">${n}${i ? "" : " ✦"}</button>`);
function col(i) {
  const c = C[i];
  all("#filtros button").forEach((b, j) => b.setAttribute("aria-pressed", i == j));
  $("#col").innerHTML =
    `<img src="${I["c" + i]}" alt="Cuia ${N[i]}" class="h-80 w-full object-contain"><div><h3 class="!text-4xl">${c[0]}</h3><p class="my-4" data-en="${c[3]}">${c[1]}</p><p><b>Ideal com:</b> ${c[2]}</p><a href="#pedido" class="btn p mt-4" data-en="Order this line" data-l="${i}">Pedir esta linha</a></div>`;
  tr();
}
$("#filtros").onclick = (e) => {
  const b = e.target.closest("button");
  b && col(+b.dataset.i);
};
col(0);
$("#col").onclick = (e) => {
  const a = e.target.closest("[data-l]");
  if (a) $("[name=Linha]").selectedIndex = +a.dataset.l;
};
const card = (s, a, num) =>
  fill(s, a.split("~"), (t, i) => {
    const [h, p] = t.split("|");
    return `<li class="card !block"><h3>${num ? i + 1 + ". " : ""}${h}</h3><p>${p}</p></li>`;
  });
card(
  "#etapas",
  "Escolha a linha|Glam, Romance, Imperial ou Autoral com Flores.~Modelo da cuia|Madeira, Porongo Natural, Porongo Vermelho ou Porongo Preto.~Bocal e base|Cores e pigmentos em resina (marmorizado, translúcido ou perolado) com folhas de ouro champanhe, prata, rosé ou coloridas.~Acessórios|Borboletas coloridas, corações esmaltados, letras A–Z e & com strass, flores delicadas, coração e borboleta de strass, patinhas, cão e gato, Nossa Senhora, olho grego, chatons de strass e hortênsias secas em várias cores.",
  1,
);
card(
  "#tempo",
  "Envio da flor|Entregue no ateliê em Alegrete ou envie de qualquer cidade seguindo nosso guia de embalagem.~Preparação e eternização|Suas flores passam por desidratação cuidadosa e encapsulamento em resina cristalina.~Entrega|Sua cuia afetiva chega pronta, embalada com todo o carinho para acompanhar seus momentos.",
  1,
);

fill(
  "#dep",
  [
    "Varejo • Linha Glam|Quando abri a caixa fiquei sem palavras! O brilho da resina e o cuidado com a folha de ouro superaram tudo que eu imaginava.|Camila R., Alegrete/RS",
    "Cuia Afetiva|Eternizar as flores do meu casamento em uma cuia foi a decisão mais linda que tomei. Agora tomo meu mate todo dia lembrando daquele dia.|Fernanda M., Uruguaiana/RS",
    "Atacado (+15 un.)|Encomendamos 25 cuias personalizadas para os brindes da nossa empresa. Todas vieram impecáveis e dentro do prazo combinado.|Mariana S., Porto Alegre/RS",
  ],
  (t) => {
    const [a, b, c] = t.split("|");
    return `<blockquote class="card"><b>${a}</b><p class="italic my-2">“${b}”</p><small>${c}</small></blockquote>`;
  },
);
fill(".mq div", [0, 1], () =>
  [
    "Feitas à mão em Alegrete • RS",
    "Cuias Resinadas Exclusivas",
    "Eternização de Flores",
    "Acabamento em Folha de Ouro",
    "Atacado para Eventos (+15 un.)",
    "Você imagina, a gente cria juntas",
  ]
    .map((t) => `<span>✦ ${t}</span>`)
    .join(""),
);
all(".menu").forEach(
  (m) =>
    (m.innerHTML = [
      ["colecoes", "Coleções", "Collections"],
      ["personalize", "Personalize", "Customize"],
      ["afetivas", "Afetivas", "Keepsakes"],
      ["pedido", "Pré-pedido", "Pre-order"],
      ["sobre", "Sobre", "About"],
      ["faq", "FAQ", "FAQ"],
    ]
      .map((a) => `<a href="#${a[0]}" data-en="${a[2]}">${a[1]}</a>`)
      .join("")),
);
let cur = 0,
  t0 = performance.now();
const sl = document.querySelectorAll(".sl");
function go(n) {
  cur = (n + 4) % 4;
  sl.forEach((s, i) => {
    s.classList.toggle("on", i == cur);
    s.dataset.p = (i - cur + 4) % 4;
  });
  $("#seg").textContent = "A seguir: " + N[(cur + 1) % 4] + " →";
  $("#num").textContent = `0${cur + 1} / 04`;
  $("#nome").textContent = N[cur];
  t0 = performance.now();
}
function tick(now) {
  if ($("#varejo").hidden) t0 = now;
  const p = Math.max(0, now - t0) / 10000;
  $("#ring").style.strokeDashoffset = 100 - Math.min(p, 1) * 100;
  if (p >= 1) go(cur + 1);
  requestAnimationFrame(tick);
}
$("#ant").onclick = () => go(cur - 1);
$("#prox").onclick = () => go(cur + 1);
go(0);
requestAnimationFrame(tick);

const tabs = all(".tab");
let at = false;
function tab(a) {
  at = a;
  $("#varejo").hidden = a;
  $("#atacado").hidden = !a;
  tabs.forEach((b, i) => b.setAttribute("aria-selected", i == +a));
  $("#tp").textContent = a ? "no atacado." : "começa aqui.";
  const q = $("[name=Quantidade]");
  q.min = q.value = a ? 15 : 1;
}
tabs.forEach(
  (b, i) =>
    (b.onclick = () => {
      tab(!!i);
      scrollTo(0, 0);
    }),
);
tab(false);
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute("href").slice(1),
    el = id && document.getElementById(id);
  if (el && at && $("#varejo").contains(el)) {
    e.preventDefault();
    tab(false);
    el.scrollIntoView();
  }
});
$("#form").onsubmit = (e) => {
  e.preventDefault();
  const m =
    `Olá! Pré-pedido de ${at ? "ATACADO" : "VAREJO"}:\n` +
    [...new FormData(e.target)].map(([k, v]) => `${k}: ${v || "-"}`).join("\n");
  window.open("https://wa.me/5555999021675?text=" + encodeURIComponent(m), "_blank");
};
const st = $("#stage"),
  calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
let last = 0;
function po(x, y) {
  const p = document.createElement("i");
  p.className = "po";
  p.style.cssText = `left:${x + Math.random() * 50 - 25}px;top:${y}px`;
  document.body.append(p);
  p.animate(
    [
      { opacity: 1 },
      {
        opacity: 0,
        transform: `translate(${Math.random() * 40 - 20}px,${80 + Math.random() * 90}px) rotate(200deg)`,
      },
    ],
    1300,
  ).onfinish = () => p.remove();
}
st.onpointermove = (e) => {
  if (calm) return;
  const r = st.getBoundingClientRect(),
    d = (e.clientX - r.left) / r.width - 0.5;
  all("#stage .cuia").forEach((c) => {
    c.style.rotate = d * 10 + "deg";
    c.style.translate = d * 16 + "px";
  });
  if (e.timeStamp - last > 45) {
    last = e.timeStamp;
    po(e.clientX, e.clientY);
    po(e.clientX, e.clientY - 20);
  }
};
st.onpointerleave = () => all("#stage .cuia").forEach((c) => (c.style.rotate = c.style.translate = ""));
st.onpointerenter = st.onpointerdown = (e) => {
  if (calm) return;
  st.classList.add("wob");
  setTimeout(() => st.classList.remove("wob"), 1200);
  for (let i = 0; i < 14; i++) po(e.clientX, e.clientY - 40);
};
let fs = 100;
$("#abrir").onclick = () => {
  const m = $("#a11");
  m.hidden = !m.hidden;
  $("#abrir").setAttribute("aria-expanded", !m.hidden);
};
$("#a11").onclick = (e) => {
  const a = e.target.dataset.a;
  if (!a) return;
  if (a == "hc") document.body.classList.toggle("hc");
  else if (a == "+" || a == "-") {
    fs = Math.min(140, Math.max(90, fs + (a == "+" ? 10 : -10)));
    document.documentElement.style.fontSize = fs + "%";
  } else {
    en = a == "en";
    tr();
  }
};

const X = {
  madeira: "img/modelo-madeira.webp",
  natural: "img/modelo-porongo-natural.webp",
  preto: "img/modelo-porongo-preto.webp",
  vermelho: "img/modelo-porongo-vermelho.webp",
  aneis: "img/aros-com-flores.webp",
  azul: "img/cuia-glam-azul.webp",
  nomes: "img/cuias-com-nomes.webp",
};
$("#logo2").src = $("#logo").src;
fill(
  "#bases",
  [
    ["madeira", "Madeira"],
    ["natural", "Porongo natural"],
    ["vermelho", "Porongo vermelho"],
    ["preto", "Porongo preto"],
  ],
  (b) =>
    `<figure class="card !bg-[#F6EFEA] text-center"><img src="${X[b[0]]}" alt="${b[1]}" class="rounded-xl"><figcaption class="mt-2 font-semibold">${b[1]}</figcaption></figure>`,
);
function thumbs() {
  const i = [...all("#filtros button")].findIndex((b) => b.getAttribute("aria-pressed") == "true"),
    m = $("#col img"),
    F = [
      [[I.c0], [X.aneis], [$("#afetivas img").src]],
      [[I.c1], [X.madeira], [X.natural], [X.azul]],
      [[I.c2], [X.nomes, "3%"]],
      [[I.c3], [X.vermelho], [X.nomes, "96%"]],
    ][i];
  const box = document.createElement("div");
  box.className = "md:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-3";
  F.forEach(([u, p], j) => {
    const b = document.createElement("button");
    b.className = "rounded-xl overflow-hidden border-2 border-transparent aria-pressed:border-[#C9A24B]";
    b.setAttribute("aria-pressed", !j);
    b.innerHTML = `<img src="${u}" alt="Coleção ${N[i]}, foto ${j + 1}" class="w-full aspect-square object-cover" style="object-position:${p || "center"}">`;
    b.onclick = () => {
      m.src = u;
      m.style.objectFit = p ? "cover" : "contain";
      m.style.objectPosition = p || "center";
      [...box.children].forEach((c) => c.setAttribute("aria-pressed", c == b));
    };
    box.append(b);
  });
  $("#col").append(box);
}
$("#filtros").addEventListener("click", thumbs);
thumbs();
const G = [
  ["a sua cuia", "your gourd"],
  ["as suas cores", "your colors"],
  ["as suas flores", "your flowers"],
  ["o seu nome", "your name"],
];
let g = 0;
if (!calm)
  setInterval(() => {
    const e = $("#gira"),
      n = e.cloneNode();
    g = (g + 1) % 4;
    n.textContent = G[g][en ? 1 : 0];
    n.removeAttribute("data-en");
    delete n.dataset.pt;
    e.replaceWith(n);
  }, 2500);
document.addEventListener("click", (e) => {
  if (!e.target.closest("#a11,#abrir")) {
    $("#a11").hidden = true;
    $("#abrir").setAttribute("aria-expanded", false);
  }
});
tr();

all("main section").forEach((e, i) => {
  if (i && e.id != "colecoes")
    e.insertAdjacentHTML(
      "beforebegin",
      '<div class="div" aria-hidden="true"><svg class="w-9 h-9"><use href="#cu"/></svg></div>',
    );
});
const P = all("#etapas li");
P[1].insertAdjacentHTML(
  "beforeend",
  '<button type="button" class="btn mt-5 bg-white text-[#5A3A36]">Ver materiais</button>',
);
P[1].querySelector("button").onclick = () => $("#mat").showModal();
$("#mat").onclick = (e) => {
  if (e.target.id == "mat") e.target.close();
};
function pinta() {
  const w = innerWidth >= 1100;
  P.forEach((l, i) =>
    l.classList.toggle("on", l.getBoundingClientRect().top < innerHeight * (0.8 - (w ? i * 0.13 : 0))),
  );
}
addEventListener("scroll", pinta, { passive: true });
pinta();

fill(
  "#qs",
  [
    [
      "Qual é o prazo de produção?",
      "Cada cuia é produzida artesanalmente e a resina exige tempo de cura, por isso o prazo varia conforme o modelo e a fila da semana. Consulte pelo WhatsApp antes de fechar o pedido.",
    ],
    [
      "Como envio as flores para eternização?",
      "Assim que iniciarmos a conversa no WhatsApp, enviamos o passo a passo de desidratação e embalagem. Você envia pelos Correios ou entrega presencialmente em Alegrete, RS.",
    ],
    [
      "Quais são as formas de pagamento?",
      "Pix, transferência bancária e cartão de crédito (consulte o parcelamento). Em peças sob encomenda, solicitamos sinal para reservar a produção.",
    ],
    [
      "Como funcionam entregas, retiradas e regras do atacado (+15 un.)?",
      "Em Alegrete, combinamos retirada no ateliê ou entrega local; para o resto do Brasil, Correios ou transportadora com embalagem reforçada. No atacado, o mínimo é de 15 unidades nos modelos padrão, e os adicionais são orçados à parte.",
    ],
    [
      "Posso personalizar com nome, iniciais ou acessórios?",
      "Sim. Há letras de A a Z e & com strass, borboletas, corações, flores, patinhas, Nossa Senhora, olho grego e outros detalhes. Conte sua ideia no pré-pedido.",
    ],
    [
      "Cuidados com a sua cuia resinada",
      "Lave apenas com água corrente e esponja macia, sem deixar a parte resinada de molho. Seque suavemente após o uso e guarde em local arejado.",
    ],
  ],
  (q) => `<details><summary>${q[0]}</summary><p class="mt-3">${q[1]}</p></details>`,
);
all("[data-aba]").forEach(
  (a) =>
    (a.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      tab(a.dataset.aba == "1");
      scrollTo(0, 0);
    }),
);

all(".mods img[data-x]").forEach((m) => (m.src = X[m.dataset.x]));
const tb0 = tab;
tab = (a) => {
  tb0(a);
  const f = $("#fa"),
    l = $("[name=Linha]");
  f.hidden = f.disabled = !a;
  l.disabled = a;
  l.parentElement.hidden = a;
  $("#form .btn").textContent = a ? "Solicitar orçamento de atacado no WhatsApp" : "Enviar pelo WhatsApp";
};
tab(at);

document.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest(".btn,.fl,.seta,.tab,#abrir,.menu a");
    if (!b) return;
    b.classList.add("clicado");
    setTimeout(() => b.classList.remove("clicado"), 450);
  },
  true,
);

sl.forEach((s, i) => (s.querySelector(".cuia").onclick = () => go(i)));
