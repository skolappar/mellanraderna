/* data.js – Mellan raderna. Läsa mellan raderna, svenska åk 7–9 (Lgr22 SV.7-9.1.1).
   Varje uppgift: en kort text, en fråga och tre svarskort. Rätt svar står aldrig ordagrant
   i texten – det måste räknas ut ur ledtrådarna. */
window.MR = {
  titel: 'Mellan raderna',
  lgr22: 'SV.7-9.1.1',
  lgr22Text: 'Gemensam och enskild läsning. Strategier för att förstå, tolka och analysera texter från olika medier. Att urskilja texters budskap, tema och motiv samt deras syfte, avsändare och sammanhang. Att urskilja innehåll som kan vara direkt uttalat eller indirekt uttryckt i texten.',

  nivaNamn: [
    'Vad kan du räkna ut?',
    'Hur känns det?',
    'Varför då?'
  ],

  fraser: {
    start: 'Mellan raderna. Läs texten och ta reda på det som inte står rakt ut.',
    n1: 'Nivå ett. Vad kan du räkna ut av texten?',
    n2: 'Nivå två. Hur känns det? Läs efter ledtrådar.',
    n3: 'Nivå tre. Varför då? Knyt ihop två ledtrådar.',
    ratt: 'Rätt!',
    rattStjarna: 'Rätt! Du läste mellan raderna.',
    nästan: 'Inte riktigt. Läs texten en gång till.',
    nästan2: 'Titta på ledtrådarna. Det rätta kortet pulserar.',
    n1klar: 'Nivå ett är klar!',
    n2klar: 'Nivå två är klar!',
    n3klar: 'Nivå tre är klar!',
    alla: 'Alla nivåer är klara! Du läser mellan raderna.',
    dintur: 'Din tur.'
  },

  uppgifter: [
    /* ---------- nivå 1: vad kan du räkna ut? ---------- */
    {
      niva: 1,
      text: 'När Elin öppnade ytterdörren slog vinden in hennes paraply så att det vände sig ut och in. Hon tittade upp mot den grå himlen och suckade.',
      fraga: 'Vad kan du räkna ut om vädret?',
      svar: ['Det blåser och det är på väg att regna.', 'Det är vindstilla och klarblå himmel.', 'Det har redan slutat regna för dagen.'],
      ratt: 0,
      forklaring: 'Paraplyet vänds ut och in av vinden, och himlen är grå. Att regnet är på väg syns inte i sig – men paraplyet och den grå himlen gör det troligt.'
    },
    {
      niva: 1,
      text: 'Klockan var tio i sju. Omar drog på sig jackan, tog matsäcken från bänken och sprang mot bussen. Mamma ropade efter honom att han hade glömt nyckeln.',
      fraga: 'Vad kan du räkna ut om Omar?',
      svar: ['Han är på väg till skolan och är sent ute.', 'Han ska ut och campa i skogen en vecka.', 'Han är på väg hem från skolan.'],
      ratt: 0,
      forklaring: 'Matsäcken, jackan, bussen och tiden tio i sju pekar mot en skolmorgon. Att han springer och glömmer nyckeln visar att han har bråttom.'
    },
    {
      niva: 1,
      text: 'Bänken var full av smulor och två tomma glas stod kvar. Tallrikarna låg i diskhon och någon hade lämnat kylskåpsdörren öppen.',
      fraga: 'Vad har hänt i köket?',
      svar: ['Någon har just ätit och inte hunnit diska.', 'Någon har städat köket noggrant.', 'Köket har stått tomt i flera veckor.'],
      ratt: 0,
      forklaring: 'Smulor, tomma glas och tallrikar i diskhon är spår efter en måltid. En städad eller tom bostad lämnar inte den sortens spår.'
    },
    {
      niva: 1,
      text: 'Sara klev av tåget, drog upp kartan på telefonen och gick mot utgången där en skylt med ordet Centrum pekade åt höger.',
      fraga: 'Var befinner sig Sara?',
      svar: ['Hon har kommit fram till en stad hon inte hittar i.', 'Hon är kvar hemma i sitt eget kök.', 'Hon sitter på ett flygplan på väg utomlands.'],
      ratt: 0,
      forklaring: 'Hon kliver av tåget och behöver kartan och skylten för att hitta. Det visar att platsen är ny för henne.'
    },
    {
      niva: 1,
      text: 'Hunden stannade vid dörren och lade nosen mot handtaget. Sedan tittade den på mig och på kopplet som hängde på kroken.',
      fraga: 'Vad vill hunden?',
      svar: ['Den vill gå ut på promenad.', 'Den vill ha mat ur skålen.', 'Den vill sova i soffan.'],
      ratt: 0,
      forklaring: 'Dörren och kopplet är hundens sätt att peka på promenaden. Inget i texten handlar om mat eller sömn.'
    },

    /* ---------- nivå 2: hur känns det? ---------- */
    {
      niva: 2,
      text: 'Maja läste meddelandet två gånger. Sedan lade hon telefonen med skärmen nedåt och sa att hon inte ville prata om det.',
      fraga: 'Hur känns det för Maja?',
      svar: ['Hon blev ledsen eller besviken.', 'Hon blev glad och ville berätta allt.', 'Hon brydde sig inte om meddelandet.'],
      ratt: 0,
      forklaring: 'Att läsa två gånger, lägga telefonen med skärmen nedåt och inte vilja prata är tecken på att något gjorde ont. Den som är glad vill oftast berätta.'
    },
    {
      niva: 2,
      text: 'När läraren frågade om läxan tittade Ali ner i bänken och började fingra på pennan. ”Jag … jag hann inte”, viskade han.',
      fraga: 'Hur känns det för Ali?',
      svar: ['Han är obekväm och skäms lite.', 'Han är stolt över sitt arbete.', 'Han är arg på läraren.'],
      ratt: 0,
      forklaring: 'Att titta ner, fingra på pennan och viska är kroppsspråk för obehag. Han ursäktar sig också, vilket den som är stolt inte brukar göra.'
    },
    {
      niva: 2,
      text: 'Farmor hade bakat. Hon ställde fram fatet och sa: ”Ta för dig, det är alldeles nytt.” Sedan satte hon sig i soffan och log.',
      fraga: 'Vad känner farmor?',
      svar: ['Hon är glad att hon får bjuda.', 'Hon vill helst att ingen tar av kakan.', 'Hon är besviken på besöket.'],
      ratt: 0,
      forklaring: 'Hon ställer fram fatet, säger att det är nytt och ler. Uppmaningen och leendet visar glädje – inte orden om kakan.'
    },
    {
      niva: 2,
      text: 'Elias skrattade högt åt skämtet, men tittade samtidigt mot dörren och tog upp mobilen igen.',
      fraga: 'Vad antyder texten om Elias?',
      svar: ['Han är med, men tankarna är någon annanstans.', 'Han tycker att skämtet är det roligaste han hört.', 'Han har somnat mitt i samtalet.'],
      ratt: 0,
      forklaring: 'Skrattet och blicken mot dörren drar åt olika håll. Just motstridigheten är ledtråden: han är närvarande till ytan men väntar på något annat.'
    },
    {
      niva: 2,
      text: 'Läraren skrev ”Bra jobbat!” i marginalen och ritade en liten stjärna. Sedan räckte hon tillbaka papperet utan att säga något.',
      fraga: 'Vad tycker läraren om arbetet?',
      svar: ['Hon är nöjd med det.', 'Hon är missnöjd med det.', 'Hon har inte hunnit läsa det.'],
      ratt: 0,
      forklaring: 'Kommentaren och stjärnan är hennes omdöme. Att hon tiger betyder inte att hon är missnöjd – berömmet står redan på papperet.'
    },

    /* ---------- nivå 3: varför då? ---------- */
    {
      niva: 3,
      text: 'Det var tyst i klassrummet. Fröken lade ifrån sig pennan, reste sig och gick mot dörren. Alla tjugo elever reste sig samtidigt.',
      fraga: 'Varför reste eleverna sig?',
      svar: ['De förstod att lektionen var slut.', 'De var arga på fröken och tänkte gå ut.', 'De hade fått en ny lärare.'],
      ratt: 0,
      forklaring: 'Att alla reser sig samtidigt när läraren lämnar rummet är en invand rutin, inte en protest. Tystnaden och pennan som läggs ner markerar att arbetet är över.'
    },
    {
      niva: 3,
      text: 'Receptet sa att grytan skulle stå på låg värme i tjugo minuter. Efter fem minuter luktade det bränt i köket och röken letade sig ut genom fönstret.',
      fraga: 'Vad gick fel?',
      svar: ['Värmen var högre än receptet sa.', 'Grytan var helt tom på mat.', 'Receptet saknade ingredienser.'],
      ratt: 0,
      forklaring: 'Det bränner efter fem minuter i stället för tjugo. Samma mat och samma tid kan bara bränna om plattan var varmare än receptet angav.'
    },
    {
      niva: 3,
      text: 'När vi kom fram till sjön stod bryggan under vatten och stigen slutade i en grumlig pöl. Gummistövlarna hade vi lämnat hemma.',
      fraga: 'Vad är problemet för dem?',
      svar: ['Vattnet har stigit och de kan inte gå torrskodda.', 'Det har varit torka i flera månader.', 'De har glömt matsäcken hemma.'],
      ratt: 0,
      forklaring: 'Bryggan under vatten och pölen på stigen visar att vattnet står högt. Att stövlarna är kvar hemma gör att de inte kan ta sig fram torra.'
    },
    {
      niva: 3,
      text: 'Mannen i kassan tittade på klockan, sedan på kön som ringlade sig ut genom dörren. Han ropade till kollegan: ”Kan du öppna den andra kassan?”',
      fraga: 'Varför ropar han det?',
      svar: ['Det är många kunder och kön går för långsamt.', 'Han vill stänga butiken tidigt.', 'Han letar efter en borttappad vara.'],
      ratt: 0,
      forklaring: 'Blicken på klockan och den långa kön hör ihop: tiden räcker inte till alla kunder. Att öppna en kassa till är svaret på just det problemet.'
    },
    {
      niva: 3,
      text: 'Hon hade repeterat talet hela veckan. När hon klev upp på scenen såg hon ut över salen, tappade sina papper i golvet och kände hur kinderna blev varma.',
      fraga: 'Vad säger texten om hur det gick?',
      svar: ['Hon blev nervös trots att hon förberett sig.', 'Hon höll talet precis som hon hade planerat.', 'Hon hade inte förberett sig alls.'],
      ratt: 0,
      forklaring: 'Papperen i golvet och de varma kinderna är nervositetens tecken. Att hon repeterat hela veckan gör kontrasten tydlig: förberedelse tar inte bort nervositet.'
    }
  ]
};
