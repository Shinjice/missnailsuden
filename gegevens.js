// Gegevens van de salon. Dit is het enige bestand dat je hoeft aan te passen.
// Laat iets op null staan als je het nog niet weet: de site toont dan "volgt".

window.SALON = {
  naam: "Miss Nails & Spa",
  plaats: "Uden",

  adres: null,      // bijv. "Straatnaam 1, 5401 AA Uden"
  telefoon: null,   // bijv. "0413 12 34 56"
  whatsapp: null,   // internationaal, alleen cijfers, bijv. "31612345678"
  instagram: null,  // alleen de gebruikersnaam, zonder @

  // bijv. { dagen: "Maandag t/m vrijdag", tijd: "10.00 - 18.00" }
  openingstijden: [],

  // Overgenomen uit de prijslijst van Miss Nails & Spa Eindhoven.
  // "extra" is het regeltje eronder; laat het weg als er niets bij hoeft.
  behandelingen: [
    {
      groep: "Gellak en BIAB",
      id: "gellak",
      beelden: [
        { foto: "gellak", titel: "Gellak", alt: "Korte nagels met olijfgroene gellak en een gouden lijn", tekst: "Glanzende kleur die tot drie weken mooi blijft. Inclusief nagelverzorging en vijlen in model." },
        { foto: "biab", titel: "BIAB", alt: "BIAB-nagels in lila, blauw, mint, geel en perzik", tekst: "Builder in a bottle versterkt je eigen nagels, zodat ze langer en sterker kunnen groeien." },
      ],
      items: [
        { naam: "BIAB", prijs: "€ 35" },
        { naam: "Gellak met verharder", prijs: "€ 27" },
        { naam: "Gellak French", prijs: "€ 27" },
        { naam: "Gellak handen of voeten", prijs: "€ 22" },
        { naam: "Gellak afhalen", extra: "Met nieuwe zetten + € 3", prijs: "€ 10" },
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
        { naam: "Nieuwe set naturel", extra: "Met gellak kleur € 50", prijs: "€ 40" },
        { naam: "Nieuwe set roze poeder", prijs: "€ 45" },
        { naam: "Nieuwe set babyboom", prijs: "€ 53" },
        { naam: "Nieuwe set pink & white of glitter", prijs: "€ 58" },
        { naam: "Opvullen naturel", extra: "Met gellak kleur € 43", prijs: "€ 33" },
        { naam: "Opvullen roze poeder", prijs: "€ 38" },
        { naam: "Opvullen babyboom", prijs: "€ 48" },
        { naam: "Opvullen pink & white of glitter", prijs: "€ 50" },
        { naam: "Acryl of gel afhalen", extra: "Met nieuwe zetten + € 5", prijs: "€ 15" },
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
        { naam: "Manicure", prijs: "€ 15" },
        { naam: "Luxe manicure", prijs: "€ 20" },
        { naam: "Manicure met gellak", prijs: "€ 32" },
      ],
    },
    {
      groep: "Pedicure",
      id: "pedicure",
      beelden: [
        { foto: "spa-pedicure", titel: "Spa pedicure", alt: "Verzorgde voeten met lichtgroene French tips", tekst: "Voetbad, scrub, eeltbehandeling en gellak. Ontspannen en klaar voor sandalenweer." },
      ],
      items: [
        { naam: "Pedicure", prijs: "€ 33" },
        { naam: "Luxe pedicure", prijs: "€ 40" },
        { naam: "Kruidenpedicure", prijs: "€ 40" },
        { naam: "Pedicure met gellak", prijs: "€ 45" },
        { naam: "Pedicure met gellak French", prijs: "€ 50" },
      ],
    },
    {
      groep: "Wax en wimpers",
      id: "wax",
      zonderKleur: true, // geen kleur en afwerking vragen bij de afspraak
      items: [
        { naam: "Wenkbrauwen", prijs: "€ 10" },
        { naam: "Bovenlip", prijs: "€ 5" },
        { naam: "Wimpers verven", prijs: "€ 10" },
      ],
    },
  ],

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
