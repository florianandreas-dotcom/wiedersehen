// =====================================================================
// HIER befüllst du den Kalender. Das ist die einzige Datei, die du ändern musst.
// Bilder/Audio/Video kommen in den Ordner assets/ und werden hier verlinkt.
// =====================================================================
const CONFIG = {
  start: "2026-12-25",                  // Tag vom Türli 1
  anzahl: 29,                           // 25.12. bis 22.1. = 29 Türli
  zeitzone: "Australia/Perth",          // Türli öffne um 00:00 Perth-Zeit (17:00 Schwiizer Ziit am Vortag)
  titel: "Bis mir eus wiedergsehnd",
  untertitel: "Jede Tag e neui Überraschig",
  gruss: "Liebi Almira,\nDe Adventskalender isch fertig, aber s Warte no nöd ganz. Drum gits ab hüt jede Tag es neus Türli, bis mir eus wieder gsehnd. Willd nöd weisch ob no d Hütte rocksch gahts bis am 22. 😅",
  signatur: "Din Flo",
  heldFoto: "assets/photos/hero.jpg",   // optional; fehlt die Datei, wird nüt azeigt
  gesperrt: "Nöd scho wieder so ungeduldig.",  // Hinweis bei einem gesperrten Tag
  countdown: {
    mehr: "Täg bis mir eus wiedergsehnd",
    eins: "Tag bis mir eus wiedergsehnd",
    da: "Hüt isch es so wiit ❤️"
  }
};

// Verfügbari Bausteine (gliich wie im Adventskalender, beliebig kombinierbar):
//  {typ:"text",      text:"..."}
//  {typ:"brief",     text:"...", signatur:"optional" oder false}
//  {typ:"foto",      src:"assets/photos/x.jpg", text:"Bildunterschrift", drehung:-2, verdeckt:true (erst nach Antippe sichtbar)}
//  {typ:"galerie",   fotos:[{src:"...", text:"..."}, ...]}
//  {typ:"video",     src:"assets/videos/x.mp4", poster:"optional.jpg"}
//  {typ:"audio",     src:"assets/audio/x.m4a", text:"Beschriftig"}
//  {typ:"memo",      src:"assets/audio/x.m4a", text:"...", knopf:"Memo abspiele", abschluss:"..."}
//  {typ:"anruf",     src:"assets/audio/x.m4a", name:"Flo", sub:"mobile", knopf:"Annehmen", ablehnen:"Ablehnen", text:"...", abschluss:"..."}
//  {typ:"schallplatte", src:"assets/audio/x.m4a", etikett:"Titel · Untertitel", knopf:"Abspile", pause:"Pause", schluss:"..."}
//  {typ:"gutschein", titel:"...", text:"...", hinweis:"optional", abschluss:"optional"}
//  {typ:"raetsel",   frage:"...", antworten:["lösig1","lösig2"], tipp:"...", loesung:"Text bi richtiger Antwort"}
//  {typ:"aufgabe",   text:"...", schritte:["...","..."], fertig:"Text, wenn alles erledigt"}
//  {typ:"aufdecken", knopf:"Klick mich", text:"Versteckti Überraschig"}
//  {typ:"liebesliste", punkte:[{titel:"...", text:"..."}, ...]}
//  {typ:"quiz",      intro:"...", fragen:[{frage:"...", antworten:["A","B","C"], richtig:0, feedback:"..."}], fertig:"..."}
//  {typ:"zeitstrahl", intro:"...", momente:[{src:"assets/photos/x.jpg", datum:"15. März", titel:"Ort", text:"..."}]}
//  {typ:"memory",    intro:"...", zaehler:"Züg", schluss:"...", paare:[{src:"assets/photos/x.jpg", name:"...", ort:"...", datum:"..."}]}
//  {typ:"daneglas",  intro:"...", knopf:"Zettel ziehe", zaehler:"zoge", ende:"...", zettel:["Satz 1","Satz 2"]}
//  {typ:"duoder",    intro:"...", namen:["Flo","Almira"], fragen:[{frage:"...", antwort:"Flo"}], ...}
//  {typ:"code",      titel:"...", hinweis:"...", frage:"...", richtig:"...", antworten:["...","..."], falsch:"...", ok:"..."}  (sperrt de Rest vom Türli bis zur richtige Antwort)
//  (Türli-Option reset:true = Türli startet bi jedem Öffne vo vorne)
//  (Türli-Option look:"geheim" / "uwelt" / "comic" = andere Look)
//
// Testmodus: hinter d Adresse ?test=2027-01-05 schriibe, dänn tuet d Siite so, als wärs dä Tag.
//
// Türli 1 = 25.12., Türli 8 = 1.1., Türli 29 = 22.1. (de Tag vom Wiederseh)

const TUERCHEN = {
  // ---- BIISPIEL: ersetze oder lösche ----
  1: { titel: "Han soo Freud!!", inhalt: [
      { typ: "brief", text: "Lueg wie geil de Pulli isch Schatz!! Wow han ich freud, wükii soo soo toll ❤️ Danke!\n\nHoffe hesch e gueti Schicht ghaa gester, namal frohii frohii Wiehnachte. I love youu du tolli und wünsch der en wunderschöne Tag ❤️" },
      { typ: "foto", src: "assets/photos/tuerli1_pulli_a.jpg", text: "", drehung: -2 },
      { typ: "foto", src: "assets/photos/tuerli1_pulli_b.jpg", text: "", drehung: 2 } ] },

  2: { titel: "Mini Wiehnachtsfiir", inhalt: [
      { typ: "brief", text: "My  Love\n\nGern teil ich mit dir par Ihdrück vo eusere Wiehnachte gester. Wow het d Amelia freud ah dem Stofftier vo mir ghaa shiiit haha. Het mer d Silja en ultra guete Tip für es Gschänk geh 😄\nNatürlich isch au gsunge worde, isch tradition bi eus.\nReady für de letzti Wiehnachtstag hüt?\nI love youu" },
      { typ: "slideshow", folien: [
        { src: "assets/photos/tuerli2_1.jpg" },
        { src: "assets/photos/tuerli2_1b.jpg" },
        { src: "assets/photos/tuerli2_2.jpg" },
        { src: "assets/photos/tuerli2_3.jpg" },
        { src: "assets/photos/tuerli2_4.jpg" },
        { video: "assets/videos/tuerli2_b.mp4", poster: "assets/videos/tuerli2_b_poster.jpg" },
        { video: "assets/videos/tuerli2_a.mp4", poster: "assets/videos/tuerli2_a_poster.jpg" } ] } ] },

  3: { titel: "Zmorge im Bett", inhalt: [
      { typ: "gutschein", titel: "Guetschii", text: "Am erste Morge, wo mir wieder zäme verwached (usgschlafe und beidi freii hend (vlt. chli verkateret)), bring ich dir en Zmorge vom MALOU'S is Bett. Ich gahns go hole! Inkl. \"Australie-Bialetti-Kaffi\".", hinweis: "", abschluss: "Gnüss din Tag hüt 😘" } ] },

  4: { titel: "Wo isch das gsi?", inhalt: [
      { typ: "zoomraetsel", src: "assets/photos/tuerli4.jpg", fokus: [63, 65],
        richtig: "Muang Ngoy", falsch: ["Kuala Tahan", "Battambang", "Sukhothai"],
        falschText: "Nöd ganz. Lueg nomal gnau.", loesung: "Richtig, Muang Ngoy! 🐓" } ] },

  5: { titel: "E langi Massage", inhalt: [
      { typ: "gutschein", titel: "Guetschii", text: "Ohni Ziitlimit. Nackt.", hinweis: "Ihlösbar, sobald mir eus wieder gsehnd." } ] },

  // ...
  6: { titel: "De Flo in chlii", inhalt: [
      { typ: "brief", text: "Hüt bechunsch es alts Kinderfoti vo mir und mine Gschwüsterti (2004). Sind daa im Oberengadin gsii. Mini Eltere hend gwüsst wie sie eus d Berge liebe lönd.\n\nGnüss din hüttige Tag, I love you ❤️" },
      { typ: "foto", src: "assets/photos/tuerli1.jpg", text: "Oberengadin, 2004" } ] },

  7: { titel: "Hüt vor 1 Jahr", inhalt: [
      { typ: "brief", text: "Hüt vor 1 Jahr hend mir eus kenne glernt. Ich stosse hüt ufs Kurhuus ahh und sege am Marco danke 😅.\nDanke das mir 1 Jahr später so e glücklichi Beziehig därfed füehre ❤️\n\nIch wünsch der ganz vill Chraft für die hüttigi Schicht, mir rocked de Abig zeme.\nWenn bi dir Mitternacht isch bin ich im Service Meeting zum mis Team über de Abig z instruiere. Viellicht findemer aber churz Ziit für en Face Time ahruef?\n\nI love youu" } ] },

  8: { titel: "Überraschig", inhalt: [
      { typ: "sonnenblumen" } ] },

  9: { titel: "Es Prost für dich", inhalt: [
      { typ: "brief", text: "Da denkt no öper anderst ah dich!\nGnüss din Tag, I love you ❤️" },
      { typ: "video", src: "assets/videos/tuerli9.mp4", poster: "assets/videos/tuerli9_poster.jpg" } ] },

  10: { titel: "Sunset-Challenge", inhalt: [
      { typ: "brief", text: "Da mir beidi Sunneuntergäng soo fest liebed isch dini Challenge für hüt mir es Foti vome Australische Sunneuntergang z schicke. Wennd hüt wieder 37h am Stuck am schaffe bisch nöd so schlimm, schicksch mer es Foti wennd dezue chunsch.\nI love you" } ] },

  11: { titel: "Öpis fehlt", inhalt: [
      { typ: "brief", text: "Nöd nur du fehlsch i de Lenzerheid, sondern au öpis anders wichtigs. Immer wenni da dra verbii laufe mueni ah dich und alli Erinnerige woni ah dich i de Lenzerheid han denke. Lueg wie truurig de Ihgang usgseht!\nFreuu mi wenn du da bisch und no meh Lebe i mis Lebe und id Lenzerheid mitbringsch.\nLieb dich du tolli Frau!!" },
      { typ: "foto", src: "assets/photos/tuerli11.jpg", text: "" } ] },

  12: { titel: "12 Wünsch für 2027", reset: true, inhalt: [
      { typ: "daneglas", intro: "Es Glas voll Sache, wo ich 2027 mit dir erlebe will. Zieh en Zettel nach em andere.", knopf: "Zettel ziehe", zaehler: "zoge", ende: "Und no ganz vill meh ❤️", zettel: [
          "Zäme ufme Erdbeerifeld go Erdbeeri pflücke - will mir das ja liebed",
          "Es Wuchenend de Camper vo mine Eltere neh, ohni Plan, eifach losfahre",
          "En Sunneuntergang ufme Berg mit Picknick und Wii",
          "Zäme wieder go tauche gah",
          "En ganze Tag uf de Piste i de Lenzerheid, mit Après-Ski (eventuell offe für d Kueh Bar - segs aber niemertem)",
          "E neui Reis plane, irgendwo wo mir beidi no nie gsii sind",
          "Zäme öpis Neus lerne (Klettere, Kochkurs, Male, …?)",
          "Mal e Nacht unter freiem Himmel schlafe und Stärne zelle. Inkl. Sternschnuppe, versproche!",
          "Es Konzert oder Festival zäme erlebe",
          "Ganz vill zäme lache, so wie immer ❤️",
          "Es Wuchenend ine Stadt wo mir beidi no nie gsii sind, mit em Nacht-Zug",
          "Es Fotibuech vo eusem erste Jahr zäme gstalte" ] } ] },

  13: { titel: "Du oder ich?", reset: true, inhalt: [
    { typ: "duoder", intro: "Wer vo eus beidne isch eigentlich…? Ich han mini Antworte scho gä. Bisch du gliicher Meinig?",
      namen: ["Flo", "Almira"], weiter: "Wiiter", ende: "Zur Uswertig", gleich: "Gliichi Meinig ✓", nichtgleich: "Nöd ganz gliich ✗", legende: "♥ = mini Antwort",
      auswertung: { titel: "Dini Uswertig", listenTitel: "Da sind mir nöd gliicher Meinig:", stufen: [
        { ab: 16, text: "Wahnsinn, mir ticked fast gliich. ♥" },
        { ab: 11, text: "Mir kenned eus guet, und de Rest isch Spass" },
        { ab: 6, text: "Mir hend no ordentlich z entdecke anenand. Zum Glück bliibt gnueg Ziit." },
        { ab: 0, text: "Mir send wohl zwei ganz unterschiedlichi Mänsche, drum passed mir so guet zäme." } ] },
      fragen: [
        { frage: "Wer verschlaft öfter?", antwort: "Flo" },
        { frage: "Wer bruucht länger im Bad?", antwort: "Almira" },
        { frage: "Wer wird schneller seekrank oder reisekrank?", antwort: "Almira" },
        { frage: "Wer isch de grösser Schoggi-Fan?", antwort: "Almira" },
        { frage: "Wer singt lüter unter de Dusche?", antwort: "Flo" },
        { frage: "Wer git meh Geld für Gschänk us?", antwort: "Almira" },
        { frage: "Wer cha schlechter verlüüre?", antwort: "Beidi", namen: ["Flo", "Almira", "Beidi"], gleich: "Mir chönd beidi super verlüüre 😄" },
        { frage: "Wer isch de grösser Romantiker?", antwort: "Flo" },
        { frage: "Wer will zerscht hei vo de Party?", antwort: "Almira" },
        { frage: "Wer isch de besser Tänzer?", antwort: "Almira" },
        { frage: "Wer isch de grösser Kafi-Junkie?", antwort: "Almira" },
        { frage: "Wer het meh Bildschirm-Ziit?", antwort: "Flo" },
        { frage: "Wer cha besser es Gheimnis bhalte?", antwort: "Flo" },
        { frage: "Wer isch ehnder im Pyjama am Abig?", antwort: "Almira" },
        { frage: "Wer schickt meh Herzli-Emojis?", antwort: "Flo" },
        { frage: "Wer würd ehnder en Bungee-Jump mache?", antwort: "Flo" },
        { frage: "Wer isch de besser Planer vo de Reise?", antwort: "Flo" },
        { frage: "Wer vermisst de ander grad meh? 😏", antwort: "Flo" } ] } ] },

  14: { titel: "Backpacker-Quiz", inhalt: [
    { typ: "quizshow", titel: "Um e Million Küss", intro: "15 Frage über Thailand, Malaysia, Kambodscha und Laos. Du hesch zwei Joker.",
      stufen: ["1 Kuss", "2 Küss", "5 Küss", "10 Küss", "20 Küss", "50 Küss", "100 Küss", "200 Küss", "500 Küss", "1000 Küss", "2000 Küss", "5000 Küss", "10'000 Küss", "50'000 Küss", "1 Million Küss"], sicher: [4, 9],
      gewonnen: "1 Million Küss! Ihlösbar ab em 22. Januar ❤️", verloren: "Leider falsch.", nomal: "Nomal probiere",
      fragen: [
        { frage: "Was isch d Hauptstadt vo Thailand?", antworten: ["Bangkok", "Chiang Mai", "Phuket", "Pattaya"] },
        { frage: "Welli Währig het Malaysia?", antworten: ["Ringgit", "Baht", "Riel", "Kip"] },
        { frage: "Wie heisst de berühmti Tempel in Kambodscha?", antworten: ["Angkor Wat", "Wat Pho", "Borobudur", "Bagan"] },
        { frage: "Welle grossi Fluss fliesst dur Laos?", antworten: ["Mekong", "Chao Phraya", "Irrawaddy", "Jangtse"] },
        { frage: "Wels vo dene Länder isch nie vo ere europäische Macht kolonialisiert worde?", antworten: ["Thailand", "Malaysia", "Kambodscha", "Laos"] },
        { frage: "Wie heisst d Währig vo Kambodscha?", antworten: ["Riel", "Kip", "Dong", "Ringgit"] },
        { frage: "Wie heissed die berühmte Zwillingstürm in Kuala Lumpur?", antworten: ["Petronas Towers", "Marina Bay Towers", "Sky Towers", "Lotus Towers"] },
        { frage: "Wie het Thailand bis 1939 gheisse?", antworten: ["Siam", "Burma", "Annam", "Champa"] },
        { frage: "Weli Gruppe het Kambodscha vo 1975 bis 1979 regiert?", antworten: ["Rote Khmer", "Pathet Lao", "Viet Minh", "Kuomintang"] },
        { frage: "Was bedütet «Sabaidee» in Laos?", antworten: ["Hallo", "Danke", "Prost", "En Guete"] },
        { frage: "Welles Tier isch s Nationaltier vo Thailand?", antworten: ["Elefant", "Tiger", "Wasserbüffel", "Gibbon"] },
        { frage: "Wie heisst de grösst Süesswassersee vo Südostasie, in Kambodscha?", antworten: ["Tonle Sap", "Inle-See", "Toba-See", "Songkhla-See"] },
        { frage: "Zu welem Nationalpark isch Kuala Tahan s Tor?", antworten: ["Taman Negara", "Khao Sok", "Kinabalu", "Bokor"] },
        { frage: "Vo welem Land isch Malaysia (damals Malaya) 1957 unabhängig worde?", antworten: ["Grossbritannie", "Frankriich", "Niederlande", "Portugal"] },
        { frage: "Wie het s Königriich gheisse, wo im 14. Jahrhundert s hütige Laos vereint het?", antworten: ["Lan Xang", "Lan Na", "Ayutthaya", "Funan"] } ] } ] },

  17: { titel: "Namal öper wo ah dich denkt", inhalt: [
      { typ: "brief", text: "Ich will de Miguel au kenne lerne!!\nLove you" },
      { typ: "video", src: "assets/videos/tuerli17.mp4", poster: "assets/videos/tuerli17_poster.jpg" } ] },

  // 29: { titel: "Hüt isch es so wiit", inhalt: [ ... ] },
};
