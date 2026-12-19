// Parti comuni alle due pagine e al biglietto: disegni degli animali, indizi e buono regalo.
var NATALE = (function () {

  // ---------- disegni (riquadro 100 x 100) ----------
  var O = 'stroke="#4b2e22" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  function occhi(x1, x2, y) {
    return [x1, x2].map(function (x) {
      return '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="#2b1d18" stroke="none"/><circle cx="' + (x + 1.5) + '" cy="' + (y - 1.5) + '" r="1.5" fill="#fff" stroke="none"/>';
    }).join("");
  }
  function cappello(x, y, w) { return '<use href="#cappello" x="' + x + '" y="' + y + '" width="' + w + '" height="' + w * .8 + '"/>'; }
  function animale(id, corpo) { return '<symbol id="' + id + '" viewBox="0 0 100 100" overflow="visible"><g ' + O + ">" + corpo + "</g></symbol>"; }

  var DISEGNI =
    '<symbol id="cappello" viewBox="0 0 50 40" overflow="visible"><g ' + O + '><path d="M5 30Q8 8 34 6Q36 20 45 30Z" fill="#c8323f"/><rect x="2" y="27" width="46" height="9" rx="4.5" fill="#fff"/><circle cx="35" cy="6" r="5.5" fill="#fff"/></g></symbol>' +

    animale("mucca",   // bruna alpina
      '<path d="M34 34Q22 24 26 11Q33 22 44 28Z" fill="#efe3c4"/><path d="M66 34Q78 24 74 11Q67 22 56 28Z" fill="#efe3c4"/>' +
      '<ellipse cx="18" cy="47" rx="15" ry="8" transform="rotate(-18 18 47)" fill="#8d7763"/><ellipse cx="82" cy="47" rx="15" ry="8" transform="rotate(18 82 47)" fill="#8d7763"/>' +
      '<ellipse cx="50" cy="55" rx="27" ry="31" fill="#a8917a"/><ellipse cx="50" cy="75" rx="24" ry="17" fill="#efe6da"/><ellipse cx="50" cy="77" rx="17" ry="11" fill="#6e5a4e"/>' +
      '<ellipse cx="43" cy="76" rx="2.5" ry="4" fill="#2b1d18" stroke="none"/><ellipse cx="57" cy="76" rx="2.5" ry="4" fill="#2b1d18" stroke="none"/>' +
      occhi(39, 61, 51) + cappello(29, 6, 42)) +

    animale("capra",   // capra orobica: corna lunghe, barbetta, pupille orizzontali
      '<path d="M40 36C32 14 16 6 3 12C15 15 25 24 34 44Z" fill="#cdb48a"/><path d="M60 36C68 14 84 6 97 12C85 15 75 24 66 44Z" fill="#cdb48a"/>' +
      '<ellipse cx="20" cy="54" rx="16" ry="6.5" transform="rotate(16 20 54)" fill="#efe6d6"/><ellipse cx="80" cy="54" rx="16" ry="6.5" transform="rotate(-16 80 54)" fill="#efe6d6"/>' +
      '<path d="M43 87L50 101L57 87Z" fill="#fff"/><path d="M30 42Q50 24 70 42Q73 60 63 82Q50 94 37 82Q27 60 30 42Z" fill="#efe6d6"/>' +
      '<path d="M31 43Q40 34 44 52Q40 66 34 68Q29 56 31 43ZM69 43Q60 34 56 52Q60 66 66 68Q71 56 69 43Z" fill="#7a5c48" stroke="none"/>' +
      '<ellipse cx="50" cy="78" rx="12" ry="9" fill="#e0b9a8"/><path d="M45 76h.1M55 76h.1M45 83Q50 86 55 83" fill="none"/>' +
      '<ellipse cx="40" cy="55" rx="5.5" ry="4.5" fill="#f2b83c"/><ellipse cx="60" cy="55" rx="5.5" ry="4.5" fill="#f2b83c"/><path d="M37 55h6M57 55h6" stroke-width="2.8"/>' +
      cappello(34, 12, 34)) +

    animale("asino",
      '<ellipse cx="28" cy="24" rx="9" ry="24" transform="rotate(-22 28 24)" fill="#8f8b93"/><ellipse cx="72" cy="24" rx="9" ry="24" transform="rotate(22 72 24)" fill="#8f8b93"/>' +
      '<ellipse cx="28" cy="24" rx="4" ry="16" transform="rotate(-22 28 24)" fill="#d9b8b5" stroke="none"/><ellipse cx="72" cy="24" rx="4" ry="16" transform="rotate(22 72 24)" fill="#d9b8b5" stroke="none"/>' +
      '<ellipse cx="50" cy="57" rx="24" ry="31" fill="#9a969e"/><ellipse cx="50" cy="77" rx="21" ry="16" fill="#ece7e2"/>' +
      '<ellipse cx="42" cy="74" rx="2.5" ry="4" fill="#2b1d18" stroke="none"/><ellipse cx="58" cy="74" rx="2.5" ry="4" fill="#2b1d18" stroke="none"/><path d="M42 85Q50 89 58 85" fill="none"/>' +
      occhi(39, 61, 52) + cappello(31, 14, 40)) +

    animale("cavallo",
      '<path d="M32 36L27 10L46 27Z" fill="#9b5a34"/><path d="M68 36L73 10L54 27Z" fill="#9b5a34"/>' +
      '<path d="M32 30Q50 19 68 30Q73 52 65 76Q62 93 50 93Q38 93 35 76Q27 52 32 30Z" fill="#a9663c"/>' +
      '<path d="M45 30Q50 27 55 30L56 72Q50 76 44 72Z" fill="#f6ede0" stroke="none"/><ellipse cx="50" cy="81" rx="15" ry="11" fill="#77452a"/>' +
      '<path d="M44 80h.1M56 80h.1" stroke-width="5"/><path d="M36 28Q17 40 21 70Q30 56 33 46Q38 40 36 28Z" fill="#4b2a1a"/>' +
      occhi(38, 62, 50) + cappello(30, 3, 42)) +

    animale("coniglio",
      '<ellipse cx="37" cy="25" rx="10" ry="25" transform="rotate(-9 37 25)" fill="#fff"/><ellipse cx="63" cy="25" rx="10" ry="25" transform="rotate(9 63 25)" fill="#fff"/>' +
      '<ellipse cx="37" cy="24" rx="4" ry="17" transform="rotate(-9 37 24)" fill="#f6b8c2" stroke="none"/><ellipse cx="63" cy="24" rx="4" ry="17" transform="rotate(9 63 24)" fill="#f6b8c2" stroke="none"/>' +
      '<circle cx="50" cy="66" r="28" fill="#fbf3ea"/><rect x="45" y="79" width="10" height="9" rx="2" fill="#fff"/><path d="M50 79V88"/>' +
      '<path d="M46 70h8l-4 5z" fill="#f08a9b"/><path d="M50 75Q45 81 40 77M50 75Q55 81 60 77M34 72L17 69M34 77L19 80M66 72L83 69M66 77L81 80" fill="none" stroke-width="2"/>' +
      occhi(39, 61, 61) + cappello(36, 27, 28)) +

    animale("pecora",   // bergamasca: orecchie lunghe e pendenti
      '<g fill="#fff"><circle cx="28" cy="40" r="14"/><circle cx="42" cy="28" r="15"/><circle cx="60" cy="29" r="15"/><circle cx="73" cy="41" r="14"/></g>' +
      '<ellipse cx="23" cy="66" rx="9" ry="23" transform="rotate(20 23 66)" fill="#ecdfca"/><ellipse cx="77" cy="66" rx="9" ry="23" transform="rotate(-20 77 66)" fill="#ecdfca"/>' +
      '<path d="M31 46Q50 30 69 46Q73 68 61 86Q50 95 39 86Q27 68 31 46Z" fill="#f8f1e4"/><ellipse cx="50" cy="79" rx="10" ry="7" fill="#d9a596"/>' +
      '<path d="M46 78h.1M54 78h.1M44 87Q50 90 56 87" fill="none"/>' + occhi(41, 59, 58) + cappello(31, 6, 40));

  document.body.insertAdjacentHTML("afterbegin", '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + DISEGNI + "</defs></svg>");

  var ANIMALI = ["mucca", "capra", "asino", "cavallo", "coniglio", "pecora"];
  function figura(a) { return '<svg viewBox="-4 -4 108 108" aria-hidden="true"><use href="#' + a + '"/></svg>'; }

  // animali che si affacciano dalla staccionata
  function staccionata(quali) {
    var W = quali.length * 90, s = '<svg class="staccionata" viewBox="0 0 ' + W + ' 130" aria-hidden="true">';
    quali.forEach(function (a, i) { s += '<use href="#' + a + '" x="' + (i * 90 + 3) + '" y="4" width="84" height="84"/>'; });
    s += '<g stroke="#4b2e22" stroke-width="2.5"><rect x="-4" y="86" width="' + (W + 8) + '" height="13" fill="#b9814b"/><rect x="-4" y="108" width="' + (W + 8) + '" height="13" fill="#b9814b"/>';
    for (var x = 8; x < W; x += 45) s += '<rect x="' + x + '" y="78" width="13" height="52" rx="4" fill="#9b6238"/><rect x="' + (x - 1) + '" y="76" width="15" height="7" rx="3.5" fill="#fff"/>';
    return s + "</g></svg>";
  }

  // ---------- gli indizi, sempre in questo ordine ----------
  var INDIZI = [
    ["Si va in montagna", "In Val Brembana, in mezzo alle Alpi Orobie: aria buona e niente fretta."],
    ["Si mangia sul serio", "Pranzo con il menù della tradizione orobica. Presentatevi con appetito."],
    ["Tutti insieme", "Tavola per 7: nessuno cucina e nessuno lava i piatti."],
    ["C'è compagnia", "Mucche, capre, asini, cavalli, pecore e conigli. E si possono pure accarezzare."],
    ["Segnate la data", "Mercoledì 6 gennaio 2027: quest'anno la Befana porta in montagna."],
    ["Il posto", "Agriturismo Ferdy, a Lenna (BG). Il regalo è una giornata tutta per noi."]
  ];

  var BUONO =
    '<div class="testa">' + staccionata(["mucca", "capra", "asino", "cavallo"]) + '<span class="tag">Buono regalo</span><h2 id="titolo-buono" tabindex="-1">Una giornata da Ferdy, tutti insieme</h2></div>' +
    '<section class="box oro"><p class="giorni" id="giorni"></p></section>' +
    '<section class="box"><h3>Dove e quando</h3><p><strong>Mercoledì 6 gennaio 2027</strong>, a pranzo, in 7.</p><p><strong>Agriturismo Ferdy</strong>, Loc. Fienili, Frazione Scalvino, Lenna (BG). Valle Brembana, 11 km dopo San Pellegrino Terme.</p>' +
    '<p><a href="https://agriturismoferdy.com/it" target="_blank" rel="noopener">Il sito di Ferdy</a> · <a href="https://www.google.com/maps/search/?api=1&query=Agriturismo+Ferdy+Lenna" target="_blank" rel="noopener">Mappa</a></p></section>' +
    '<section class="box verde"><h3>A tavola: la tradizione orobica</h3><ul>' +
    "<li>Benvenuto montano: pane Wild con burro zangolato a mano, consommé, polpettina, chips di mais, riso e latte</li><li>Patata con verza e stracchino</li>" +
    "<li>«Pa, formai e salam»</li><li>«Una pecora a Londra»: raviolo aperto con ragù di pecora bergamasca</li><li>Brasato con polenta di mais antichi</li><li>Dolce artigianale di stagione</li></ul>" +
    "<p class=\"nota\">La cucina segue le stagioni: qualche piatto può cambiare.</p></section>" +
    '<section class="box"><h3>Gli abitanti della stalla</h3><p>Vacche di razza bruna alpina originale e vitelli, capre orobiche e capretti, asini, cavalli, pony, pecore e conigli. Si accarezzano e si fotografano.</p><p>Nel pomeriggio, se la giornata lo permette, c\'è la mungitura delle 16:30.</p></section>' +
    '<section class="box verde"><h3>Il posto</h3><p>Un agriturismo di famiglia tra le Orobie, premiato con la stella verde Michelin per la sostenibilità.</p></section>' +
    '<section class="box"><h3>Regole della giornata</h3><ol><li>Vietato parlare di lavoro a tavola.</li><li>Alla polenta non si dice di no.</li><li>Ognuno adotta un animale, solo per un giorno.</li><li>Il pisolino dopo il brasato è giustificato.</li><li>Scarpe comode e vestiti che possano profumare di stalla.</li></ol></section>' +
    '<div class="testa"><p class="augurio">Buon Natale!<br><span>Con tanto affetto, Stefano e Roberta</span></p><button class="btn link" type="button" id="rigioca">Rigioca dall\'inizio</button></div>';

  // ---------- funzionamento ----------
  var trovati = 0;
  function $(id) { return document.getElementById(id); }

  function apri() {
    $("gioco").hidden = true; $("intro").hidden = true; $("regalo").hidden = false;
    var oggi = new Date(), d = Math.round((new Date(2027, 0, 6) - new Date(oggi.getFullYear(), oggi.getMonth(), oggi.getDate())) / 86400000);
    $("giorni").innerHTML = d > 1 ? "Mancano <b>" + d + "</b> giorni" : d === 1 ? "È domani!" : d === 0 ? "È OGGI!" : "Che bella giornata, vero?";
    try { history.replaceState(null, "", "#aperto"); } catch (e) {}
    window.scrollTo(0, 0);
    $("titolo-buono").focus({ preventScroll: true });
  }

  // scopre il prossimo indizio; restituisce true quando sono finiti
  function scopri() {
    if (trovati >= INDIZI.length) return true;
    var c = INDIZI[trovati++];
    $("n").textContent = trovati;
    $("ultimo").innerHTML = "<strong>Indizio " + trovati + ": " + c[0] + "</strong><span>" + c[1] + "</span>";
    $("ultimo").classList.remove("pop"); void $("ultimo").offsetWidth; $("ultimo").classList.add("pop");
    var li = document.createElement("li"); li.textContent = c[0]; $("indizi").appendChild(li);
    var fine = trovati === INDIZI.length;
    if (fine) { $("apri").className = "btn go"; $("apri").textContent = "Apri il regalo!"; }
    return fine;
  }

  function avvia() {
    $("regalo").innerHTML = BUONO;
    $("apri").onclick = apri;
    $("rigioca").onclick = function () { history.replaceState(null, "", location.pathname); location.reload(); };
    if (location.hash === "#aperto") apri();
  }

  return { ANIMALI: ANIMALI, figura: figura, staccionata: staccionata, scopri: scopri, avvia: avvia };
})();
