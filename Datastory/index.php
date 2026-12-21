<!DOCTYPE html>
<html lang="de">

<head>
    <!--
      index.php enthält die Struktur und die Texte der Datastory.
      Die Zahlen setzt script.js nach dem fetch() auf unload.php in die
      vorbereiteten Elemente mit id ein. Die Gedankenstriche (–) sind
      Platzhalter, solange die Daten laden.
    -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Ehe und Scheidung in der Schweiz · Datastory</title>

    <link rel="icon" href="favicon.ico" sizes="any">
    <link rel="icon" href="img/favicon.svg" type="image/svg+xml">
    <link rel="icon" href="img/favicon-192.png" type="image/png" sizes="192x192">
    <link rel="apple-touch-icon" href="img/apple-touch-icon.png">

    <meta name="description"
          content="Heiraten wir heute seltener und halten unsere Ehen dafür länger? Eine Datastory mit BFS-Daten von 1975 bis 2025.">

    <!-- Einbindung vom CSS Style Sheet einbinden -->
    <link rel="stylesheet" href="style.css">

    <!-- Chart.js zuerst, weil script.js direkt auf das Objekt Chart zugreift -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.5.1/dist/chart.umd.min.js"></script>
    <script src="script.js" type="module"></script>
</head>

<body>

<!-- Orientierung: fixe Leiste oben rechts. Zeigt das aktuelle Kapitel
     (Label) und den Fortschritt (6 Herzen). orientierung.js aktualisiert sie
     anhand von data-kapitel an den Abschnitten. -->
<nav class="orientierung" aria-label="Kapitel">
    <span class="orientierung-label">1 · Kennenlernen</span>
    <span class="orientierung-herzen">
        <!-- Jedes Herz springt zum Anfang seines Kapitels (orientierung.js) -->
        <a class="herz-link" href="#kapitel-1" data-kapitel-ziel="1" title="1 · Kennenlernen" aria-label="Zu Kapitel 1: Kennenlernen"><img src="img/herz-aktiv.svg" alt="" class="ist-aktiv"></a>
        <a class="herz-link" href="#kapitel-2" data-kapitel-ziel="2" title="2 · Die Frage" aria-label="Zu Kapitel 2: Die Frage"><img src="img/herz-offen.svg" alt=""></a>
        <a class="herz-link" href="#kapitel-3" data-kapitel-ziel="3" title="3 · Hochzeit" aria-label="Zu Kapitel 3: Hochzeit"><img src="img/herz-offen.svg" alt=""></a>
        <a class="herz-link" href="#kapitel-4" data-kapitel-ziel="4" title="4 · Krise" aria-label="Zu Kapitel 4: Krise"><img src="img/herz-offen.svg" alt=""></a>
        <a class="herz-link" href="#kapitel-5" data-kapitel-ziel="5" title="5 · Wie lange?" aria-label="Zu Kapitel 5: Wie lange?"><img src="img/herz-offen.svg" alt=""></a>
        <a class="herz-link" href="#kapitel-6" data-kapitel-ziel="6" title="6 · Ende" aria-label="Zu Kapitel 6: Ende"><img src="img/herz-offen.svg" alt=""></a>
    </span>
</nav>

<!-- 0.1 · Umschlag zu (dunkelrot): Klick öffnet die Klappe und scrollt zum Brief.
     Das SVG wird mit PHP direkt ins HTML eingefügt (include), damit CSS
     die Klappe (#Klappe) einzeln bewegen kann. -->
<section class="cover" id="umschlag">
    <div class="shell cover-inner">
        <h1 class="story-title">Bis dass der Tod uns scheidet?</h1>
        <p class="story-subtitle">Eine Datastory über Ehe und Scheidung in der Schweiz</p>
        <button type="button" class="umschlag-zu" aria-label="Brief öffnen">
            <?php include 'img/umschlag-zu.svg'; ?>
        </button>
        <p class="cover-title">Für dich.</p>
        <p class="cover-hint">Klicken oder scrollen, um den Brief zu öffnen</p>
    </div>
</section>

<!-- 0.2 · Brief offen (hellrosa): Zettel gleitet aus dem Umschlag nach oben.
     Drei Ebenen übereinander: Rückseite, Zettel, Vordertasche. -->
<section class="cover cover-letter" id="brief">
    <div class="shell cover-inner">
        <!-- Leitfrage der Story; das Fazit (6.0) beantwortet sie.
             Titel und Untertitel stehen auf dem Umschlag (0.1), die Quelle in Methode und Footer. -->
        <h2 class="story-leitfrage">Heiraten wir heute seltener und halten unsere Ehen dafür länger?</h2>
        <div class="umschlag-offen">
            <img class="umschlag-ebene" src="img/umschlag-offen-hinten.svg" alt="" width="792" height="782">
            <div class="zettel zettel-im-umschlag">
                <div class="zettel-papier">
                    <p class="zettel-frage">Willst du mich heiraten?</p>
                </div>
            </div>
            <img class="umschlag-ebene" src="img/umschlag-offen-vorne.svg" alt="" width="792" height="782">
        </div>
    </div>
</section>

<main>

    <!-- 1.1 · Stephan (koralle): Figur gleitet von links ins Bild -->
    <section class="chapter scene chapter-coral" data-kapitel="1">
        <div class="shell scene-grid">
            <img class="character from-left" src="img/stephan_velo.webp" alt="Illustration von Stephan, der sein rotes Velo poliert, daneben eine einsame Zimmerpflanze" width="925" height="1251">
            <div class="scene-text">
                <h2 class="chapter-title">Stephan</h2>
                <p class="lead">
                    Das ist Stephan. Er ist 32, arbeitet, hat eine Wohnung mit zu wenig Pflanzen
                    und ein Velo, das er öfter putzt als fährt.
                </p>
            </div>
        </div>
    </section>

    <!-- 1.2 · Lisa (rosa): Figur gleitet von rechts ins Bild -->
    <section class="chapter scene chapter-rose" data-kapitel="1">
        <div class="shell scene-grid">
            <div class="scene-text">
                <h2 class="chapter-title">Lisa</h2>
                <p class="lead">
                    Das ist Lisa. Sie ist 30, plant gern, kommt trotzdem oft zu spät und hat
                    eine klare Meinung zu fast allem.
                </p>
            </div>
            <img class="character figure-right from-right" src="img/lisa_planerin.webp" alt="Illustration von Lisa mit Agenda, erhobenem Zeigefinger und Blick auf die Uhr" width="542" height="1450">
        </div>
    </section>

    <!-- 1.3 · Sie lernen sich kennen (hellrosa): beide gleiten aufeinander zu -->
    <section class="chapter scene chapter-pink" data-kapitel="1">
        <div class="shell scene-grid scene-grid-3">
            <img class="character from-left" src="img/characters/svg/enamoured_stephan.svg" alt="Illustration von Stephan">
            <div class="scene-text scene-text-center">
                <p class="lead">
                    Lisa ist wie so oft zu spät und rennt um die Ecke, direkt in Stephan,
                    der gerade sein Velo poliert. Sie erklärt ihm, dass man ein Velo auch fahren könnte,
                    und er vergisst zum ersten Mal das Putzen.
                </p>
                <p class="chapter-title">Und es funkt.</p>
            </div>
            <img class="character figure-right figure-small from-right" src="img/characters/svg/enamoured_lisa.svg" alt="Illustration von Lisa">
        </div>
    </section>

    <!-- 1.4 · Die Pointe (dunkelrot): Zahlen zählen beim Einblenden hoch -->
    <section class="chapter scene chapter-dark" data-kapitel="1">
        <div class="shell scene-grid">
            <div class="scene-text">
                <div class="kennzahlen">
                    <p class="kennzahl"><strong data-count="30">30</strong> <span>Lisa</span></p>
                    <p class="kennzahl"><strong data-count="32">32</strong> <span>Stephan</span></p>
                </div>
                <p class="lead">
                    Lisa und Stephan sind nicht zufällig 30 und 32. Rund so alt sind Frauen und Männer
                    in der Schweiz heute im Schnitt, wenn sie zum ersten Mal heiraten.
                </p>
                <p class="source-line">
                    BFS <span id="age-last-year">–</span> · Frauen <span id="age-women-last">–</span> Jahre ·
                    Männer <span id="age-men-last">–</span> Jahre
                </p>
            </div>
            <img class="character figure-right" src="img/characters/svg/loving_couple.svg" alt="Illustration von Stephan und Lisa als Paar">
        </div>
    </section>

    <!-- 1.5 · Zeitreise 1975 (dunkelbraun): Polaroid fällt gedreht ins Bild -->
    <section class="chapter scene scene-centered chapter-brown" data-kapitel="1">
        <div class="shell scene-grid">
            <div class="scene-text">
                <h2 class="chapter-title">1975</h2>
                <div class="kennzahlen">
                    <p class="kennzahl"><strong data-count="24">24</strong> <span>Lisa</span></p>
                    <p class="kennzahl"><strong data-count="27">27</strong> <span>Stephan</span></p>
                </div>
                <p class="lead">
                    Wären die beiden 1975 zur Welt gekommen, sähe ihre Geschichte anders aus.
                    Damals heirateten Frauen im Schnitt mit 24, Männer mit knapp 27.
                </p>
                <p class="source-line">
                    BFS <span id="age-first-year">–</span> · Frauen <span id="age-women-first">–</span> Jahre ·
                    Männer <span id="age-men-first">–</span> Jahre
                </p>
            </div>
            <figure class="polaroid">
                <div class="polaroid-photo">
                    <img class="retro" src="img/stephan_lisa_retro.svg" alt="Illustration von Lisa und Stephan in Kleidern der 1970er-Jahre" width="472" height="500">
                </div>
                <figcaption>Lisa und Stephan, 1975</figcaption>
            </figure>
        </div>
    </section>

    <!-- 4 · Heiratsalter (Figma 1.6, rosa): gruppierte Balken Männer/Frauen -->
    <section class="chapter chapter-rose" data-kapitel="1">
        <div class="shell chapter-grid">
            <figure class="chart-card">
                <div class="chart-head">
                    <p class="chart-name">Durchschnittsalter bei der ersten Heirat</p>
                    <!-- Legende als Knöpfe: blendet Männer / Frauen ein und aus.
                         Auf dem Handy ist immer nur eine Reihe sichtbar (charts.js). -->
                    <div class="chart-legend" id="age-legend" role="group" aria-label="Datenreihe wählen">
                        <button type="button" class="legend-button" data-series="0" aria-pressed="true"><span class="legend-dot legend-men"></span>Männer</button>
                        <button type="button" class="legend-button" data-series="1" aria-pressed="true"><span class="legend-dot legend-women"></span>Frauen</button>
                    </div>
                    <p class="chart-unit">Jahre</p>
                </div>
                <div class="chart-box">
                    <canvas id="age-chart" role="img"
                            aria-label="Balkendiagramm des Durchschnittsalters von Männern und Frauen bei der Erstheirat, alle zehn Jahre von 1975 bis 2025."></canvas>
                </div>
                <figcaption class="chart-source">Quelle: BFS, BEVNAT</figcaption>
            </figure>
            <div class="chapter-text">
                <h2 class="chapter-title">Heiratsalter</h2>
                <p>
                    Am stärksten stieg das Heiratsalter in den ersten zehn Jahren: um fast zwei Jahre.
                    Seither flacht die Kurve ab, bei den Männern deutlich.
                </p>
            </div>
        </div>
    </section>

    <!-- 1.7 · Kernaussage (dunkelrot): grosse Aussage plus Altersachse.
         Die Achse zeigt das Heiratsalter damals und heute; script.js setzt
         die Positionen (--von / --bis in Prozent) und die Zahlen. -->
    <section class="statement statement-zeit" data-kapitel="1">
        <div class="shell">
            <p class="statement-klein">Wir heiraten heute rund</p>
            <p class="statement-gross"><span id="hero-years">–</span> Jahre später</p>
            <p class="statement-klein">als <span id="hero-from">–</span>.</p>

            <div class="altersachse">
                <div class="achse-zeile" id="achse-frauen">
                    <span class="achse-name">Frauen</span>
                    <div class="achse">
                        <span class="achse-strecke"></span>
                        <span class="achse-punkt achse-damals"><b class="achse-jahr-damals">–</b><span class="achse-wert-damals">–</span></span>
                        <span class="achse-punkt achse-heute"><b class="achse-jahr-heute">–</b><span class="achse-wert-heute">–</span></span>
                    </div>
                </div>
                <div class="achse-zeile" id="achse-maenner">
                    <span class="achse-name">Männer</span>
                    <div class="achse">
                        <span class="achse-strecke"></span>
                        <span class="achse-punkt achse-damals"><b class="achse-jahr-damals">–</b><span class="achse-wert-damals">–</span></span>
                        <span class="achse-punkt achse-heute"><b class="achse-jahr-heute">–</b><span class="achse-wert-heute">–</span></span>
                    </div>
                </div>
                <p class="source-line">Durchschnittsalter bei der ersten Heirat · Quelle: BFS</p>
            </div>
        </div>
    </section>

    <!-- 1.8 · Überleitung (rosa): führt zur Frage (Abschnitt 2) -->
    <section class="chapter scene chapter-rose" data-kapitel="1">
        <div class="shell scene-grid">
            <img class="character" src="img/stephan_liebesbrief.webp" width="649" height="1481" alt="Illustration von Stephan mit einem Liebesbrief in der Hand">
            <div class="scene-text scene-text-mitte">
                <p class="lead">Stephan hat sich also Zeit gelassen.</p>
                <p class="chapter-title">Aber jetzt hat er eine Frage.</p>
            </div>
        </div>
    </section>

    <!-- 2.1 · Die Frage (hellrosa): Ja / Nein / Vielleicht sind Buttons.
         antwort.js speichert die Antwort und zeigt sie in 2.2 und 6.1. -->
    <section class="chapter chapter-pink question" data-kapitel="2" id="frage">
        <div class="shell question-inner">
            <h2 class="subtitle">Und du? Was würdest du ankreuzen?</h2>
            <div class="zettel zettel-frage-gross">
                <div class="zettel-papier">
                    <p class="zettel-frage">Willst du mich heiraten?</p>
                    <div class="zettel-optionen" role="group" aria-label="Deine Antwort">
                        <button class="zettel-option" data-antwort="ja" type="button"><span class="kaestchen"></span>Ja</button>
                        <button class="zettel-option" data-antwort="nein" type="button"><span class="kaestchen"></span>Nein</button>
                        <button class="zettel-option" data-antwort="vielleicht" type="button"><span class="kaestchen"></span>Vielleicht</button>
                    </div>
                </div>
            </div>
            <p class="question-hint">Klick auf ein Kästchen.</p>
        </div>
    </section>

    <!-- 2.2 · Deine Antwort (dunkelrot): ohne Antwort alle drei Karten,
         nach dem Klick nur die gewählte -->
    <section class="chapter chapter-dark answers" data-kapitel="2" id="antwort">
        <div class="shell answers-inner">
            <h2 class="chapter-title">Deine Antwort</h2>
            <div class="answer-cards">
                <article class="answer-card" data-antwort="ja">
                    <p class="answer-label"><span class="kaestchen ist-angekreuzt"></span>Ja</p>
                    <p>
                        Ja? Dann bist du in guter Gesellschaft: Seit <span class="first-year">–</span> haben
                        in der Schweiz rund <span id="total-marriages-mio">–</span> Millionen Paare geheiratet.
                    </p>
                </article>
                <article class="answer-card" data-antwort="nein">
                    <p class="answer-label"><span class="kaestchen ist-angekreuzt"></span>Nein</p>
                    <p>
                        Nein? Verständlich. Von 10 Ehen werden heute rund 4 geschieden.
                        1975 waren es erst 2.
                    </p>
                    <!-- Kennzahl nicht in der Datenbank, darum fix mit Quelle -->
                    <p class="source-line">BFS, zusammengefasste Scheidungsziffer: 2025 39,1&nbsp;%, 1975 20,9&nbsp;%</p>
                </article>
                <article class="answer-card" data-antwort="vielleicht">
                    <p class="answer-label"><span class="kaestchen ist-angekreuzt"></span>Vielleicht</p>
                    <p>
                        Vielleicht? Damit liegst du im Trend: Pro 1000 Menschen wird heute fast ein Drittel
                        weniger geheiratet als <span class="first-year">–</span>.
                    </p>
                </article>
            </div>
        </div>
    </section>

    <!-- 3 · Heiraten (Figma 2.3, dunkelbraun): Diagrammkarte links, Text rechts -->
    <section class="chapter chapter-brown" data-kapitel="2">
        <div class="shell chapter-grid">
            <figure class="chart-card slider">
                <div class="slider-head">
                    <p class="slider-title">Heiraten pro Jahr</p>
                    <span class="slider-count">1 / 2</span>
                </div>

                <div class="slider-body">
                    <button type="button" class="slider-btn slider-prev" aria-label="Vorherige Grafik">‹</button>

                    <div class="slider-window">
                        <div class="slider-track">
                            <div class="slide" data-title="Heiraten pro Jahr">
                                <div class="chart-box">
                                    <canvas id="marriages-chart" role="img"
                                            aria-label="Liniendiagramm der Anzahl Heiraten pro Jahr von 1975 bis 2025."></canvas>
                                </div>
                            </div>
                            <div class="slide" data-title="Heiraten pro 1000 Einwohner">
                                <div class="chart-box">
                                    <canvas id="marriages-rate-chart" role="img"
                                            aria-label="Liniendiagramm der Heiraten pro 1000 Einwohnerinnen und Einwohner von 1975 bis 2025."></canvas>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button type="button" class="slider-btn slider-next" aria-label="Nächste Grafik">›</button>
                </div>

                <figcaption class="chart-source">Quelle: BFS, BEVNAT</figcaption>
            </figure>

            <div class="chapter-text">
                <h2 class="chapter-title">Heiraten</h2>
                <p>
                    Am meisten Hochzeiten gab es <span id="peak-marriages-year">–</span>:
                    <span id="peak-marriages-value">–</span> Paare sagten Ja. Seither sinkt die Zahl,
                    obwohl die Bevölkerung wächst.
                </p>
                <p class="note">
                    2020 verschoben viele Paare ihre Hochzeit, 2022 holten sie nach. Seit Juli 2022 zählt
                    zudem die Ehe für alle mit, auch umgewandelte eingetragene Partnerschaften.
                </p>
            </div>
        </div>
    </section>


    <!-- 3.1 · Die Hochzeit (rosa, damit das weisse Kleid sichtbar ist): Ruhepunkt -->
    <section class="chapter scene chapter-rose" data-kapitel="3">
        <div class="shell scene-grid">
            <div class="scene-text">
                <h2 class="chapter-title">Die Hochzeit</h2>
                <p class="subtitle">
                    <span id="wedding-year">–</span> sagten in der Schweiz
                    <span id="wedding-count">–</span> Paare Ja.
                </p>
                <p class="lead">Stephan und Lisa sind eines davon.</p>
            </div>
            <img class="character figure-right" src="img/characters/svg/married_couple.svg" alt="Illustration von Stephan und Lisa als Brautpaar">
        </div>
    </section>

    <!-- 4.1 · Der Alltag (hellrosa): Paar streitet, Überleitung zu den Scheidungen -->
    <section class="chapter scene chapter-pink" data-kapitel="4">
        <div class="shell scene-grid">
            <div class="scene-text">
                <h2 class="chapter-title">Der Alltag</h2>
                <p class="subtitle">Nicht jeder Tag ist ein Hochzeitstag.</p>
                <p>
                    Auch bei Stephan und Lisa kommt der Alltag. Lisa plant die Ferien bis auf die Minute,
                    Stephan putzt lieber sein Velo. Aus kleinen Reibereien wird Streit.
                </p>
                <p>
                    Manche Paare finden wieder zueinander, andere lassen sich scheiden.
                    Wie oft passiert das in der Schweiz?
                </p>
            </div>
            <img class="character figure-right" src="img/characters/svg/arguing_couple.svg" alt="Illustration von Stephan und Lisa im Streit">
        </div>
    </section>

    <!-- 7 · Scheidungen (Figma 4.2, korallrot): Text links, Diagrammkarte rechts -->
    <section class="chapter chapter-coral" data-kapitel="4">
        <div class="shell chapter-grid chapter-grid-reverse">
            <div class="chapter-text">
                <h2 class="chapter-title">Scheidungen</h2>
                <p>
                    Den Höchststand erreichten die Scheidungen <span id="peak-divorces-year">–</span>
                    mit <span id="peak-divorces-value">–</span> Fällen. Seither gehen sie leicht zurück.
                </p>
                <p>
                    Bis 1999 lief fast jede Scheidung über die «tiefe Zerrüttung» der Ehe. Seit 2000 braucht
                    es keinen Grund mehr, wenn beide die Scheidung wollen.
                </p>
                <p class="note">
                    Der Knick um 2000: Viele liessen sich 1999 noch nach altem Recht scheiden.
                    Das neue Verfahren dauerte zuerst länger.
                </p>
            </div>
            <figure class="chart-card slider">
                <div class="slider-head">
                    <p class="slider-title">Scheidungen pro Jahr</p>
                    <span class="slider-count">1 / 2</span>
                </div>

                <div class="slider-body">
                    <button type="button" class="slider-btn slider-prev" aria-label="Vorherige Grafik">‹</button>

                    <div class="slider-window">
                        <div class="slider-track">
                            <div class="slide" data-title="Scheidungen pro Jahr">
                                <div class="chart-box">
                                    <canvas id="divorces-chart" role="img"
                                            aria-label="Liniendiagramm der Anzahl Scheidungen pro Jahr von 1975 bis 2025."></canvas>
                                </div>
                            </div>
                            <div class="slide" data-title="Scheidungen pro 1000 Einwohner">
                                <div class="chart-box">
                                    <canvas id="divorces-rate-chart" role="img"
                                            aria-label="Liniendiagramm der Scheidungen pro 1000 Einwohnerinnen und Einwohner von 1975 bis 2025."></canvas>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button type="button" class="slider-btn slider-next" aria-label="Nächste Grafik">›</button>
                </div>

                <figcaption class="chart-source">Quelle: BFS, BEVNAT</figcaption>
            </figure>
        </div>
    </section>

    <!-- 5.1 · Wenn sie sich trennen würden (hellrosa): Figuren rücken auseinander.
         Beide Figuren stammen aus demselben Bild (divorced_couple.svg),
         je die linke bzw. rechte Hälfte wird gezeigt. -->
    <section class="chapter scene chapter-pink" data-kapitel="5">
        <div class="shell scene-grid scene-grid-3">
            <div class="half-figure half-left move-left">
                <img src="img/characters/svg/divorced_couple.svg" alt="Illustration von Stephan, mit verschränkten Armen">
            </div>
            <div class="scene-text scene-text-center">
                <p class="lead">Wenn Stephan und Lisa sich trennen würden, dann im Schnitt nach</p>
                <p class="statement-text">knapp <span id="split-years">–</span> Jahren.</p>
                <p class="lead">
                    Lisa wäre dann <span id="split-age-lisa">–</span>,
                    Stephan <span id="split-age-stephan">–</span>.
                </p>
                <p class="source-line">Durchschnitt aller Ehen, die mit einer Scheidung enden. Ehen, die bis zum Tod halten, sind nicht mitgezählt.</p>
            </div>
            <div class="half-figure half-right move-right">
                <img src="img/characters/svg/divorced_couple.svg" alt="Illustration von Lisa, mit verschränkten Armen">
            </div>
        </div>
    </section>

    <!-- 5 · Ehedauer bis zur Scheidung (Figma 5.2, weiss): horizontale Balken -->
    <section class="chapter chapter-light" data-kapitel="5">
        <div class="shell">
            <h2 class="chapter-title">Dauer der Ehe bis zur Scheidung</h2>
            <div class="chapter-grid">
                <figure class="chart-card">
                    <div class="chart-head">
                        <p class="chart-name">Durchschnittliche Ehedauer bis zur Scheidung</p>
                    </div>
                    <div class="chart-box">
                        <canvas id="duration-chart" role="img"
                                aria-label="Horizontales Balkendiagramm der durchschnittlichen Ehedauer bis zur Scheidung, alle zehn Jahre von 1975 bis 2025."></canvas>
                    </div>
                    <figcaption class="chart-source">Jahre bis zur Scheidung · Quelle: BFS, BEVNAT</figcaption>
                </figure>
                <div class="chapter-text">
                    <p>
                        Ehen, die geschieden werden, halten heute länger als früher.
                        Seit 1975 ist die durchschnittliche Dauer bis zur Scheidung um
                        <span id="duration-change">–</span> Jahre gestiegen.
                    </p>
                    <p class="note">
                        Mögliche Gründe: Wer später heiratet, ist oft reifer, finanziell gefestigter und kennt
                        sich schon länger. Eine US-Studie zeigt: Bis etwa 32 sinkt das Scheidungsrisiko mit
                        jedem Jahr späterer Heirat um rund 11 Prozent, danach steigt es wieder leicht
                        (<a href="https://ifstudies.org/blog/want-to-avoid-divorce-wait-to-get-married-but-not-too-long/" target="_blank" rel="noopener">Wolfinger, Institute for Family Studies, 2015</a>).
                        Zudem trennen sich heute mehr Paare erst nach langer Ehe: 2025 waren 30 Prozent der
                        geschiedenen Paare über 20 Jahre verheiratet, 1975 erst 12 Prozent (BFS).
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- 6.0 · Fazit (dunkelrot): beantwortet die Leitfrage aus dem Brief (0.2).
         Die drei Zahlen setzt script.js aus den Daten, die Scheidungsziffer
         ist nicht in der Datenbank und steht darum fix im Text. -->
    <section class="chapter chapter-dark fazit" data-kapitel="6" id="fazit">
        <div class="shell">
            <p class="fazit-frage">Heiraten wir heute seltener und halten unsere Ehen dafür länger?</p>
            <h2 class="chapter-title">Die Antwort</h2>
            <div class="fazit-zahlen">
                <div class="fazit-zahl">
                    <strong><span id="fazit-rate">–</span> %</strong>
                    <span>Heiraten pro 1000 Einwohner seit <span class="first-year">–</span></span>
                </div>
                <div class="fazit-zahl">
                    <strong>+<span id="fazit-alter">–</span> Jahre</strong>
                    <span>Alter bei der ersten Heirat</span>
                </div>
                <div class="fazit-zahl">
                    <strong>+<span id="fazit-dauer">–</span> Jahre</strong>
                    <span>Ehedauer bis zur Scheidung</span>
                </div>
            </div>
            <p class="fazit-text">
                Ja, wir heiraten seltener und später. Und die Ehen halten eher: Seit dem Höchststand 2010
                ist der Anteil der Ehen, die geschieden werden, von 54 auf 39 Prozent gesunken. Wer sich
                trennt, tut das heute im Schnitt erst nach <span id="fazit-dauer-heute">–</span> Jahren.
                Eine Entwarnung ist das aber nicht: Verglichen mit 1975 werden heute fast doppelt so viele
                Ehen geschieden.
            </p>
            <p class="source-line">Quelle: BFS, BEVNAT · Anteil geschiedener Ehen: zusammengefasste Scheidungsziffer</p>
        </div>
    </section>

    <!-- 6.1 · Offenes Ende (hellrosa): der Zettel kehrt zurück, mit der Antwort aus 2.1 -->
    <section class="chapter scene chapter-pink" data-kapitel="6">
        <div class="shell scene-grid ending-grid">
            <img class="character" src="img/characters/svg/loving_couple.svg" alt="Illustration von Stephan und Lisa als Paar">
            <div class="scene-text">
                <div class="zettel zettel-ende">
                    <div class="zettel-papier">
                        <p class="zettel-frage">Willst du mich heiraten?</p>
                        <div class="zettel-optionen">
                            <span class="zettel-option" data-antwort="ja"><span class="kaestchen"></span>Ja</span>
                            <span class="zettel-option" data-antwort="nein"><span class="kaestchen"></span>Nein</span>
                            <span class="zettel-option" data-antwort="vielleicht"><span class="kaestchen"></span>Vielleicht</span>
                        </div>
                    </div>
                </div>
                <h2 class="subtitle">Und Stephan und Lisa?</h2>
                <p>Ob die beiden zusammenbleiben, sagen die Daten nicht. Das schreiben sie selbst.</p>
            </div>
        </div>
    </section>

    <!-- 6.2 · Dein Zeitraum (crème): Lesende wählen zwei Jahre, script.js fragt
         unload.php?from=…&to=… ab und zeigt die Veränderung im Zeitraum -->
    <section class="chapter chapter-light zeitraum" data-kapitel="6" id="zeitraum">
        <div class="shell">
            <h2 class="chapter-title">Dein Zeitraum</h2>
            <p class="zeitraum-intro">
                Wähle zwei Jahre, zum Beispiel dein Geburtsjahr und heute. Wie hat sich die Ehe in dieser Zeit verändert?
            </p>

            <form class="zeitraum-form" id="zeitraum-form">
                <label class="zeitraum-feld">
                    <span>Von</span>
                    <select id="zeitraum-von" name="from"></select>
                </label>
                <label class="zeitraum-feld">
                    <span>Bis</span>
                    <select id="zeitraum-bis" name="to"></select>
                </label>
            </form>

            <div class="chapter-grid zeitraum-grid">
                <div class="zeitraum-zahlen">
                    <div class="zeitraum-kachel" data-zeitraum="heiraten">
                        <p class="zeitraum-label">Heiraten pro Jahr</p>
                        <p class="zeitraum-werte">–</p>
                        <p class="zeitraum-veraenderung"></p>
                    </div>
                    <div class="zeitraum-kachel" data-zeitraum="scheidungen">
                        <p class="zeitraum-label">Scheidungen pro Jahr</p>
                        <p class="zeitraum-werte">–</p>
                        <p class="zeitraum-veraenderung"></p>
                    </div>
                    <div class="zeitraum-kachel" data-zeitraum="alter-frauen">
                        <p class="zeitraum-label">Heiratsalter Frauen</p>
                        <p class="zeitraum-werte">–</p>
                        <p class="zeitraum-veraenderung"></p>
                    </div>
                    <div class="zeitraum-kachel" data-zeitraum="alter-maenner">
                        <p class="zeitraum-label">Heiratsalter Männer</p>
                        <p class="zeitraum-werte">–</p>
                        <p class="zeitraum-veraenderung"></p>
                    </div>
                    <div class="zeitraum-kachel" data-zeitraum="dauer">
                        <p class="zeitraum-label">Ehedauer bis zur Scheidung</p>
                        <p class="zeitraum-werte">–</p>
                        <p class="zeitraum-veraenderung"></p>
                    </div>
                </div>

                <figure class="chart-card">
                    <div class="chart-head">
                        <p class="chart-name">Heiraten und Scheidungen im Zeitraum</p>
                        <div class="chart-legend">
                            <span class="legend-item"><span class="legend-dot legend-zeitraum-heiraten"></span>Heiraten</span>
                            <span class="legend-item"><span class="legend-dot legend-zeitraum-scheidungen"></span>Scheidungen</span>
                        </div>
                    </div>
                    <div class="chart-box zeitraum-chart-box">
                        <canvas id="zeitraum-chart" role="img"
                                aria-label="Liniendiagramm der Heiraten und Scheidungen pro Jahr im gewählten Zeitraum."></canvas>
                    </div>
                    <figcaption class="chart-source" id="zeitraum-status" aria-live="polite">Quelle: BFS, BEVNAT</figcaption>
                </figure>
            </div>
        </div>
    </section>

    <!-- 7.1 · Methode (hellrosa): Quelle, Bereinigung, Grenzen (Transparenz) -->
    <section class="method chapter-coral">
        <div class="shell">
            <h2 class="chapter-title">Methode</h2>
            <div class="grid-3 method-grid">
                <div>
                    <p class="method-label">Quelle</p>
                    <p>
                        Bundesamt für Statistik (BFS), BEVNAT. Schweiz gesamt,
                        <span class="first-year">–</span> bis <span class="last-year">–</span>.
                    </p>
                </div>
                <div>
                    <p class="method-label">Bereinigung</p>
                    <p>
                        <span id="audit-source">–</span> Zeilen gelesen,
                        <span id="audit-invalid">–</span> ungültig,
                        <span id="audit-duplicates">–</span> Dubletten entfernt.
                    </p>
                </div>
                <div>
                    <p class="method-label">Grenzen</p>
                    <p>
                        Die Ehedauer gilt nur für geschiedene Ehen. Heiraten und Scheidungen eines Jahres
                        betreffen verschiedene Paare. Ab 2022 enthalten die Heiraten auch gleichgeschlechtliche
                        Ehen und umgewandelte eingetragene Partnerschaften. Stephan und Lisa sind erfundene Figuren,
                        ihr Alter stammt aus den Daten.
                    </p>
                </div>
            </div>
        </div>
    </section>

</main>

<footer class="footer">
    <div class="shell grid-3 footer-inner">
        <div class="footer-titel">
            <p class="footer-name">Bis dass der Tod uns scheidet?</p>
            <p>Eine Datastory über Ehe und Scheidung in der Schweiz</p>
        </div>
        <div class="footer-spalte">
            <p class="footer-label">Daten</p>
            <p>Bundesamt für Statistik (BFS), BEVNAT</p>
            <!-- role="status" kündigt Änderungen für Screenreader an -->
            <p id="status" class="status" role="status">Daten werden geladen …</p>
        </div>
        <div class="footer-spalte">
            <p class="footer-label">Projekt</p>
            <p>Interaktive Medien 3 · FHGR</p>
            <p><a href="#umschlag">Zurück zum Anfang</a></p>
        </div>
    </div>
</footer>

</body>

</html>