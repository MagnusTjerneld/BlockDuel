# Blockduell

Blockspel för två i Game Boy-stil. Två telefoner kopplas ihop med en rumskod och spelar mot varandra; rensade rader skickas som skräprader till motspelaren. Installeras som app (PWA) och fungerar utan konton.

## Så funkar länken

Telefonerna kopplas ihop via [Ably](https://ably.com/) med enhetsbiblioteket `@ably/pubsub-device` (krävs för konton med MAU-prissättning) (färdig realtidstjänst, gratisnivå), så ingen egen server behövs och det fungerar oavsett nät.

- Båda går med i kanalen `blockduell:<kod>`.
- Varje sida skickar sitt eget tillstånd (bräde, status, antal skickade rader): små ändringar högst fem gånger i sekunden och hela tillståndet varannan sekund. Takten hålls låg eftersom Ably räknar varje meddelande.
- Båda får samma bitsekvens: frön från båda spelarna kombineras.
- API-nyckeln ligger i `index.html` och är begränsad till publish/subscribe på `blockduell:*`.

## Musik

`music/menu.mp3` loopar i menyerna och `music/ingame.mp3` under en omgång. Knappen LJUD slår av och på både musik och ljudeffekter.

## Publicera

Allt är statiska filer. Kräver HTTPS för att kunna installeras som app.

**GitHub Pages:** publiceras av `.github/workflows/pages.yml` vid varje push till `main`. Engångsinställning: Settings → Pages → Source: GitHub Actions.

## Uppdatera

Ändra `VERSION` i `sw.js` vid varje ändring, annars kan telefonerna visa den gamla versionen från cachen.

## Testa lokalt

Öppna `index.html?test` i två flikar. Med `?test` exponeras `window.__bd` för automatiska tester.
