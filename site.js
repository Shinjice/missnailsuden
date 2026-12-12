(() => {
  const S = window.SALON;
  const $ = (id) => document.getElementById(id);
  const el = (tag, tekst, props = {}) => Object.assign(document.createElement(tag), { textContent: tekst ?? "" }, props);
  const { teken, rgb } = window.Beeld;
  const minderBeweging = matchMedia("(prefers-reduced-motion: reduce)");
  const BOS = "#0f3e17", ONBEKEND = "#e6c9bf";
  const STIJL = { Glans: 0, French: 1, Chroom: 2 };

  /* Kleurenwaaier: de gekozen nagel komt omhoog, de buren bewegen een beetje mee */
  const lakken = S.kleuren.map((k) => rgb(k.hex));
  const midden = (lakken.length - 1) / 2;
  let gekozen = Math.floor(midden), afwerking = "Glans", frame = 0, vorige = 0;
  const begin = performance.now();
  const toppen = lakken.map(() => -1.3), snelheid = lakken.map(() => 0);
  const doel = (i) => 0.5 - 0.46 * (1 - Math.exp(-Math.abs(i - gekozen) * 0.75));

  function tekenWaaier() {
    const c = $("hero-beeld");
    const kolom = (2 * c.clientWidth) / c.clientHeight / lakken.length;
    const s = kolom * 0.82, lengte = Math.min(2.3, Math.max(1.05, 0.95 / s));
    const zak = Math.max(0, 1.54 - 2 * s * lengte); // de nagels lopen altijd onder uit beeld
    teken(c, {
      licht: "#dcebd8", diep: "#6d9277", zaad: 2.4, lengte, stijl: STIJL[afwerking], lak: lakken,
      nagels: lakken.map((_, i) => [(i - midden) * kolom, toppen[i] - zak - s * lengte, 0, s]),
    });
    // De naam zweeft boven de gekozen nagel, maar blijft binnen beeld
    const n = $("kleurnaam"), b = c.clientWidth, marge = Math.min(28, b * 0.05);
    const x = ((gekozen + 0.5) / lakken.length) * b - n.offsetWidth / 2;
    const y = ((1 - doel(gekozen) + zak) / 2) * c.clientHeight - n.offsetHeight - 14;
    n.style.transform = `translate(${Math.max(marge, Math.min(b - n.offsetWidth - marge, x))}px, ${y}px)`;
  }

  function beweeg(nu) {
    // vaste kleine stapjes, zodat de beweging op een trage telefoon even lang duurt
    const tijd = Math.min(0.5, Math.max(0, nu - vorige) / 1000), stappen = Math.max(1, Math.ceil(tijd / 0.012)), dt = tijd / stappen;
    vorige = nu;
    let rust = true;
    toppen.forEach((_, i) => {
      if (nu - begin < i * 55) { rust = false; return; } // alleen bij het openen: één voor één
      for (let k = 0; k < stappen; k++) {
        snelheid[i] += ((doel(i) - toppen[i]) * 130 - snelheid[i] * 17) * dt;
        toppen[i] += snelheid[i] * dt;
      }
      if (Math.abs(doel(i) - toppen[i]) > 0.001 || Math.abs(snelheid[i]) > 0.005) rust = false;
    });
    tekenWaaier();
    frame = rust ? 0 : requestAnimationFrame(beweeg);
  }
  function start() {
    if (minderBeweging.matches) { toppen.forEach((_, i) => (toppen[i] = doel(i))); tekenWaaier(); return; }
    if (!frame) { vorige = performance.now(); frame = requestAnimationFrame(beweeg); }
  }

  /* De nagel naast het formulier toont dezelfde keuze */
  function tekenFormulier() {
    const c = $("form-beeld");
    if (!c.clientWidth) return;
    const v = c.clientWidth / c.clientHeight, s = Math.min(0.92, v * 0.8);
    const kleur = S.kleuren.find((k) => k.naam === $("f-kleur").value);
    teken(c, {
      licht: BOS, diep: "#04190a", lengte: 1.15, stijl: STIJL[afwerking], lak: [rgb(kleur ? kleur.hex : ONBEKEND)],
      nagels: [[0, 0.72 - s * 1.15, -9, s]],
    });
  }

  function kiesKleur(naam) {
    $("f-kleur").value = naam;
    const i = S.kleuren.findIndex((k) => k.naam === naam);
    if (i >= 0) {
      gekozen = i;
      $("kleuren").querySelectorAll("input")[i].checked = true;
      $("kleurnaam").textContent = naam;
      start();
    }
    tekenFormulier();
  }
  function kiesAfwerking(naam) {
    afwerking = naam;
    $("f-afwerking").value = naam;
    $("afwerking").querySelector(`[value="${naam}"]`).checked = true;
    tekenWaaier();
    tekenFormulier();
  }

  S.kleuren.forEach((k) => {
    const label = el("label", "", { title: k.naam });
    const input = el("input", "", { type: "radio", name: "herokleur", value: k.naam });
    input.addEventListener("change", () => kiesKleur(k.naam));
    label.append(input, el("span", k.naam, { className: "sr" }), el("i"));
    $("kleuren").append(label);
    $("f-kleur").append(el("option", k.naam));
  });
  $("f-kleur").append(el("option", "Weet ik nog niet"));
  $("f-kleur").addEventListener("change", (e) => kiesKleur(e.target.value));
  $("f-afwerking").addEventListener("change", (e) => kiesAfwerking(e.target.value));
  $("afwerking").addEventListener("change", (e) => kiesAfwerking(e.target.value));

  /* Fouten staan bij het veld zelf */
  function fout(veld, mis) {
    const id = veld.id + "-fout";
    veld.setAttribute("aria-invalid", mis);
    if (!mis) { $(id)?.remove(); veld.removeAttribute("aria-describedby"); return; }
    if ($(id)) return;
    veld.after(el("p", veld.dataset.fout, { className: "fout", id }));
    veld.setAttribute("aria-describedby", id);
  }

  /* Behandelingen: een regel aanklikken kiest hem in het formulier */
  const behandelingVan = {};
  const naBehandeling = () => {
    const b = behandelingVan[$("f-behandeling").value];
    document.querySelectorAll(".kleurveld").forEach((v) => (v.hidden = !!b?.zonderKleur));
  };
  S.behandelingen.forEach((g) => {
    const groep = el("div", "", { className: `groep groep-${g.id}`, id: "prijs-" + g.id });
    const prijzen = el("div", "", { className: "prijzen" });
    const ul = el("ul");
    const opties = el("optgroup", "", { label: g.groep });
    g.items.forEach((b) => {
      behandelingVan[b.naam] = b;
      const a = el("a", "", { className: "rij", href: "#afspraak" });
      a.append(el("b", b.naam), el("em", b.prijs || "Prijs volgt"));
      if (b.extra) a.append(el("span", b.extra));
      a.addEventListener("click", () => {
        $("f-behandeling").value = b.naam;
        fout($("f-behandeling"), false);
        naBehandeling();
      });
      const li = el("li");
      li.append(a);
      ul.append(li);
      opties.append(el("option", b.naam));
    });
    prijzen.append(el("h3", g.groep), ul);
    if (g.beelden) {
      const beelden = el("div", "", { className: "beelden" });
      g.beelden.forEach((f) => {
        const fig = el("figure"), bij = el("figcaption");
        bij.append(el("b", f.titel), f.tekst);
        const img = el("img", "", { loading: "lazy", alt: f.alt });
        img.src = `fotos/${f.foto}.webp`;
        fig.append(img, bij);
        beelden.append(fig);
      });
      groep.append(beelden);
    }
    groep.append(prijzen);
    $("lijst").append(groep);
    $("f-behandeling").append(opties);
  });
  $("f-behandeling").addEventListener("change", naBehandeling);

  /* Reviews: alleen echte. Op deze computer tonen we bij een lege lijst voorbeelden van de vorm */
  const voorbeeld = !S.reviews.length && ["localhost", "127.0.0.1"].includes(location.hostname);
  const reviews = voorbeeld ? [
    { tekst: "Hier komt een echte review van een klant, in haar eigen woorden.", naam: "Voornaam", behandeling: "BIAB" },
    { tekst: "Een korte zin werkt ook goed.", naam: "Voornaam", behandeling: "Gellak" },
    { tekst: "En hier een review die iets langer is, bijvoorbeeld over de sfeer in de studio, de kleur die ze koos en hoe lang haar nagels mooi bleven.", naam: "Voornaam", behandeling: "Pedicure" },
  ] : S.reviews;
  $("klanten").hidden = !reviews.length;
  reviews.forEach((r) => {
    const fig = el("figure"), bij = el("figcaption");
    bij.append(el("b", r.naam), el("span", r.behandeling));
    if (voorbeeld) fig.append(el("span", "Voorbeeld, niet online", { className: "label" }));
    fig.append(el("blockquote", `“${r.tekst}”`), bij);
    $("reviews").append(fig);
  });

  /* Voor en na */
  const schuif = $("schuif"), regelaar = schuif.querySelector("input");
  const zet = (stand = regelaar.value) => {
    regelaar.value = stand;
    schuif.style.setProperty("--stand", stand + "%");
    regelaar.setAttribute("aria-valuetext", stand + "% van de voor-foto zichtbaar");
  };
  regelaar.addEventListener("input", () => zet());
  document.querySelectorAll("[data-stand]").forEach((k) => k.addEventListener("click", () => zet(k.dataset.stand)));
  zet();
  const keuzes = [...$("voorna-keuzes").children];
  keuzes.forEach((knop) => knop.addEventListener("click", () => {
    keuzes.forEach((k) => k.setAttribute("aria-pressed", k === knop));
    ["voor", "na"].forEach((m) => {
      const img = $("foto-" + m);
      img.src = `fotos/${knop.dataset.foto}-${m}.webp`;
      img.alt = `${m === "na" ? "Na" : "Voor"} de behandeling: ${knop.textContent}`;
    });
    zet(50);
  }));

  /* Afspraak */
  const nu = new Date();
  $("f-dag").min = new Date(nu - nu.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  const verplicht = [...document.querySelectorAll("[data-fout]")];
  const klopt = (v) => v.checkValidity() && v.value.trim() !== "";
  verplicht.forEach((v) => v.addEventListener("change", () => klopt(v) && fout(v, false)));

  $("formulier").addEventListener("submit", (e) => {
    e.preventDefault();
    $("melding").textContent = "";
    verplicht.forEach((v) => fout(v, !klopt(v)));
    const eerste = verplicht.find((v) => !klopt(v));
    if (eerste) { eerste.focus(); return; }
    if (!S.whatsapp) {
      $("melding").textContent = "Online aanvragen staat nog niet aan: het WhatsApp-nummer van de salon ontbreekt nog.";
      return;
    }
    const f = Object.fromEntries(new FormData(e.target));
    const dag = new Date(f.dag + "T12:00").toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" });
    const regels = [`Behandeling: ${f.behandeling}`];
    if (!behandelingVan[f.behandeling].zonderKleur) regels.push(`Kleur: ${f.kleur}`, `Afwerking: ${f.afwerking}`);
    regels.push(`Dag: ${dag}`, `Dagdeel: ${f.dagdeel}`);
    if (f.opmerking.trim()) regels.push(`Opmerking: ${f.opmerking.trim()}`);
    const tekst = `Hoi, ik wil graag een afspraak maken.\n\n${regels.join("\n")}\n\nGroetjes, ${f.naam.trim()}`;
    window.open(`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(tekst)}`, "_blank", "noopener");
    $("melding").textContent = "Je bericht staat klaar in WhatsApp. Verstuur het daar om je aanvraag af te ronden.";
  });

  const tel = S.telefoon && "tel:" + S.telefoon.replace(/[^\d+]/g, "");
  if (tel) {
    $("bel").href = tel;
    $("bel").textContent = "Bel " + S.telefoon;
  } else {
    $("bel").addEventListener("click", (e) => {
      e.preventDefault();
      $("melding").textContent = "Bellen kan nog niet: het telefoonnummer van de salon ontbreekt nog.";
    });
  }

  /* Bezoek */
  const regel = (titel, waarden) => {
    const div = el("div");
    div.append(el("dt", titel));
    waarden.forEach((w) => {
      const dd = el("dd");
      dd.append(w);
      div.append(dd);
    });
    $("bezoek-lijst").append(div);
  };
  const kaart = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`Miss Nails, ${S.adres}`);
  regel("Adres", [S.adres ? el("a", S.adres, { href: kaart, target: "_blank", rel: "noopener" }) : "Adres volgt"]);
  regel("Openingstijden", S.openingstijden.length ? S.openingstijden.map((o) => {
    const r = el("span", o.dagen + ": ");
    r.append(el("span", o.tijd, { className: "tijd" })); // de tijd blijft op één regel
    return r;
  }) : ["Tijden volgen"]);
  regel("Telefoon", [S.telefoon ? el("a", S.telefoon, { href: tel }) : "Nummer volgt"]);
  if (S.instagram) regel("Instagram", [el("a", "@" + S.instagram, { href: "https://www.instagram.com/" + S.instagram })]);

  /* Start */
  const maat = new ResizeObserver(() => { tekenWaaier(); tekenFormulier(); });
  maat.observe($("hero-beeld"));
  maat.observe($("form-beeld"));
  document.fonts?.ready.then(tekenWaaier); // de breedte van de kleurnaam verandert met het lettertype
  kiesKleur(S.kleuren[gekozen].naam);
})();
