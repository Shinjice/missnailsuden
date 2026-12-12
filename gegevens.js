// Gegevens van de salon. Dit is het enige bestand dat je hoeft aan te passen.
// Laat iets op null staan als je het nog niet weet: de site toont dan "volgt".

window.SALON = {
  naam: "Miss Nails & Spa",
  plaats: "Uden",

  adres: "Galerij 8a, 5401 GD Uden",
  telefoon: "06 118 382 06",
  whatsapp: "31611838206", // internationaal, alleen cijfers
  instagram: null,  // alleen de gebruikersnaam, zonder @

  openingstijden: [
    { dagen: "Maandag t/m vrijdag", tijd: "9.30 - 17.30" },
    { dagen: "Zaterdag", tijd: "9.30 - 17.00" },
    { dagen: "Zondag", tijd: "gesloten" },
  ],

  // Overgenomen uit de prijslijst van Miss Nails Uden.
  // "extra" is het regeltje eronder; laat het weg als er niets bij hoeft.
  // "zonderKleur: true" slaat kleur en afwerking over bij de afspraak.
  behandelingen: [
    {
      groep: "Gellak en BIAB",
      id: "gellak",
      beelden: [
        { foto: "gellak", titel: "Gellak", alt: "Korte nagels met olijfgroene gellak en een gouden lijn", tekst: "Glanzende kleur die tot drie weken mooi blijft. Inclusief nagelverzorging en vijlen in model." },
        { foto: "biab", titel: "BIAB", alt: "BIAB-nagels in lila, blauw, mint, geel en perzik", tekst: "Builder in a bottle versterkt je eigen nagels, zodat ze langer en sterker kunnen groeien." },
      ],
      items: [
        { naam: "BIAB", prijs: "€ 40" },
        { naam: "Gellak met verharder", prijs: "€ 28" },
        { naam: "Gellak French", prijs: "€ 30" },
        { naam: "Gellak handen of voeten", prijs: "€ 23" },
        { naam: "Gellak afhalen", extra: "Met nieuwe zetten + € 5", prijs: "€ 10" },
        { naam: "BIAB afhalen", extra: "Met nieuwe zetten + € 5", prijs: "€ 15" },
      ],
    },
    {
      groep: "Acryl en gel",
      id: "acryl",
      beelden: [
        { foto: "acryl-gel-extensions", titel: "Acryl en gel extensions", alt: "Amandelvormige nagels met mintgroene chrome tips", tekst: "Lengte en vorm naar wens, van subtiel amandel tot opvallend coffin." },
        { foto: "nail-art", titel: "Nail art", alt: "Nagels met groene en witte stippen", tekst: "Handgeschilderde designs, chrome, glitter en 3D-details. Neem gerust je inspiratiefoto mee." },
      ],
      items: [
        { naam: "Nieuwe set naturel", extra: "Met gellak kleur € 55", prijs: "€ 45" },
        { naam: "Nieuwe set roze poeder", prijs: "€ 50" },
        { naam: "Nieuwe set babyboom", prijs: "€ 55" },
        { naam: "Nieuwe set pink & white of glitter", prijs: "€ 60" },
        { naam: "Opvullen naturel", extra: "Met gellak kleur € 45", prijs: "€ 35" },
        { naam: "Opvullen roze poeder", prijs: "€ 40" },
        { naam: "Opvullen babyboom", prijs: "€ 50" },
        { naam: "Opvullen pink & white of glitter", prijs: "€ 50" },
        { naam: "Acryl of gel afhalen", extra: "Met nieuwe zetten + € 8", prijs: "€ 15" },
        { naam: "Acryl of gel repareren", prijs: "vanaf € 5" },
        { naam: "Nail art", extra: "Extra lang + vanaf € 5", prijs: "vanaf € 2" },
      ],
    },
    {
      groep: "Manicure",
      id: "manicure",
      beelden: [
        { foto: "manicure", titel: "Manicure", alt: "Nagelriemen worden verzorgd tijdens een manicure", tekst: "Nagelriemen verzorgen, vijlen, polijsten en een ontspannende handmassage met verzorgende olie." },
      ],
      items: [
        { naam: "Manicure", prijs: "€ 18" },
        { naam: "Luxe manicure", prijs: "€ 35" },
        { naam: "Manicure met gellak", prijs: "€ 35" },
        { naam: "Handverzorging", extra: "Nieuw bij onze salon", prijs: "€ 30", zonderKleur: true },
      ],
    },
    {
      groep: "Pedicure",
      id: "pedicure",
      beelden: [
        { foto: "spa-pedicure", titel: "Spa pedicure", alt: "Verzorgde voeten met lichtgroene French tips", tekst: "Voetbad, scrub, eeltbehandeling en gellak. Ontspannen en klaar voor sandalenweer." },
      ],
      items: [
        { naam: "Pedicure", prijs: "€ 35" },
        { naam: "Luxe pedicure", prijs: "€ 40" },
        { naam: "Kruidenpedicure", prijs: "€ 40" },
        { naam: "Pedicure met gellak", prijs: "€ 45" },
        { naam: "Pedicure met gellak French", prijs: "€ 50" },
      ],
    },
  ],

  // Echte reviews van klanten, met hun toestemming. Neem de tekst letterlijk over.
  // Zolang de lijst leeg is, staat het blok "Wat vinden klanten van ons?" niet online.
  // bijv. { tekst: "Wat de klant schreef.", naam: "Voornaam", behandeling: "BIAB" }
  reviews: [],

  // Zeven kleuren: ze vormen samen de waaier bovenaan. Meer dan zeven past niet.
  // De middelste is gekozen als de site opent.
  kleuren: [
    { naam: "Porselein", hex: "#ecdcd2" },
    { naam: "Karamel", hex: "#a8714f" },
    { naam: "Kersenrood", hex: "#a3122a" },
    { naam: "Rozenblad", hex: "#c98b8b" },
    { naam: "Bordeaux", hex: "#4d0f1f" },
    { naam: "Lavendel", hex: "#a297bd" },
    { naam: "Inkt", hex: "#1b1a22" },
  ],
};
