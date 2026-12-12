# Mellan raderna – läsa mellan raderna

Mellan raderna – läsa mellan raderna is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://mellanraderna.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/mellanraderna

> Läsa mellan raderna i svenska åk 7–9: en kort text, en fråga och tre svarskort – svaret står aldrig ordagrant i texten utan måste räknas ut ur ledtrådarna. Tre nivåer (tid och plats, känslor, orsaker), inläst röst och förklaring efter varje svar.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Läsa mellan raderna i svenska åk 7–9: en kort text, en fråga och tre svarskort – svaret står aldrig ordagrant i texten utan måste räknas ut ur ledtrådarna. Tre nivåer (tid och plats, känslor, orsaker), inläst röst och förklaring efter varje svar.

![Mellan raderna – läsa mellan raderna](public/kort.png)

**Spela:** https://mellanraderna.skolappar.org · **På Skolappar:** [skolappar.org/app/mellanraderna](https://www.skolappar.org/app/mellanraderna) · öppen källkod (MIT)

## Om appen

Mellan raderna tränar att urskilja sådant som är indirekt uttryckt i en text – svenska åk 7–9 (SV.7-9.1.1).

En kort text står i ett kort högst upp, frågan under och tre stora svarskort. Rätt svar står aldrig ordagrant i texten: det måste räknas ut ur ledtrådarna. Nivå 1 handlar om vad man kan räkna ut (tid, plats, situation), nivå 2 om hur någon känner (känsla ur kroppsspråk och handling) och nivå 3 om varför det blev så (knyt ihop två ledtrådar).

Efter varje svar skrivs och läses en förklaring som pekar ut just den ledtråd som avgjorde saken, så att eleven ser hur slutsatsen drogs och inte bara vilket kort som var rätt. Ett fel kostar ingen stjärna: barnet får en ny chans, och efter två fel pulserar rätt kort. 15 uppgifter, fem per nivå, en stjärna bara vid rätt på första försöket.

Rösten är inläst i förväg (omni) och det finns ingen webbläsartalsyntes i koden. Inga konton, ingen reklam, inga länkar ut och inga uppgifter om barn.

## Läroplanen

Mellan raderna följer Lgr22 och tränar det här centrala innehållet:

- **Svenska, åk 7–9 – Läsa och skriva:** Gemensam och enskild läsning. Strategier för att förstå, tolka och analysera texter från olika medier. Att urskilja texters budskap, tema och motiv samt deras syfte, avsändare och sammanhang. Att urskilja innehåll som kan vara direkt uttalat eller indirekt uttryckt i texten. (SV.7-9.1.1)

## Om Skolappar

Mellan raderna är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Mellan raderna körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
