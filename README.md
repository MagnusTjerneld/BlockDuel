# Block Duel

Blockspel för två i retrostil, med en handkonsol på skärmen. Två telefoner kopplas ihop med en rumskod och spelar mot varandra; rensade rader skickas som skräprader till motspelaren. Installeras som app (PWA) och fungerar utan konton.

## Språk

Spelet finns på svenska och engelska. Första gången väljs språket efter telefonens språkinställning (svenska om den är svenska, annars engelska); sedan byter man under INSTÄLLNINGAR, SPRÅK. Alla texter ligger i tabellen `TX` i `index.html`.

## Så funkar länken

Telefonerna kopplas ihop via [Ably](https://ably.com/), en färdig realtidstjänst med gratisnivå, så ingen egen server behövs och det fungerar oavsett nät. Spelet använder Ablys enhetsbibliotek `@ably/pubsub-device`, som krävs för konton med MAU-prissättning.

- Båda går med i kanalen `blockduell:<kod>`. Kanalnamnen behåller det gamla namnet så att äldre versioner och den sparade topplistan fortsätter fungera.
- Varje sida skickar sitt eget tillstånd (bräde, status, antal skickade rader): små ändringar högst fem gånger i sekunden och hela tillståndet varannan sekund. Takten hålls låg eftersom Ably räknar varje meddelande.
- Båda får samma bitsekvens: frön från båda spelarna kombineras.
- API-nyckeln ligger i `index.html` och har bara rättigheterna publish och subscribe.

## Topplista

1 spelare har en lista per telefon och, om man slår på DELA TOPPLISTA under INSTÄLLNINGAR (av som standard), en gemensam topplista i molnet (Ably LiveObjects, kanalen `blockduell:topplista`). Varje delat resultat bär telefonens id (syns inte). De 20 bästa sparas i molnet och de 8 bästa visas (även på telefonen). Resultat som görs utan nät köas på telefonen och skickas nästa gång. Ably sparar datan i 90 dagar efter senaste ändringen. Med `?test` används kanalen `blockduell:topptest`.

## Utseende

Under INSTÄLLNINGAR, UTSEENDE, finns två utseenden: KLASSISK (grå konsol med grön skärm) och FÄRG (lila konsol med svart skärmram och färgskärm där varje bit har sin egen färg). Valet sparas på telefonen. Skärmar som inte får plats kan skrollas genom att dra i dem eller i skrollisten till höger på skärmen.

## Regler

Reglerna följer det klassiska handhållna originalet (59,73 bildrutor per sekund): originalets fallhastighet per nivå, poäng och nivåregel; biten låses vid nästa fallsteg efter att den landat; spelet är slut först när nästa bit inte får plats att komma in (delar av en bit som sticker upp över kanten skärs bort); vridning utan sidoknuffar (I, S och Z har två lägen); originalets slumpning (L är ovanligast, O, S och T vanligast); 93 bildrutor från låsning till nästa bit när rader rensas och 2 bildrutor annars.

## Handkontroll

Vyerna är HANDKONSOL och HANDKONTROLL (under INSTÄLLNINGAR). Vyn HANDKONTROLL är gjord för kontroller som täcker den nedre halvan av telefonen, till exempel sådana som fälls över skärmen: konsolramen och skärmen ligger i övre halvan och inga knappar ritas på skärmen. Pekskärmen fungerar fortfarande i menyerna, och ett tryck på skärmen under spel pausar (som START).

Bluetooth- eller USB-handkontroller fungerar via webbläsarens Gamepad-stöd (standardlayout), efter knapparnas placering:

| Knapp | I spelet | I menyn |
|---|---|---|
| Styrkors vänster/höger | Flytta | Flytta markören |
| Styrkors ned | Snabbare fall | Flytta markören |
| Styrkors upp | Släpp biten hela vägen | Flytta markören |
| Vänster spak | Flytta, ned = snabbare (upp släpper inte) | Flytta markören |
| Höger knapp (A) | Vrid höger | Välj |
| Nedre knapp (B) | Vrid vänster | Tillbaka |
| Vänster och övre knapp (X, Y), L1 | Vrid vänster | |
| R1 | Vrid höger | |
| Start | Paus | Huvudknappen |
| Select / Back | Musik på/av | Musik på/av |

Vissa kontroller (till exempel vissa 8BitDo-kontroller på Android) rapporterar A och B efter etikett i stället för plats, så att de hamnar omvänt. Välj då KNAPPAR: OMVÄNDA A/B under INSTÄLLNINGAR. Vänster och övre knapp (X och Y) vrider åt andra hållet i båda lägena.

## TV: två spelare på samma skärm

`/TV/` (till exempel https://magnustjerneld.github.io/BlockDuel/TV/), eller INSTÄLLNINGAR, TV-LÄGE i appen, startar ett läge för TV eller dator med båda spelplanerna bredvid varandra i 16:9. Skärmen är 320x180 bildpunkter och skalar jämnt till 720p, 1080p och 4K. Samma spelregler och kod som på telefonen; skräprader går direkt mellan spelarna.

- **Handkontroller:** den kontroll som först trycker på en knapp blir P1, nästa P2 (det trycket gör inget annat). Knapparna är desamma som på telefonen: A vrider höger, B vänster, upp släpper, START pausar.
- **Tangentbord:** P1 WASD (W släpper) och Q/E för att vrida; P2 piltangenterna (upp släpper) och , / . för att vrida. Enter pausar.
- **Menyn:** antal rundor, regel, startfyllnad, utseende och startnivå för var och en av spelarna. LÄMNA TV-LÄGET går tillbaka till vanliga appen. Appen minns vilket läge den lämnades i.

### På Steam Machine (SteamOS)

1. Byt till Desktop Mode och installera Google Chrome från Discover.
2. Öppna Konsole och ge Chrome tillgång till handkontrollerna: `flatpak --user override --filesystem=/run/udev:ro com.google.Chrome`
3. I Steam (desktop): *Lägg till ett icke-Steam-spel*, välj Google Chrome. Öppna egenskaperna, döp om till Block Duel och lägg till sist i startalternativen: `--kiosk "https://magnustjerneld.github.io/BlockDuel/TV/"`
4. Tillbaka i Gaming Mode: välj kontrollschemat *Gamepad* för spelet så att kontrollerna når webbläsaren som handkontroller.

## Musik

`music/menu.mp3` loopar i menyerna. Under spel turas tre låtar om: `music/ingame.mp3`, `music/ingame-hop.mp3` och `music/ingame-bounce.mp3`. Varje ny omgång börjar med nästa låt i tur, och när en låt tar slut mitt i en omgång tar nästa vid. Knappen LJUD slår av och på musiken; volymen för musik och ljudeffekter ställs under INSTÄLLNINGAR.

## Publicera

Allt är statiska filer. Kräver HTTPS för att kunna installeras som app.

**GitHub Pages:** publiceras av `.github/workflows/pages.yml` vid varje push till `main`. Engångsinställning: Settings → Pages → Source: GitHub Actions.

## Uppdatera

Ändra `VERSION` i `sw.js` och `SWV` i `index.html` vid varje ändring. Appen letar efter en ny version varje gång den kommer fram på skärmen (och var 30:e minut) och laddar om sig själv när spelaren är i menyn, aldrig mitt i en omgång. Versionen syns under INSTÄLLNINGAR.

## Testa lokalt

Öppna `index.html?test` i två flikar. Med `?test` exponeras `window.__bd` för automatiska tester.

## Framtida förbättringar

**Optimering av nätverkstrafiken** (inte nödvändig i dag; gratiskvoten räcker till omkring 200 timmars duell i månaden):

- Skicka bara högen i brädet, inte den fallande biten. Brädet ändras då bara när en bit landar, i stället för vid varje steg biten tar. Motståndarens lilla plan visar då högen men inte biten som faller.
- Glesa ut livstecknet (helt tillstånd) från varannan till var femte sekund, och höj gränsen för när en motståndare räknas som borta från 6 till 12 sekunder.
- Väntad effekt: ungefär 0,5 meddelande per sekund och spelare under spel, mot 2 till 5 i dag.

**Kvarvarande avvikelser från originalet** (medvetna):

- Upp på styrkorset släpper biten hela vägen ned (originalet saknar hårt släpp). På skärmens styrkors gäller det bara ett rent tryck, inte när tummen glider dit.
- En svag skuggbit visar var biten landar (finns inte i originalet).
- En sidledsförflyttning sker direkt vid knapptrycket; i originalet kommer den två bildrutor (33 ms) senare.
- En intryckt riktning upprepas efter 12 bildrutor och sedan var 5:e (originalet: 23 och 9), för ett jämnare flyt.

## Licens

Koden är licensierad under [MIT](LICENSE). Ably-biblioteket (Apache 2.0) och typsnitten Press Start 2P och Rubik (SIL Open Font License 1.1) har egna licenser, se `vendor/` och `fonts/`. Musiken i `music/` omfattas inte av MIT-licensen.
