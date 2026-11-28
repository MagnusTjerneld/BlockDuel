# Blockduell

Blockspel för två i Game Boy-stil. Två telefoner kopplas ihop med en rumskod och spelar mot varandra; rensade rader skickas som skräprader till motspelaren. Installeras som app (PWA) och fungerar utan konton.

## Så funkar länken

Telefonerna pratar direkt med varandra över WebRTC via [PeerJS](https://peerjs.com/) (vendor/peerjs.min.js, MIT). Den gratis publika PeerJS-tjänsten används bara för att hitta varandra; själva spelet går direkt mellan enheterna.

- Den som först skriver en kod blir värd (id `blockduell-<kod>`), den andra ansluter till den.
- Varje sida skickar sitt eget tillstånd (bräde, status, antal skickade rader) tio gånger i sekunden och hela tillståndet varje sekund.
- Båda får samma bitsekvens: frön från båda spelarna kombineras.

## Publicera

Allt är statiska filer. Kräver HTTPS för att kunna installeras som app.

**GitHub Pages:** publiceras av `.github/workflows/pages.yml` vid varje push till `main`. Engångsinställning: Settings → Pages → Source: GitHub Actions.

## Uppdatera

Ändra `VERSION` i `sw.js` vid varje ändring, annars kan telefonerna visa den gamla versionen från cachen.

## Testa lokalt

Kör en egen signalserver (`npx peerjs --port 9000`) och öppna
`index.html?test&peerhost=127.0.0.1&peerport=9000` i två fönster.
