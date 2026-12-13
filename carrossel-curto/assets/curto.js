/* Carrossel curto ilustrado — Rafazitos (@urafazitos)
   1. Calcula as cores de cada lâmina pelo contraste WCAG do fundo (data-fundo).
   2. Desenha personagens (pictogramas de sinalização) e objetos nas .cena.
   3. Gera id, letreiro, @ e "ARRASTE →" de cada lâmina.
   4. Checa contraste, margem de 60px, sobreposição, palavras e tamanho mínimo,
      e escreve o resultado em <pre id="checagem"> (visão de quadro).
   Abra sem #: quadro com todas as lâminas e a checagem. Abra com #s3: só a lâmina 3, em tamanho real. */
(function () {
  const PAL = { carvao: "#25282A", ocre: "#D99A00", gelo: "#F2EEE4", granito: "#A94732" };

  // ---------- contraste ----------
  function rgb(hex) { const h = hex.replace("#", ""); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); }
  function lum(c) {
    const [r, g, b] = (typeof c === "string" ? rgb(c) : c).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  function contraste(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  const melhor = (fundo, opcoes) => opcoes.reduce((m, c) => (contraste(fundo, c) > contraste(fundo, m) ? c : m));

  // Cores de uma lâmina a partir do fundo. Só cores da paleta; nunca azul, nunca branco puro.
  function coresDe(nome) {
    const fundo = PAL[nome] || PAL.carvao;
    const tinta = melhor(fundo, [PAL.carvao, PAL.gelo]);
    const escuro = tinta === PAL.gelo; // fundo escuro (carvão, granito)
    const c = { nome, fundo, tinta };
    c.destaque = nome === "carvao" ? PAL.ocre : nome === "gelo" ? PAL.granito : tinta;
    if (nome === "ocre" || nome === "granito") { c.hlFundo = PAL.carvao; c.hlTinta = PAL.ocre; }
    else { c.hlFundo = PAL.ocre; c.hlTinta = PAL.carvao; }
    c.bloco = nome === "gelo" ? PAL.carvao : PAL.gelo;
    c.blocoTinta = melhor(c.bloco, [PAL.carvao, PAL.gelo]);
    c.blocoDestaque = c.bloco === PAL.carvao ? PAL.ocre : PAL.granito;
    if (nome === "ocre") { c.botao = PAL.carvao; c.botaoTinta = PAL.ocre; c.botaoSombra = PAL.granito; }
    else { c.botao = PAL.ocre; c.botaoTinta = PAL.carvao; c.botaoSombra = nome === "granito" ? PAL.carvao : PAL.granito; }
    c.letreiro = escuro ? "assets/letreiro-rafael-mono-gelo.svg" : "assets/letreiro-rafael-mono-carvao.svg";
    // acessórios dos pictogramas
    c.capacete = nome === "ocre" ? (tinta === PAL.carvao ? PAL.gelo : PAL.carvao) : PAL.ocre;
    c.gravata = PAL.granito;
    c.pasta = nome === "granito" ? PAL.carvao : PAL.granito;
    return c;
  }

  // ---------- personagens: pictogramas de sinalização ----------
  // Canto vivo, terminais retos (butt/miter), cheios, sem contorno. viewBox -140 -40 680 870, pés em y=815.
  // data-boneco = tipo pronto; data-acessorios = lista extra separada por vírgula (soma aos do tipo).
  const ELENCO = {
    pessoa: [], mulher: ["saia", "coque"],
    trabalhador: ["capacete"], trabalhadora: ["capacete", "saia"],
    patrao: ["gravata", "pasta"], estudante: ["mochila"],
    idoso: ["bone", "bengala"], idosa: ["saia", "coque", "bengala"],
    motorista: ["bone"], saude: ["cruz"], enfermeira: ["saia", "cruz", "coque"],
    entregador: ["bone", "caixa"], militante: ["megafone"],
  };
  const PE = { pa: [[166, 620], [164, 815]], pb: [[234, 620], [236, 815]] };
  const BRACO_A = [[100, 300], [94, 445]], BRACO_B = [[300, 300], [306, 445]];
  const POSES = {
    "em-pe": { a: BRACO_A, b: BRACO_B, ...PE },
    "andando": { a: [[78, 292], [54, 420]], b: [[322, 296], [354, 410]], pa: [[146, 615], [106, 815]], pb: [[244, 612], [284, 815]] },
    "correndo": { incl: 26, a: [[40, 250], [10, 160]], b: [[340, 290], [420, 230]], pa: [[110, 590], [20, 680]], pb: [[280, 600], [252, 815]] },
    "apontando": { a: BRACO_A, b: [[380, 108], [478, 36]], ...PE },
    "mostrando": { a: BRACO_A, b: [[392, 236], [498, 196]], ...PE },
    "acenando": { a: BRACO_A, b: [[372, 170], [372, 30]], ...PE },
    "pensando": { a: BRACO_A, b: [[330, 310], [246, 150]], ...PE },
    "protesto": { a: BRACO_A, b: [[372, 200], [384, 92]], ...PE },
    "comemorando": { a: [[56, 70], [78, -30]], b: [[344, 70], [322, -30]], ...PE },
    "mao-na-cintura": { a: [[30, 292], [150, 398]], b: [[370, 292], [250, 398]], ...PE },
    "bracos-abertos": { a: [[10, 220], [-90, 200]], b: [[390, 220], [490, 200]], ...PE },
    "cansado": { incl: 18, cab: [30, 24], a: [[116, 308], [130, 450]], b: [[314, 308], [328, 450]], pa: [[180, 622], [166, 815]], pb: [[240, 618], [234, 815]] },
    "sentado": { a: [[96, 300], [180, 380]], b: [[304, 300], [260, 390]], pa: [[330, 440], [330, 815]], pb: [[352, 440], [352, 815]], cadeira: true },
  };
  const pts = arr => arr.map(p => p.join(",")).join(" ");

  function boneco(el, cor, cores) {
    const tipo = el.dataset.boneco, pose = el.dataset.pose;
    const P = POSES[pose] || POSES["em-pe"];
    const ac = new Set([...(ELENCO[tipo] || []), ...(el.dataset.acessorios || "").split(",").map(x => x.trim()).filter(Boolean)]);
    if (pose === "protesto") ac.add("placa");
    const t = P.incl || 0, cab = P.cab || [0, 0];
    const hx = 200 + t * 1.5 + cab[0], hy = 86 + cab[1];
    const SA = [108 + t, 171], SB = [292 + t, 171], meio = [200 + t, 171];
    const [ax, ay] = P.a[1], [bx, by] = P.b[1];
    const oposta = cor === PAL.carvao ? PAL.gelo : PAL.carvao;          // contrasta com o corpo
    const destaque = cores.capacete;                                     // ocre (ou gelo/carvão no fundo ocre)
    const linha = (p, w, c = cor) => `<polyline points="${pts(p)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="2.2"/>`;
    let atras = "", g = "", frente = "";
    if (P.cadeira) atras += `<rect x="96" y="210" width="34" height="605" fill="${destaque}"/><rect x="96" y="440" width="290" height="34" fill="${destaque}"/><rect x="352" y="474" width="30" height="341" fill="${destaque}"/>`;
    if (ac.has("mochila")) atras += `<rect x="${126 + t}" y="176" width="148" height="230" fill="${destaque}"/>`;
    g += `<polygon points="${140 + t},148 ${260 + t},148 250,430 150,430" fill="${cor}"/>`;
    if (ac.has("saia") && !P.cadeira) g += `<polygon points="${146 + t * 0.6},330 ${254 + t * 0.6},330 300,620 100,620" fill="${cor}"/>`;
    g += linha([meio, SA, ...P.a], 46) + linha([meio, SB, ...P.b], 46);
    const quadril = P.cadeira ? [[172, 420], [228, 420]] : [[168, 400], [232, 400]];
    g += linha([quadril[0], ...P.pa], 60) + linha([quadril[1], ...P.pb], 60);
    g += `<circle cx="${hx}" cy="${hy}" r="50" fill="${cor}"/>`;
    if (ac.has("coque")) g += `<circle cx="${hx - 34}" cy="${hy - 40}" r="26" fill="${cor}"/>`;
    if (ac.has("capacete")) {
      frente += `<path d="M${hx - 57} ${hy - 6} A57 57 0 0 1 ${hx + 57} ${hy - 6} Z" fill="${destaque}"/>`;
      frente += `<rect x="${hx - 72}" y="${hy - 16}" width="144" height="18" fill="${destaque}"/>`;
    }
    if (ac.has("bone")) {
      frente += `<path d="M${hx - 54} ${hy - 8} A54 54 0 0 1 ${hx + 54} ${hy - 8} Z" fill="${destaque}"/>`;
      frente += `<rect x="${hx - 10}" y="${hy - 22}" width="96" height="16" fill="${destaque}"/>`;
    }
    if (ac.has("mochila")) frente += `<rect x="${158 + t}" y="150" width="16" height="190" fill="${destaque}"/><rect x="${226 + t}" y="150" width="16" height="190" fill="${destaque}"/>`;
    const cx = 200 + t * 0.8;
    if (ac.has("gravata")) frente += `<polygon points="${cx - 13},152 ${cx + 13},152 ${cx + 22},300 ${cx},332 ${cx - 22},300" fill="${cores.gravata}"/>`;
    if (ac.has("cruz")) { const k = cor === PAL.carvao ? PAL.gelo : PAL.granito; frente += `<rect x="${cx - 14}" y="196" width="28" height="92" fill="${k}"/><rect x="${cx - 46}" y="228" width="92" height="28" fill="${k}"/>`; }
    if (ac.has("pasta")) {
      frente += `<rect x="${ax - 30}" y="${ay - 2}" width="60" height="26" fill="none" stroke="${cores.pasta}" stroke-width="12"/>`;
      frente += `<rect x="${ax - 62}" y="${ay + 18}" width="124" height="88" fill="${cores.pasta}"/>`;
    }
    if (ac.has("sacola")) {
      frente += `<polyline points="${ax - 28},${ay + 40} ${ax - 28},${ay - 6} ${ax + 28},${ay - 6} ${ax + 28},${ay + 40}" fill="none" stroke="${destaque}" stroke-width="12"/>`;
      frente += `<polygon points="${ax - 60},${ay + 30} ${ax + 60},${ay + 30} ${ax + 50},${ay + 170} ${ax - 50},${ay + 170}" fill="${destaque}"/>`;
    }
    if (ac.has("bengala")) frente += `<rect x="${ax - 46}" y="${ay - 12}" width="52" height="16" fill="${cor}"/>` + linha([[ax - 38, ay], [ax - 52, 815]], 16);
    if (ac.has("caixa")) frente += `<rect x="${bx - 90}" y="${by - 120}" width="150" height="120" fill="${destaque}"/><rect x="${bx - 90}" y="${by - 72}" width="150" height="14" fill="${cores.fundo}"/>`;
    if (ac.has("celular")) frente += `<rect x="${bx - 24}" y="${by - 64}" width="48" height="86" fill="${oposta}"/><rect x="${bx - 14}" y="${by - 52}" width="28" height="52" fill="${destaque}"/>`;
    if (ac.has("megafone")) frente += `<polygon points="${bx - 6},${by - 26} ${bx + 104},${by - 70} ${bx + 104},${by + 70} ${bx - 6},${by + 26}" fill="${destaque}"/><rect x="${bx + 104}" y="${by - 78}" width="18" height="156" fill="${destaque}"/>`;
    if (ac.has("placa")) frente += linha([[bx, by + 120], [bx, by - 50]], 16) + `<rect x="${bx - 130}" y="${by - 170}" width="260" height="140" fill="${cores.bloco}"/>`;
    const tr = el.hasAttribute("data-espelhar") ? ` transform="translate(400,0) scale(-1,1)"` : "";
    return `<svg viewBox="-140 -40 680 870" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg"><g${tr}>${atras}${g}${frente}</g></svg>`;
  }

  // ---------- objetos (mesma linguagem: chapado, canto vivo, vazado na cor do fundo) ----------
  // Texto NUNCA dentro do SVG: rótulos e valores vão em HTML, para a checagem enxergar.
  function objeto(nome, d, cores) {
    const cor = d.cor ? PAL[d.cor] : cores.tinta;
    const vaz = cores.fundo;                                   // vazado = cor do fundo
    const oposta = cor === PAL.carvao ? PAL.gelo : PAL.carvao; // miolo contrastante
    const acento = cores.nome === "ocre" ? oposta : PAL.ocre;
    const dentro = oposta === PAL.gelo ? PAL.granito : PAL.ocre; // detalhe sobre o miolo contrastante
    const qtd = Math.max(1, Math.min(12, +(d.quantidade || 3)));
    const R = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
    const svg = (vb, corpo) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg"><g>${corpo}</g></svg>`;
    const ponteiros = (cx, cy, r, h, m, c) =>
      `<rect x="-12" y="${-r * 0.58}" width="24" height="${r * 0.58}" fill="${c}" transform="translate(${cx},${cy}) rotate(${h * 30 + m * 0.5})"/>` +
      `<rect x="-8" y="${-r * 0.8}" width="16" height="${r * 0.8}" fill="${c}" transform="translate(${cx},${cy}) rotate(${m * 6})"/>`;
    const marcas = (cx, cy, r, c) => { let s = ""; for (let i = 0; i < 12; i++) s += `<rect x="-6" y="${-r + 8}" width="12" height="${i % 3 ? 18 : 30}" fill="${c}" transform="translate(${cx},${cy}) rotate(${i * 30})"/>`; return s; };
    const h = +(d.horas || 8), m = +(d.minutos || 0);
    switch (nome) {
      case "marmita-relogio": {
        const vapor = d.vapor !== "sim" ? "" : [190, 300, 410].map(x => `<polyline points="${x},96 ${x + 22},66 ${x - 4},36 ${x + 18},6" fill="none" stroke="${cor}" stroke-width="16" stroke-linecap="butt" stroke-linejoin="miter"/>`).join("");
        const centro = oposta === PAL.carvao ? PAL.ocre : PAL.granito;
        return svg("0 -10 600 570", `${vapor}${R(20, 118, 560, 50, cor)}<polygon points="36,180 564,180 544,548 56,548" fill="${cor}"/>
          <polyline points="18,250 18,140 582,140 582,250" fill="none" stroke="${acento}" stroke-width="18" stroke-linejoin="miter"/>
          ${R(0, 236, 40, 70, acento)}${R(560, 236, 40, 70, acento)}
          <circle cx="300" cy="364" r="146" fill="${oposta}"/>${marcas(300, 364, 136, cor)}${ponteiros(300, 364, 146, h, m, cor)}<circle cx="300" cy="364" r="18" fill="${centro}"/>`);
      }
      case "relogio":
        return svg("0 0 600 600", `<circle cx="300" cy="300" r="290" fill="${cor}"/><circle cx="300" cy="300" r="250" fill="${oposta}"/>${marcas(300, 300, 240, cor)}${ponteiros(300, 300, 250, h, m, cor)}<circle cx="300" cy="300" r="24" fill="${acento}"/>`);
      case "calendario": {
        const dia = +(d.dia || 10); let q = "";
        for (let i = 0; i < 28; i++) { const x = 70 + (i % 7) * 64, y = 230 + Math.floor(i / 7) * 64; q += R(x, y, 44, 44, i + 1 === dia ? dentro : cor); }
        return svg("0 0 580 560", `${R(30, 60, 520, 480, oposta)}${R(30, 60, 520, 120, cor)}${R(130, 20, 30, 90, acento)}${R(420, 20, 30, 90, acento)}${q}`);
      }
      case "onibus":
        return svg("0 0 600 440", `${R(30, 20, 540, 320, cor)}${R(60, 40, 480, 40, acento)}${R(60, 100, 140, 110, vaz)}${R(230, 100, 140, 110, vaz)}${R(400, 100, 140, 110, vaz)}
          ${R(60, 270, 60, 30, acento)}${R(480, 270, 60, 30, acento)}<circle cx="150" cy="350" r="66" fill="${vaz}"/><circle cx="450" cy="350" r="66" fill="${vaz}"/><circle cx="150" cy="350" r="50" fill="${cor}"/><circle cx="450" cy="350" r="50" fill="${cor}"/>`);
      case "casa":
        return svg("0 0 600 560", `<polygon points="300,20 590,260 10,260" fill="${cor}"/>${R(70, 280, 460, 270, cor)}${R(250, 360, 100, 190, vaz)}${R(120, 330, 90, 90, acento)}${R(390, 330, 90, 90, acento)}`);
      case "predio": {
        const andares = Math.max(3, Math.min(14, +(d.andares || 8))); let j = "";
        const alt = 60 + andares * 70;
        for (let a = 0; a < andares; a++) for (let c = 0; c < 3; c++) j += R(80 + c * 90, 60 + a * 70, 56, 40, (a * 3 + c) % 5 === 1 ? acento : vaz);
        return svg(`0 0 400 ${alt + 90}`, `${R(40, 20, 320, alt + 70, cor)}${j}${R(160, alt, 80, 90, vaz)}`);
      }
      case "fabrica":
        return svg("0 0 640 480", `${R(420, 20, 60, 200, cor)}${R(510, 60, 50, 160, cor)}<polygon points="20,460 20,220 180,140 180,220 340,140 340,220 500,140 500,220 620,220 620,460" fill="${cor}"/>
          ${R(70, 280, 90, 70, acento)}${R(230, 280, 90, 70, acento)}${R(390, 280, 90, 70, acento)}${R(270, 380, 100, 80, vaz)}`);
      case "escola":
        return svg("0 0 640 520", `<polygon points="320,20 610,170 30,170" fill="${cor}"/>${R(50, 180, 540, 330, cor)}${R(250, 70, 140, 50, acento)}
          ${R(100, 230, 100, 100, vaz)}${R(440, 230, 100, 100, vaz)}${R(270, 360, 100, 150, vaz)}`);
      case "posto-saude":
        return svg("0 0 600 480", `${R(30, 80, 540, 390, cor)}${R(30, 40, 540, 40, acento)}${R(250, 130, 100, 230, oposta)}${R(185, 195, 230, 100, oposta)}${R(80, 380, 120, 90, vaz)}${R(400, 380, 120, 90, vaz)}`);
      case "cedula": {
        let s = "";
        for (let i = qtd - 1; i >= 0; i--) s += `<g transform="translate(${i * 22},${i * -22})">${R(20, 110, 560, 270, cor)}${R(50, 140, 500, 210, oposta)}<circle cx="300" cy="245" r="70" fill="${cor}"/>${R(80, 170, 60, 26, dentro)}${R(460, 294, 60, 26, dentro)}</g>`;
        return svg(`0 ${-22 * (qtd - 1)} ${600 + 22 * (qtd - 1)} ${400 + 22 * (qtd - 1)}`, s);
      }
      case "moedas": {
        const n = Math.min(qtd, 6), pos = [[170, 400], [400, 400], [285, 230], [515, 230], [55, 230], [400, 60]];
        let s = "";
        for (let i = 0; i < n; i++) { const [x, y] = pos[i]; s += `<circle cx="${x + 120}" cy="${y + 120}" r="120" fill="${cor}"/><circle cx="${x + 120}" cy="${y + 120}" r="84" fill="none" stroke="${i === n - 1 ? acento : oposta}" stroke-width="16"/>${R(x + 108, y + 70, 24, 100, i === n - 1 ? acento : oposta)}`; }
        return svg("0 0 760 660", s);
      }
      case "carrinho":
        return svg("0 0 640 520", `<polyline points="10,40 120,40 170,330 540,330" fill="none" stroke="${cor}" stroke-width="28" stroke-linejoin="miter"/>
          <polygon points="140,100 620,100 570,290 170,290" fill="${cor}"/>${R(250, 120, 22, 150, vaz)}${R(350, 120, 22, 150, vaz)}${R(450, 120, 22, 150, vaz)}
          <circle cx="220" cy="430" r="52" fill="${cor}"/><circle cx="500" cy="430" r="52" fill="${cor}"/>${d.vazio === "sim" ? "" : R(200, 40, 90, 60, acento) + R(320, 20, 70, 80, oposta) + R(420, 50, 110, 50, acento)}`);
      case "sacola":
        return svg("0 0 460 560", `${d.vazio === "sim" ? "" : R(110, 40, 60, 160, acento) + R(220, 70, 90, 130, oposta) + R(320, 90, 50, 110, acento)}
          <polyline points="140,190 140,120 320,120 320,190" fill="none" stroke="${cor}" stroke-width="22"/><polygon points="40,180 420,180 390,540 70,540" fill="${cor}"/>`);
      case "boleto": {
        let barras = "", x = 70;
        [8, 4, 12, 4, 6, 14, 4, 8, 4, 10, 6, 4, 12, 4, 8, 6, 14, 4, 6, 10, 4, 8, 12, 4, 6].forEach((w, i) => { if (i % 2 === 0) barras += R(x, 560, w, 120, cor); x += w + 6; });
        return svg("0 0 520 740", `${R(20, 20, 480, 700, oposta)}${R(70, 80, 260, 34, cor)}${R(70, 150, 380, 18, cor)}${R(70, 190, 300, 18, cor)}${R(70, 270, 380, 140, dentro)}${R(70, 450, 380, 18, cor)}${R(70, 490, 240, 18, cor)}${barras}`);
      }
      case "carteira-trabalho":
        return svg("0 0 440 600", `${R(20, 20, 400, 560, cor)}${R(20, 20, 40, 560, acento)}<circle cx="240" cy="210" r="80" fill="${oposta}"/><circle cx="240" cy="210" r="46" fill="${cor}"/>${R(120, 340, 240, 26, oposta)}${R(120, 390, 240, 26, oposta)}${R(150, 440, 180, 26, oposta)}`);
      case "celular":
        return svg("0 0 320 600", `${R(20, 20, 280, 560, cor)}${R(44, 70, 232, 440, oposta)}${R(70, 110, 150, 70, dentro)}${R(100, 210, 150, 70, cor)}${R(70, 310, 120, 70, dentro)}${R(130, 530, 60, 20, oposta)}`);
      case "megafone":
        return svg("0 0 600 420", `<polygon points="60,150 400,30 400,390 60,270" fill="${cor}"/>${R(400, 10, 40, 400, cor)}${R(20, 150, 60, 120, acento)}${R(150, 270, 50, 130, cor)}`);
      case "nuvem-chuva": {
        let gotas = "";
        for (let i = 0; i < 6; i++) gotas += `<rect x="${110 + i * 70}" y="${330 + (i % 2) * 50}" width="18" height="90" fill="${acento}" transform="rotate(12 ${119 + i * 70} ${375 + (i % 2) * 50})"/>`;
        return svg("0 0 600 560", `<circle cx="200" cy="200" r="110" fill="${cor}"/><circle cx="340" cy="160" r="140" fill="${cor}"/><circle cx="460" cy="230" r="90" fill="${cor}"/>${R(90, 220, 460, 100, cor)}${gotas}`);
      }
      case "seta": {
        const rot = { cima: 0, direita: 90, baixo: 180, esquerda: 270 }[d.direcao || "cima"] || 0;
        return svg("0 0 400 400", `<polygon points="200,20 380,210 270,210 270,380 130,380 130,210 20,210" fill="${d.cor ? cor : acento}" transform="rotate(${rot} 200 200)"/>`);
      }
      case "chave":
        return svg("0 0 600 300", `<circle cx="150" cy="150" r="120" fill="${cor}"/><circle cx="150" cy="150" r="50" fill="${vaz}"/>${R(250, 120, 330, 60, cor)}${R(480, 180, 40, 70, cor)}${R(540, 180, 40, 100, cor)}`);
      case "cadeado":
        return svg("0 0 440 560", `<polyline points="110,250 110,100 330,100 330,250" fill="none" stroke="${cor}" stroke-width="50" stroke-linejoin="miter"/>${R(40, 240, 360, 300, cor)}${R(200, 330, 40, 120, acento)}`);
      default:
        console.warn("objeto desconhecido:", nome);
        return "";
    }
  }

  function marcaItem(tipo, cores) {
    const p = tipo === "sim" ? `M14 40 L31 57 L62 20` : `M20 20 L56 56 M56 20 L20 56`;
    return `<svg viewBox="0 0 76 76" xmlns="http://www.w3.org/2000/svg"><rect width="76" height="76" fill="${cores.bloco}"/><path d="${p}" fill="none" stroke="${cores.blocoTinta}" stroke-width="12" stroke-linecap="butt" stroke-linejoin="miter"/></svg>`;
  }

  // ---------- montar ----------
  const S = [...document.querySelectorAll("section.s")];
  S.forEach((s, i) => {
    s.id = "s" + (i + 1);
    const c = coresDe(s.dataset.fundo || "carvao");
    s._cores = c;
    const v = { "--fundo": c.fundo, "--tinta": c.tinta, "--destaque": c.destaque, "--hl-fundo": c.hlFundo, "--hl-tinta": c.hlTinta,
      "--bloco": c.bloco, "--bloco-tinta": c.blocoTinta, "--bloco-destaque": c.blocoDestaque,
      "--botao": c.botao, "--botao-tinta": c.botaoTinta, "--botao-sombra": c.botaoSombra };
    for (const k in v) s.style.setProperty(k, v[k]);
    s.querySelectorAll(".cena[data-boneco]").forEach(el => {
      const cor = el.dataset.cor ? PAL[el.dataset.cor] : c.tinta;
      el.innerHTML = boneco(el, cor, c);
    });
    s.querySelectorAll(".cena[data-objeto]").forEach(el => { el.innerHTML = objeto(el.dataset.objeto, el.dataset, c); });
    s.querySelectorAll(".marca-item[data-tipo]").forEach(el => { el.innerHTML = marcaItem(el.dataset.tipo, c); });
    const ult = i === S.length - 1;
    const r = document.createElement("div");
    r.className = "rod";
    r.innerHTML = `<img src="${c.letreiro}" alt="RAFAEL"><span class="arroba">@urafazitos</span>` + (ult ? "<span></span>" : `<span class="arr">Arraste →</span>`);
    s.append(r);
  });

  const alvo = document.getElementById(location.hash.slice(1));
  if (alvo) { document.body.classList.add("lamina"); alvo.classList.add("on"); }
  else {
    document.body.classList.add("quadro");
    const grade = document.querySelector(".grade") || document.body.appendChild(Object.assign(document.createElement("div"), { className: "grade" }));
    S.forEach((s, i) => {
      const f = document.createElement("figure"), cel = document.createElement("div");
      cel.className = "cel"; f.append(cel); cel.append(s);
      const cap = document.createElement("figcaption");
      cap.textContent = `${i + 1}. ${s.dataset.nome || ""} · fundo ${s.dataset.fundo || "carvao"}`;
      f.append(cap); grade.append(f);
    });
  }

  // ---------- checagem ----------
  function corCss(str) { const m = str.match(/[\d.]+/g); return m ? m.slice(0, 4).map(Number) : [0, 0, 0, 0]; }
  function fundoEfetivo(el, s) {
    for (let e = el; e && e !== s.parentElement; e = e.parentElement) {
      const c = corCss(getComputedStyle(e).backgroundColor);
      if ((c.length < 4 || c[3] > 0.5) && !(c[0] === 0 && c[1] === 0 && c[2] === 0 && c[3] === 0)) return c.slice(0, 3);
      if (e === s) break;
    }
    return rgb(s._cores.fundo);
  }
  const hexDe = c => "#" + c.map(v => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase();
  const cruza = (a, b, tol = 2) => a.x < b.x + b.w - tol && b.x < a.x + a.w - tol && a.y < b.y + b.h - tol && b.y < a.y + a.h - tol;

  // ---------- variedade: o carrossel não pode ter lâminas iguais ----------
  const TIPOS = ["capa", "fala", "conta", "lista", "dado", "dois-lados", "passos", "grafico", "percurso", "pergunta", "meme", "cena", "fecho"];
  const MODELO = new Set(["num@80,120,260#160,880,280|720,200,400","balao@400,200,80#-40,520,560","tit@560,160,80#80,80,440","tit@80,560,100#120,120,320|600,80,360","num@80,560,340#560,120,480","-#440,840,640|80,640,320","tit@80,120,100#680,720,440","tit@80,120,100#760,760,320","tit@80,120,100#720,760,360","tit@80,280,160#400,760,280","-#720,760,360|720,80,320","tit@80,800,100#200,120,680","tit@80,640,100#40,80,400|440,80,400"]); // diagramações do template.html: copiar sem mudar é falha
  function chaveDe(s) {
    const r = (v, q) => Math.round(v / q) * q;
    const t = s.querySelector(".tit, .num, .balao");
    const parte = t ? `${t.className.split(" ")[0]}@${r(t.offsetLeft, 40)},${r(t.offsetTop, 40)},${r(parseFloat(getComputedStyle(t).fontSize), 20)}` : "-";
    const cenas = [...s.querySelectorAll(".cena")].map(c => `${r(c.offsetLeft, 40)},${r(c.offsetTop, 40)},${r(c.offsetWidth, 40)}`).sort().join("|");
    return `${parte}#${cenas}`;
  }
  function zonas(s) {
    const sr = s.getBoundingClientRect(), k = sr.width / 1080;
    const centro = els => { if (!els.length) return null; let x = 0, y = 0, a = 0; els.forEach(e => { const r = e.getBoundingClientRect(), ar = r.width * r.height; x += (r.left + r.width / 2 - sr.left) / k * ar; y += (r.top + r.height / 2 - sr.top) / k * ar; a += ar; }); return a ? [x / a, y / a] : null; };
    const tx = centro([...s.querySelectorAll(".tit, .num, .txt, .balao, .cartao, .lista, .dois, .passos, .barras, .percurso")]);
    const cn = centro([...s.querySelectorAll(".cena")].map(c => c.querySelector("svg > g") || c));
    const zt = !tx ? "sem-texto" : tx[1] < 480 ? "texto-topo" : tx[1] < 860 ? "texto-meio" : "texto-baixo";
    const zc = !cn ? "sem-cena" : cn[0] < 420 ? "cena-esq" : cn[0] > 660 ? "cena-dir" : cn[1] > 760 ? "cena-baixo" : "cena-centro";
    return `${zt}/${zc}`;
  }
  function variedade() {
    const p = [], tipos = S.map(s => s.dataset.tipo || ""), zs = S.map(zonas), ch = S.map(chaveDe);
    window.CHAVES = ch;
    tipos.forEach((t, i) => { if (!TIPOS.includes(t)) p.push(`lâmina ${i + 1}: data-tipo "${t}" inválido (use ${TIPOS.join(", ")})`); });
    if (tipos[0] !== "capa") p.push(`lâmina 1: a primeira lâmina tem de ser data-tipo="capa"`);
    for (let i = 1; i < S.length; i++) if (tipos[i] && tipos[i] === tipos[i - 1]) p.push(`lâminas ${i}–${i + 1}: mesmo tipo seguido (${tipos[i]}); varie`);
    for (let i = 2; i < S.length; i++) if (zs[i] === zs[i - 1] && zs[i] === zs[i - 2]) p.push(`lâminas ${i - 1}–${i + 1}: mesma composição três vezes (${zs[i]}); mude o lado da cena ou a altura do texto`);
    for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) if (ch[i] === ch[j] && ch[i].includes("#") && !ch[i].endsWith("#")) p.push(`lâminas ${i + 1} e ${j + 1}: mesma diagramação`);
    const semCena = S.filter(s => !s.querySelector(".cena")).length;
    if (semCena > 2) p.push(`carrossel: ${semCena} lâminas sem cena (máximo 2); é um carrossel ilustrado`);
    const copiadas = ch.filter(c => MODELO.has(c)).length;
    if (copiadas >= 2) p.push(`carrossel: ${copiadas} lâminas com a diagramação exata do template; reposicione e redimensione`);
    window.ZONAS = zs;
    return p;
  }

  function checar() {
    const out = [], todas = [];
    let canetas = 0;
    S.forEach((s, i) => {
      const sr = s.getBoundingClientRect(), k = sr.width / 1080;
      const rel = r => ({ x: (r.left - sr.left) / k, y: (r.top - sr.top) / k, w: r.width / k, h: r.height / k });
      const folhas = [], prob = [], contr = [];
      const walker = document.createTreeWalker(s, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        if (!n.textContent.trim()) continue;
        const el = n.parentElement;
        if (el.closest("svg")) continue;
        const rg = document.createRange(); rg.selectNodeContents(n);
        const fsTela = parseFloat(getComputedStyle(el).fontSize) * (s.getBoundingClientRect().width / 1080);
        // caixa de tinta: a caixa da linha inclui o espaço de ascendente; a letra ocupa ~28% a ~98% dela
        const desc = /[gjpqyçQ,;|]/.test(n.textContent) ? 0.02 : 0.2; // sem perna descendente, a caixa para na linha de base
        const rs = [...rg.getClientRects()].filter(r => r.width > 1).map(r => ({ left: r.left, right: r.right, width: r.width, top: r.top + 0.28 * fsTela, bottom: r.bottom - desc * fsTela, height: r.height - (0.28 + desc) * fsTela }));
        if (!rs.length) continue;
        const L = Math.min(...rs.map(r => r.left)), T = Math.min(...rs.map(r => r.top)), R = Math.max(...rs.map(r => r.right)), B = Math.max(...rs.map(r => r.bottom));
        folhas.push({ el, texto: n.textContent.trim(), caixa: rel({ left: L, top: T, width: R - L, height: B - T }), linhas: rs.map(rel) });
      }
      let palavras = 0;
      folhas.forEach(f => {
        const cs = getComputedStyle(f.el), fs = parseFloat(cs.fontSize);
        const fg = corCss(cs.color).slice(0, 3), bg = fundoEfetivo(f.el, s);
        const cr = contraste(fg, bg), min = fs >= 100 ? 3 : 4.5;
        const curto = f.texto.length > 28 ? f.texto.slice(0, 28) + "…" : f.texto;
        contr.push(`${cr.toFixed(2)}:1  ${hexDe(fg)} sobre ${hexDe(bg)}  "${curto}"`);
        if (cr < min) prob.push(`contraste ${cr.toFixed(2)}:1 < ${min}:1 em "${curto}"`);
        if (fs < 24) prob.push(`fonte ${fs}px < 24px em "${curto}"`);
        const c = f.caixa;
        if (c.x < 60 || c.y < 60 || c.x + c.w > 1020 || c.y + c.h > 1290) prob.push(`a menos de 60px da borda: "${curto}" (x ${c.x.toFixed(0)}–${(c.x + c.w).toFixed(0)}, y ${c.y.toFixed(0)}–${(c.y + c.h).toFixed(0)})`);
        if (!f.el.closest(".rod") && !f.el.closest("[data-nao-conta]")) palavras += f.texto.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
      });
      for (let a = 0; a < folhas.length; a++) for (let b = a + 1; b < folhas.length; b++) {
        const A = folhas[a], B = folhas[b];
        if (A.linhas.some(x => B.linhas.some(y => cruza(x, y)))) prob.push(`texto sobre texto: "${A.texto.slice(0, 20)}" × "${B.texto.slice(0, 20)}"`);
      }
      s.querySelectorAll(".cena").forEach(cn => {
        if (cn.hasAttribute("data-livre")) return;
        const g = cn.querySelector("svg > g") || cn.querySelector("img") || cn;
        const cr = rel(g.getBoundingClientRect());
        folhas.forEach(f => { if (f.linhas.some(x => cruza(x, cr, 4))) prob.push(`texto sobre a cena (${cn.dataset.boneco || cn.dataset.objeto || "recorte"}): "${f.texto.slice(0, 24)}"`); });
      });
      if (palavras > 25) prob.push(`${palavras} palavras (máximo ~25)`);
      if (s.querySelectorAll(".hl").length > 1) prob.push(`mais de um destaque .hl na lâmina`);
      canetas += s.querySelectorAll(".caneta").length;
      out.push({ lamina: i + 1, nome: s.dataset.nome || "", fundo: s.dataset.fundo || "carvao", palavras, problemas: prob, contrastes: contr });
      todas.push(...prob.map(p => `lâmina ${i + 1}: ${p}`));
    });
    if (canetas > 1) todas.push(`carrossel: ${canetas} notas em caneta (máximo 1)`);
    todas.push(...variedade());
    window.CHECAGEM = { ok: todas.length === 0, problemas: todas, laminas: out };
    let txt = todas.length ? `CHECAGEM: ${todas.length} PROBLEMA(S)\n` + todas.map(p => "✗ " + p).join("\n") : "CHECAGEM: OK — contraste, margem, sobreposição, palavras e fonte";
    txt += "\n\n" + out.map((l, i) => `lâmina ${l.lamina} (${S[i].dataset.tipo || "?"}, ${window.ZONAS[i]}, fundo ${l.fundo}, ${l.palavras} palavras)\n  ` + l.contrastes.join("\n  ")).join("\n\n");
    txt += "\n\nCHAVES " + JSON.stringify(window.CHAVES);
    let pre = document.getElementById("checagem");
    if (!pre) { pre = document.createElement("pre"); pre.id = "checagem"; pre.className = "quadro-ui"; document.body.append(pre); }
    pre.textContent = txt;
  }
  // setTimeout em vez de requestAnimationFrame: o Chrome sem tela (render.sh) pode não disparar quadros.
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(checar, 50));
})();
