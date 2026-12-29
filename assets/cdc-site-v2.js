
let P=[], currentResults=[], currentDetail=null, currentPhoto=0, searchActive=false, currentPage=1;
const PAGE_SIZE=9;
const F=n=>new Intl.NumberFormat(LANG==="en"?"en-US":LANG==="de"?"de-DE":"hu-HU").format(Number(n||0))+" Ft";
const escapeHtml=s=>String(s??"").replace(/[&<>\"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const safeUrl=s=>String(s||"").replace(/"/g,"%22");
const norm=s=>String(s??"").toLocaleLowerCase("hu-HU").normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();

const LANG=(function(){
  const m=String(location.pathname||'/').match(/^\/(en|de)(?:\/|$)/i);
  return (m?.[1]||'hu').toLowerCase();
})();
const I18N={
  hu:{
    nav:{properties:'Ingatlanok',services:'Szolgáltatások',about:'Rólunk',contact:'Kapcsolat',sell:'Ingatlant adok el'},
    heroTitle:'Eladó és kiadó ingatlanok Dabas és környékén.',
    heroText:'Eladó és kiadó ingatlanok Dabas és környékén, személyes figyelemmel és egy országos hálózat hátterével.',
    searchTitle:'Keressen az ingatlanok között', deal:'Eladó / Kiadó', type:'Ingatlantípus', city:'Város', minPrice:'Minimum ár (Ft)', maxPrice:'Maximum ár (Ft)', minArea:'Minimum alapterület (m²)', maxArea:'Maximum alapterület (m²)', minRooms:'Minimum szobaszám', qLabel:'Keresés település, típus vagy leírás alapján', qPh:'pl. kert, garázs, telek, Dabas…', cityPh:'Kezdje el beírni a települést…', any:'Mindegy', search:'Ingatlanok keresése', reset:'Szűrők törlése',
    listingEyebrow:'Kínálatunk', featured:'Kiemelt ingatlanok', featuredSub:'Válogatás a kiemelt, jelenleg közzétett ingatlanokból.', results:'Keresési eredmények', resultSub:'A keresési feltételeknek megfelelő, jelenleg közzétett ingatlanok.',
    servicesEyebrow:'A teljes folyamatban', servicesTitle:'Nem csak hirdetünk.', servicesSub:'A sikeres adásvételhez szükséges fontos lépésekben is segítünk.',
    services:[['Értékesítés','Az ingatlan bemutatásától a megfelelő érdeklődők kezelésén át a szerződéskötésig támogatjuk a folyamatot.'],['Hitelügyintézés','Segítünk eligazodni a finanszírozási lehetőségek és a szükséges ügyintézés között.'],['Ügyvédi háttér','Az adásvétel jogi oldalához megbízható ügyvédi közreműködésben is segítséget adunk.'],['Energetikai tanúsítvány','Az értékesítéshez szükséges energetikai tanúsítvány beszerzésében is segítünk.'],['Reális piaci ár meghatározása','Az ingatlan adottságai és a piaci környezet alapján segítünk kialakítani a reális értékesítési árat.'],['Vásárlás és keresés','Segítünk leszűkíteni a lehetőségeket, egyeztetni a megtekintéseket és végigvinni a vásárlási folyamatot.']],
    aboutEyebrow:'PÉTER-KOVÁCS ILDIKÓ · ÜGYVEZETŐ-TULAJDONOS', aboutTitle:'„Számomra az ingatlanközvetítés elsősorban bizalmi szakma.”',
    aboutParas:['18 éve foglalkozom ingatlanértékesítéssel, 2012 óta pedig a dabasi CDC Ingatlaniroda tulajdonosa és vezetője vagyok. Irodánk Dabas és vonzáskörzetének egyik meghatározó ingatlanirodája, széles és folyamatosan bővülő ingatlankínálattal.','Mindig szerettem emberekkel foglalkozni, meghallgatni őket és segíteni. Hiszem, hogy egy ingatlan eladása vagy megvásárlása nem csupán üzleti döntés: sokszor egy fontos életszakasz lezárása vagy éppen valami új kezdete. Ezért számomra minden megbízás mögött elsősorban az ember áll.','A munkámban van egy dolog, amiből soha nem engedek: a KORREKTSÉG. Őszintén elmondom, amit egy ingatlanról, annak értékéről vagy az értékesítés lehetőségeiről gondolok – akkor is, ha nem feltétlenül azt mondom, amit az ügyfél hallani szeretne. Hosszú távon csak bizalomra, őszinteségre és tisztességes munkára lehet építeni.','Mindig azt mondom, akkor végeztem jól a munkámat, ha évekkel később egy korábbi ügyfelem elsétál az irodám előtt, mosolyogva beinteget, és azt mondja:','18 év után is szeretem ezt a szakmát, szeretem az embereket, és ugyanolyan lelkesedéssel dolgozom minden rám bízott ingatlanon.','Ha eladna, vásárolna, vagy egyszerűen csak szeretné tudni, milyen lehetőségei vannak, keressen bizalommal!'],
    aboutQuote:'„Ő volt az, aki segített nekem eladni vagy megtalálni az otthonomat. Jó szívvel emlékszem rá.”',
    contactEyebrow:'Kapcsolat',contactTitle:'Beszéljünk az ingatlanról.',contactIntro:'Kérdés vagy ingatlanértékesítési szándék esetén keressen minket telefonon vagy e-mailben. Szívesen segítünk az ingatlan kiválasztásában, megtekintésében és az adásvétel teljes folyamatában.',ownerRole:'ügyvezető-tulajdonos',hours:'H–P 9:00–18:00 · Szo 9:00–12:00',call:'Telefonálok',email:'E-mailt írok',why:'Miért a CDC Dabas?',whyItems:[['Helyi ismeret','Ismerjük Dabast és a környék ingatlanpiacát.'],['Személyes figyelem','Nálunk nem egy ügyfélszám vagy.'],['Végig melletted vagyunk','A kereséstől az adásvételig.']],claim:'Az Ön ingatlana. A mi figyelmünk.',
    formEyebrow:'KAPCSOLATFELVÉTEL',formTitle:'Írjon nekünk!',formIntro:'Kérdése van egy ingatlannal kapcsolatban, vagy szeretné, ha felvennénk Önnel a kapcsolatot? Küldje el üzenetét, és hamarosan jelentkezünk.',name:'Név',namePh:'Az Ön neve',emailLabel:'E-mail cím',emailPh:'email@pelda.hu',phone:'Telefonszám',subject:'Ingatlan / tárgy',subjectPh:'Pl. eladó ingatlan, érdeklődés...',message:'Üzenet',messagePh:'Írja le röviden, miben segíthetünk...',consent:'Elolvastam és elfogadom az adatkezelési tájékoztatót.',send:'Üzenet küldése',required:'A csillaggal jelölt mezők kitöltése kötelező.',success:'Köszönjük megkeresését! Üzenetét sikeresen elküldtük, hamarosan jelentkezünk.',error:'Az üzenet küldése nem sikerült. Kérjük, próbálja meg később, vagy hívjon bennünket telefonon.',
    privacyIntro:'<strong>Adatkezelő:</strong> CDC Dabas Ingatlaniroda / Péter-Kovács Ildikó. Székhely/üzleti hely: 2370 Dabas, Bartók Béla út 47. Kapcsolat: <a href="mailto:ildi.kovacs@cdci.hu">ildi.kovacs@cdci.hu</a>, +36 70 977 7820.',privacyEyebrow:'Jogi tájékoztatás',privacyTitle:'Adatkezelési tájékoztató',legalEyebrow:'Jogi adatok',legalTitle:'Impresszum',serviceProvider:'Szolgáltató:',owner:'Ügyvezető-tulajdonos:',business:'Üzleti hely:',email:'E-mail:',phoneLabel:'Telefon:',registry:'Ingatlanközvetítői névjegyzék:',privacyText:['A megkeresés során megadott adatokat kizárólag a megkeresés megválaszolása, az ingatlanközvetítéssel kapcsolatos kapcsolatfelvétel és az ügyfélkérés kezelése céljából kezeljük. A megadott adatokat a szükséges mértékben az ügyben közreműködő szolgáltatóknak továbbíthatjuk.','Az adatkezelés jogalapját az adott megkeresés tartalma és célja alapján kell meghatározni.','Az érintett kérheti személyes adataihoz való hozzáférést, azok helyesbítését, törlését, kezelésének korlátozását, valamint élhet a jogszabályok szerinti egyéb jogaival. Kérését a fenti e-mail-címen lehet benyújtani.'],
    about:'Rólunk',close:'Bezárás',home:'Főoldal',property:'Ingatlanok',aboutProperty:'Az ingatlanról',features:'Az ingatlan főbb jellemzői',floorplan:'Alaprajz',map:'Megnyitás térképen',interest:'Érdekel az ingatlan',details:'Részletes adatlap',area:'Alapterület',rooms:'Szobák',bathroom:'Fürdőszoba',lot:'Telekméret',prev:'Előző oldal',next:'Következő oldal',photo:'Fotó',prevPhoto:'Előző fotó',nextPhoto:'Következő fotó',loading:'Ingatlanok betöltése…',noResults:'Nem találtunk megfelelő ingatlant.',changeFilters:'Próbálja meg módosítani a keresési feltételeket, vagy törölje a szűrőket.',notAvailable:'Az ingatlanok jelenleg nem tölthetők be. A kapcsolatfelvétel továbbra is elérhető.',fallback:'További részletek hamarosan.'
  },
  en:{
    nav:{properties:'Properties',services:'Services',about:'About us',contact:'Contact',sell:'I want to sell'}, heroTitle:'Properties for sale and rent in Dabas and the surrounding area.',heroText:'Properties for sale and rent in Dabas and the surrounding area, with personal attention backed by a nationwide network.',searchTitle:'Search properties',deal:'For sale / For rent',type:'Property type',city:'City',minPrice:'Minimum price (HUF)',maxPrice:'Maximum price (HUF)',minArea:'Minimum floor area (m²)',maxArea:'Maximum floor area (m²)',minRooms:'Minimum number of rooms',qLabel:'Search by city, type or description',qPh:'e.g. garden, garage, plot, Dabas…',cityPh:'Start typing a city…',any:'Any',search:'Search properties',reset:'Clear filters',listingEyebrow:'Our properties',featured:'Featured properties',featuredSub:'A selection of featured properties currently published.',results:'Search results',resultSub:'Currently published properties matching your search.',servicesEyebrow:'Throughout the process',servicesTitle:'We do more than advertise.',servicesSub:'We also help with the key steps needed for a successful property transaction.',services:[['Sales','We support the process from presenting the property and handling suitable enquiries through to signing the contract.'],['Mortgage assistance','We help you navigate financing options and the necessary administration.'],['Legal support','We can also connect you with reliable legal support for the legal side of the transaction.'],['Energy certificate','We help arrange the energy performance certificate required for the sale.'],['Realistic market valuation','We help determine a realistic asking price based on the property and current market conditions.'],['Buying and property search','We help narrow down the options, arrange viewings and guide you through the purchase process.']],aboutEyebrow:'PÉTER-KOVÁCS ILDIKÓ · OWNER & MANAGING DIRECTOR',aboutTitle:'“For me, real estate brokerage is above all a profession built on trust.”',aboutParas:['I have been working in real estate sales for 18 years, and since 2012 I have been the owner and managing director of CDC Dabas Ingatlaniroda. Our office is one of the established real estate agencies in Dabas and its surrounding area, with a broad and continuously growing portfolio.','I have always enjoyed working with people, listening to them and helping them. I believe that selling or buying a property is not simply a business decision: it is often the closing of an important chapter in life or the beginning of something new. That is why, behind every assignment, I see the person first.','There is one thing I never compromise on in my work: FAIRNESS. I say honestly what I think about a property, its value or the possibilities of selling it – even when it is not necessarily what the client wants to hear. In the long term, only trust, honesty and conscientious work can be the foundation.','I always say that I have done my job well if, years later, a former client walks past my office, smiles, waves and says:','I still love this profession after 18 years, I enjoy working with people, and I approach every property entrusted to me with the same enthusiasm.','If you are selling, buying, or simply want to understand your options, please feel free to contact me!'],aboutQuote:'“She was the person who helped me sell my home or find the right one. I remember her with gratitude.”',contactEyebrow:'Contact',contactTitle:'Let’s talk about the property.',contactIntro:'If you have a question or are considering selling a property, contact us by phone or e-mail. We are happy to help with selecting a property, arranging viewings and the entire transaction process.',ownerRole:'owner & managing director',hours:'Mon–Fri 9:00–18:00 · Sat 9:00–12:00',call:'Call us',email:'Send an e-mail',why:'Why CDC Dabas?',whyItems:[['Local knowledge','We know Dabas and the local property market.'],['Personal attention','You are never just a customer number with us.'],['By your side throughout','From the search to the completed transaction.']],claim:'Your property. Our attention.',formEyebrow:'CONTACT US',formTitle:'Write to us!',formIntro:'Have a question about a property, or would you like us to contact you? Send us a message and we will get back to you soon.',name:'Name',namePh:'Your name',emailLabel:'E-mail address',emailPh:'email@example.com',phone:'Phone number',subject:'Property / subject',subjectPh:'e.g. property for sale, enquiry...',message:'Message',messagePh:'Briefly tell us how we can help...',consent:'I have read and accept the privacy notice.',send:'Send message',required:'Fields marked with an asterisk are required.',success:'Thank you for contacting us! Your message has been sent successfully. We will get back to you soon.',error:'The message could not be sent. Please try again later or call us.',privacyIntro:'<strong>Data controller:</strong> CDC Dabas Real Estate Agency / Péter-Kovács Ildikó. Registered/business address: 2370 Dabas, Bartók Béla út 47. Contact: <a href="mailto:ildi.kovacs@cdci.hu">ildi.kovacs@cdci.hu</a>, +36 70 977 7820.',privacyEyebrow:'Legal information',privacyTitle:'Privacy notice',legalEyebrow:'Legal details',legalTitle:'Legal notice',serviceProvider:'Service provider:',owner:'Owner & managing director:',business:'Business address:',email:'E-mail:',phoneLabel:'Phone:',registry:'Real estate agent register:',privacyText:['The personal data provided in an enquiry is processed solely to respond to the enquiry, establish contact regarding real estate brokerage and handle the client request. Where necessary, the data may be shared with service providers involved in handling the matter.','The legal basis for processing must be determined according to the content and purpose of the specific enquiry.','The data subject may request access to, rectification or deletion of personal data, restriction of processing and may exercise other rights provided by law. Requests can be submitted using the e-mail address above.'],about:'About us',close:'Close',home:'Home',property:'Properties',aboutProperty:'About the property',features:'Key property features',floorplan:'Floor plan',map:'Open map',interest:'I am interested in this property',details:'Property details',area:'Floor area',rooms:'Rooms',bathroom:'Bathrooms',lot:'Plot size',prev:'Previous page',next:'Next page',photo:'Photo',prevPhoto:'Previous photo',nextPhoto:'Next photo',loading:'Loading properties…',noResults:'No matching properties found.',changeFilters:'Try changing your search criteria or clear the filters.',notAvailable:'Properties are currently unavailable. You can still contact us.',fallback:'Further details coming soon.'
  },
  de:{
    nav:{properties:'Immobilien',services:'Leistungen',about:'Über uns',contact:'Kontakt',sell:'Ich möchte verkaufen'},heroTitle:'Immobilien zum Verkauf und zur Miete in Dabas und Umgebung.',heroText:'Immobilien zum Verkauf und zur Miete in Dabas und Umgebung – mit persönlicher Betreuung und dem Hintergrund eines landesweiten Netzwerks.',searchTitle:'Immobilien suchen',deal:'Kauf / Miete',type:'Immobilientyp',city:'Ort',minPrice:'Mindestpreis (HUF)',maxPrice:'Höchstpreis (HUF)',minArea:'Mindestfläche (m²)',maxArea:'Maximale Fläche (m²)',minRooms:'Mindestanzahl Zimmer',qLabel:'Suche nach Ort, Typ oder Beschreibung',qPh:'z. B. Garten, Garage, Grundstück, Dabas…',cityPh:'Ort eingeben…',any:'Alle',search:'Immobilien suchen',reset:'Filter löschen',listingEyebrow:'Unser Angebot',featured:'Ausgewählte Immobilien',featuredSub:'Eine Auswahl der aktuell veröffentlichten, ausgewählten Immobilien.',results:'Suchergebnisse',resultSub:'Aktuell veröffentlichte Immobilien passend zu Ihrer Suche.',servicesEyebrow:'Während des gesamten Prozesses',servicesTitle:'Wir inserieren nicht nur.',servicesSub:'Wir unterstützen Sie auch bei den wichtigen Schritten für einen erfolgreichen Immobilienverkauf oder -kauf.',services:[['Verkauf','Von der Präsentation der Immobilie über die Betreuung geeigneter Interessenten bis zum Vertragsabschluss begleiten wir den gesamten Prozess.'],['Finanzierungsberatung','Wir helfen Ihnen, sich bei Finanzierungsmöglichkeiten und den notwendigen Formalitäten zurechtzufinden.'],['Rechtliche Begleitung','Für die rechtliche Seite des Kaufvertrags vermitteln wir Ihnen auf Wunsch zuverlässige anwaltliche Unterstützung.'],['Energieausweis','Wir unterstützen Sie bei der Beschaffung des für den Verkauf erforderlichen Energieausweises.'],['Realistische Marktpreisermittlung','Auf Basis der Eigenschaften der Immobilie und der aktuellen Marktsituation helfen wir bei der Ermittlung eines realistischen Verkaufspreises.'],['Kauf und Immobiliensuche','Wir grenzen die Möglichkeiten ein, koordinieren Besichtigungen und begleiten Sie durch den gesamten Kaufprozess.']],aboutEyebrow:'PÉTER-KOVÁCS ILDIKÓ · INHABERIN & GESCHÄFTSFÜHRERIN',aboutTitle:'„Für mich ist Immobilienvermittlung vor allem ein Beruf, der auf Vertrauen basiert.“',aboutParas:['Seit 18 Jahren bin ich im Immobilienverkauf tätig, und seit 2012 bin ich Inhaberin und Geschäftsführerin des CDC Immobilienbüros in Dabas. Unser Büro gehört in Dabas und Umgebung zu den etablierten Immobilienbüros und verfügt über ein breites und kontinuierlich wachsendes Angebot.','Ich habe immer gerne mit Menschen gearbeitet, ihnen zugehört und geholfen. Ich bin überzeugt, dass der Verkauf oder Kauf einer Immobilie nicht nur eine geschäftliche Entscheidung ist: Oft geht damit ein wichtiger Lebensabschnitt zu Ende oder etwas Neues beginnt. Deshalb steht für mich hinter jedem Auftrag zuerst der Mensch.','Bei meiner Arbeit gibt es eine Sache, bei der ich keine Kompromisse mache: KORREKTHEIT. Ich sage ehrlich, was ich über eine Immobilie, ihren Wert oder die Möglichkeiten eines Verkaufs denke – auch wenn es nicht unbedingt das ist, was der Kunde hören möchte. Langfristig können nur Vertrauen, Ehrlichkeit und gewissenhafte Arbeit die Grundlage sein.','Ich sage immer: Ich habe meine Arbeit gut gemacht, wenn Jahre später ein früherer Kunde an meinem Büro vorbeigeht, lächelt, mir zuwinkt und sagt:','Auch nach 18 Jahren liebe ich diesen Beruf, arbeite gerne mit Menschen und widme mich jeder mir anvertrauten Immobilie mit derselben Begeisterung.','Wenn Sie verkaufen, kaufen oder einfach wissen möchten, welche Möglichkeiten Sie haben, kontaktieren Sie mich gerne!'],aboutQuote:'„Sie war diejenige, die mir geholfen hat, mein Zuhause zu verkaufen oder das richtige zu finden. Ich erinnere mich gerne an sie.“',contactEyebrow:'Kontakt',contactTitle:'Sprechen wir über die Immobilie.',contactIntro:'Wenn Sie Fragen haben oder eine Immobilie verkaufen möchten, erreichen Sie uns telefonisch oder per E-Mail. Wir unterstützen Sie gerne bei der Auswahl, Besichtigung und dem gesamten Kauf- bzw. Verkaufsprozess.',ownerRole:'Inhaberin & Geschäftsführerin',hours:'Mo–Fr 9:00–18:00 · Sa 9:00–12:00',call:'Anrufen',email:'E-Mail schreiben',why:'Warum CDC Dabas?',whyItems:[['Ortskenntnis','Wir kennen Dabas und den Immobilienmarkt der Region.'],['Persönliche Betreuung','Bei uns sind Sie keine Kundennummer.'],['Von Anfang bis Ende an Ihrer Seite','Von der Suche bis zum Abschluss.']],claim:'Ihre Immobilie. Unsere Aufmerksamkeit.',formEyebrow:'KONTAKT AUFNEHMEN',formTitle:'Schreiben Sie uns!',formIntro:'Haben Sie Fragen zu einer Immobilie oder möchten Sie, dass wir Sie kontaktieren? Senden Sie uns eine Nachricht – wir melden uns schnellstmöglich.',name:'Name',namePh:'Ihr Name',emailLabel:'E-Mail-Adresse',emailPh:'email@beispiel.de',phone:'Telefonnummer',subject:'Immobilie / Betreff',subjectPh:'z. B. Immobilie zum Verkauf, Anfrage...',message:'Nachricht',messagePh:'Beschreiben Sie kurz, wie wir Ihnen helfen können...',consent:'Ich habe die Datenschutzerklärung gelesen und akzeptiere sie.',send:'Nachricht senden',required:'Mit einem Sternchen gekennzeichnete Felder sind Pflichtfelder.',success:'Vielen Dank für Ihre Nachricht! Sie wurde erfolgreich gesendet. Wir melden uns in Kürze.',error:'Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut oder rufen Sie uns an.',privacyIntro:'<strong>Verantwortlicher:</strong> CDC Dabas Ingatlaniroda / Péter-Kovács Ildikó. Sitz/Geschäftssitz: 2370 Dabas, Bartók Béla út 47. Kontakt: <a href="mailto:ildi.kovacs@cdci.hu">ildi.kovacs@cdci.hu</a>, +36 70 977 7820.',privacyEyebrow:'Rechtliche Hinweise',privacyTitle:'Datenschutzerklärung',legalEyebrow:'Rechtliche Angaben',legalTitle:'Impressum',serviceProvider:'Dienstleister:',owner:'Inhaberin & Geschäftsführerin:',business:'Geschäftsanschrift:',email:'E-Mail:',phoneLabel:'Telefon:',registry:'Immobilienmaklerverzeichnis:',privacyText:['Die im Rahmen einer Anfrage angegebenen personenbezogenen Daten werden ausschließlich zur Beantwortung der Anfrage, zur Kontaktaufnahme im Zusammenhang mit der Immobilienvermittlung und zur Bearbeitung des Kundenanliegens verarbeitet. Soweit erforderlich, können Daten an an der Bearbeitung beteiligte Dienstleister weitergegeben werden.','Die Rechtsgrundlage der Verarbeitung ist anhand des Inhalts und Zwecks der jeweiligen Anfrage zu bestimmen.','Die betroffene Person kann Auskunft, Berichtigung oder Löschung ihrer personenbezogenen Daten sowie Einschränkung der Verarbeitung verlangen und weitere gesetzliche Rechte ausüben. Anfragen können an die oben genannte E-Mail-Adresse gerichtet werden.'],about:'Über uns',close:'Schließen',home:'Startseite',property:'Immobilien',aboutProperty:'Über die Immobilie',features:'Wichtige Merkmale',floorplan:'Grundriss',map:'Karte öffnen',interest:'Ich interessiere mich für diese Immobilie',details:'Details zur Immobilie',area:'Wohnfläche',rooms:'Zimmer',bathroom:'Badezimmer',lot:'Grundstück',prev:'Vorherige Seite',next:'Nächste Seite',photo:'Foto',prevPhoto:'Vorheriges Foto',nextPhoto:'Nächstes Foto',loading:'Immobilien werden geladen…',noResults:'Keine passenden Immobilien gefunden.',changeFilters:'Ändern Sie Ihre Suchkriterien oder löschen Sie die Filter.',notAvailable:'Die Immobilien können derzeit nicht geladen werden. Die Kontaktaufnahme ist weiterhin möglich.',fallback:'Weitere Details folgen in Kürze.'
  }
};
const T=()=>I18N[LANG]||I18N.hu;
const UI={
hu:{menu:'Menü',sort:'Rendezés',default:'Ajánlott sorrend',low:'Ár szerint növekvő',high:'Ár szerint csökkenő',area:'Alapterület szerint',recent:'Legújabban felvitt',more:'További szűrők',all:'Összes ingatlan',invalid:'A minimum nem lehet nagyobb a maximumnál. Kérjük, adjon meg érvényes, nem negatív értékeket.',noPhoto:'Nincs elérhető fotó',expand:'Fotó nagyítása',related:'Hasonló ingatlanok',perArea:'Ft/m²',interest:'Érdeklődés',sell:'Ingatlanértékesítési szándék',call:'Hívás',minPrice:'Minimum ár (millió Ft)',maxPrice:'Maximum ár (millió Ft)',consent:'Elolvastam és elfogadom az ',privacy:'adatkezelési tájékoztatót',retry:'Újrapróbálkozás',photosError:'A további fotók most nem érhetők el.',loading:'Fotók betöltése…',breadcrumb:'Morzsamenü',owner:'ügyvezető-tulajdonos',room:'szoba',untranslated:'A leírás magyar nyelven érhető el.'},
en:{menu:'Menu',sort:'Sort by',default:'Recommended',low:'Price: low to high',high:'Price: high to low',area:'Floor area: largest first',recent:'Recently added',more:'More filters',all:'All properties',invalid:'Please enter valid non-negative values; the minimum must not exceed the maximum.',noPhoto:'Photo unavailable',expand:'Enlarge photo',related:'Similar properties',perArea:'HUF/m²',interest:'Property enquiry',sell:'I would like to sell a property',call:'Call',minPrice:'Minimum price (million HUF)',maxPrice:'Maximum price (million HUF)',consent:'I have read and accept the ',privacy:'privacy policy',retry:'Try again',photosError:'Additional photos are currently unavailable.',loading:'Loading photos…',breadcrumb:'Breadcrumb',owner:'Managing owner',room:'rooms',untranslated:'The description is available in Hungarian.'},
de:{menu:'Menü',sort:'Sortieren',default:'Empfohlene Reihenfolge',low:'Preis aufsteigend',high:'Preis absteigend',area:'Wohnfläche absteigend',recent:'Zuletzt hinzugefügt',more:'Weitere Filter',all:'Alle Immobilien',invalid:'Bitte geben Sie gültige, nichtnegative Werte ein. Das Minimum darf das Maximum nicht überschreiten.',noPhoto:'Kein Foto verfügbar',expand:'Foto vergrößern',related:'Ähnliche Immobilien',perArea:'HUF/m²',interest:'Immobilienanfrage',sell:'Ich möchte eine Immobilie verkaufen',call:'Anrufen',minPrice:'Mindestpreis (Mio. HUF)',maxPrice:'Höchstpreis (Mio. HUF)',consent:'Ich habe die ',privacy:'Datenschutzerklärung',retry:'Erneut versuchen',photosError:'Weitere Fotos sind derzeit nicht verfügbar.',loading:'Fotos werden geladen…',breadcrumb:'Brotkrumennavigation',owner:'Geschäftsführende Inhaberin',room:'Zimmer',untranslated:'Die Beschreibung ist auf Ungarisch verfügbar.'}
}[LANG];
const FILTER_IDS=['deal','type','city','minPrice','maxPrice','minArea','maxArea','minRooms','q'];
let listURL='', returnFocus=null, detailRequest=0, photoState='', fullscreenPhoto=false;
const fmtNum=n=>new Intl.NumberFormat(LANG==='hu'?'hu-HU':LANG==='de'?'de-DE':'en-US',{maximumFractionDigits:2}).format(n);
function propertyName(p){return [typeLabel(p.type),p.city].filter(Boolean).join(' · ')||T().property;}
function photoMarkup(url,alt,attrs=''){return url?`<img src="${escapeHtml(safeUrl(url))}" alt="${escapeHtml(alt)}" ${attrs} onerror="this.hidden=true;this.parentElement.classList.add('photo-unavailable')">`:'';}
function sortResults(results){const key=document.getElementById('sortProperties').value;const value=(p,k)=>Number(p[k])||0;return [...results].sort((a,b)=>{if(key==='low'||key==='high')return (value(a,'price')===0)-(value(b,'price')===0)||(key==='low'?a.price-b.price:b.price-a.price);if(key==='area')return value(b,'area')-value(a,'area');if(key==='recent')return Number(b.isNew)-Number(a.isNew)||value(b,'ingatlanId')-value(a,'ingatlanId');if(!key&&!searchActive){const date=p=>Date.parse(p.createdAt)||0;return date(b)-date(a)||value(b,'ingatlanId')-value(a,'ingatlanId');}return 0;});}
function listPath(){return (langPrefix()||'')+'/';}
function persistSearch(){const q=new URLSearchParams();FILTER_IDS.forEach(id=>{const v=document.getElementById(id).value.trim();if(v)q.set(id,v)});const sort=document.getElementById('sortProperties').value;if(sort)q.set('sort',sort);if(searchActive)q.set('search','1');history.replaceState(null,'',listPath()+(q.size?'?'+q.toString():'')+(searchActive?'#ingatlanok':''));}
function activeFilters(){const box=document.getElementById('activeFilters');box.replaceChildren();if(!searchActive)return;FILTER_IDS.forEach(id=>{const field=document.getElementById(id);if(!field.value)return;const b=document.createElement('button');b.type='button';b.className='filter-chip';b.textContent=document.querySelector('label[for="'+id+'"]').textContent+': '+(field.tagName==='SELECT'?field.selectedOptions[0].textContent:field.value)+' ×';b.addEventListener('click',()=>{field.value='';filter(false)});box.append(b)});}
function contactJump(subject){const form=document.getElementById('cdc-contact-form');if(subject)document.getElementById('cdcContactSubject').value=subject;form.scrollIntoView({block:'start'});form.setAttribute('tabindex','-1');form.focus({preventScroll:true});}
function langPrefix(){return LANG==='hu'?'':`/${LANG}`;}
function localizedPath(path){
  let clean=String(path||'/');
  clean=clean.replace(/^\/(en|de)(?=\/|$)/i,'')||'/';
  if(LANG==='hu')return clean;
  return `${langPrefix()}${clean.startsWith('/')?clean:`/${clean}`}`;
}
function switchLanguage(next){
  if(!I18N[next]||next===LANG)return;
  let path=String(location.pathname||'/').replace(/^\/(en|de)(?=\/|$)/i,'')||'/';
  const target=next==='hu'?path:`/${next}${path.startsWith('/')?path:`/${path}`}`;
  location.href=target+(location.search||'')+(location.hash||'');
}
function propertyDescription(p){
  if(LANG==='en')return p.descriptionEn||p.description||T().fallback;
  if(LANG==='de')return p.descriptionDe||p.description||T().fallback;
  return p.description||T().fallback;
}
function rentSuffix(){return LANG==='en'?'/month':LANG==='de'?'/Monat':'/hó';}
function dealLabel(v){if(LANG==='en')return v==='Eladó'?'For sale':v==='Kiadó'?'For rent':v;if(LANG==='de')return v==='Eladó'?'Zu verkaufen':v==='Kiadó'?'Zu vermieten':v;return v;}
function typeLabel(v){const m={
  en:{'Családi ház':'Family house','Lakás':'Apartment','Iroda':'Office','Telek':'Plot','Üzlethelyiség':'Commercial unit','Egyéb':'Other','Tégla lakás':'Brick-built apartment','Panel lakás':'Panel apartment','Ikerház':'Semi-detached house','Ipari terület':'Industrial area','Sorház':'Terraced house','Ipari telephely':'Industrial site','Raktár':'Warehouse','Tanya':'Farmhouse','Mezőgazdasági terület':'Agricultural land'},
  de:{'Családi ház':'Einfamilienhaus','Lakás':'Wohnung','Iroda':'Büro','Telek':'Grundstück','Üzlethelyiség':'Geschäftsräume','Egyéb':'Sonstige','Tégla lakás':'Massivbauwohnung','Panel lakás':'Plattenbauwohnung','Ikerház':'Doppelhaushälfte','Ipari terület':'Industriefläche','Sorház':'Reihenhaus','Ipari telephely':'Industriebetrieb','Raktár':'Lagerhalle','Tanya':'Bauernhof','Mezőgazdasági terület':'Landwirtschaftliche Fläche'}
}; return LANG==='hu'?v:(m[LANG]?.[v]||v);}
function applyLanguage(){
  document.documentElement.lang=LANG;
  const t=T();
  const nav=document.querySelector('.links'); if(nav){const a=nav.querySelectorAll('a'); if(a[0])a[0].textContent=t.nav.properties;if(a[1])a[1].textContent=t.nav.services;if(a[2])a[2].textContent=t.nav.about;if(a[3])a[3].textContent=t.nav.contact;}
  const logo=document.querySelector('.logo');if(logo)logo.href=langPrefix()||'/'; const navbtn=document.querySelector('.navbtn');if(navbtn)navbtn.textContent=t.nav.sell;
  const h1=document.querySelector('.hero h1');if(h1)h1.textContent=t.heroTitle;const hp=document.querySelector('.hero p');if(hp)hp.textContent=t.heroText;
  const actions=document.querySelectorAll('.hero .actions .btn');if(actions[0])actions[0].textContent=t.search;if(actions[1])actions[1].textContent=LANG==='hu'?'Beszéljünk':LANG==='en'?'Let’s talk':'Sprechen wir';
  const sh=document.querySelector('.search h2');if(sh)sh.textContent=t.searchTitle;
  const labels=document.querySelectorAll('.search .field label');const vals=[t.deal,t.type,t.city,UI.minPrice,UI.maxPrice,t.minArea,t.maxArea,t.minRooms,t.qLabel];labels.forEach((el,i)=>{if(vals[i])el.textContent=vals[i]});
  const city=document.getElementById('city');if(city)city.placeholder=t.cityPh;const q=document.getElementById('q');if(q)q.placeholder=t.qPh;
  const sa=document.querySelectorAll('.search-actions .btn');if(sa[0])sa[0].textContent=t.search;if(sa[1])sa[1].textContent=t.reset;
  const le=document.querySelector('#ingatlanok .eyebrow');if(le)le.textContent=t.listingEyebrow;const rt=document.getElementById('resultsTitle');if(rt&&!searchActive)rt.textContent=t.featured;const rs=document.getElementById('resultsSubtitle');if(rs&&!searchActive)rs.textContent=t.featuredSub;
  const ssec=document.querySelector('#szolgaltatasok .head');if(ssec)ssec.innerHTML=`<div class="eyebrow" style="color:var(--gold)">${t.servicesEyebrow}</div><h2>${t.servicesTitle}</h2><div class="muted">${t.servicesSub}</div>`;
  const services=document.querySelectorAll('#szolgaltatasok .service');t.services.forEach((x,i)=>{if(services[i]){services[i].querySelector('h3').textContent=x[0];services[i].querySelector('p').textContent=x[1];}});
  const about=document.querySelector('#rolunk .profile-copy');if(about){const firstStrong=LANG==='hu'?'18 éve foglalkozom ingatlanértékesítéssel, 2012 óta pedig a dabasi CDC Ingatlaniroda tulajdonosa és vezetője vagyok.':t.aboutParas[0];const rest=LANG==='hu'?[
    'Mindig szerettem emberekkel foglalkozni, meghallgatni őket és segíteni. Hiszem, hogy egy ingatlan eladása vagy megvásárlása nem csupán üzleti döntés: sokszor egy fontos életszakasz lezárása vagy éppen valami új kezdete. Ezért számomra minden megbízás mögött elsősorban <strong>az ember áll.</strong>',
    'A munkámban van egy dolog, amiből soha nem engedek: a <strong>KORREKTSÉG.</strong> Őszintén elmondom, amit egy ingatlanról, annak értékéről vagy az értékesítés lehetőségeiről gondolok – akkor is, ha nem feltétlenül azt mondom, amit az ügyfél hallani szeretne. Hosszú távon csak bizalomra, őszinteségre és tisztességes munkára lehet építeni.',
    'Mindig azt mondom, akkor végeztem jól a munkámat, ha évekkel később egy korábbi ügyfelem elsétál az irodám előtt, mosolyogva beinteget, és azt mondja:',
    '18 év után is szeretem ezt a szakmát, szeretem az embereket, és ugyanolyan lelkesedéssel dolgozom minden rám bízott ingatlanon.',
    'Ha eladna, vásárolna, vagy egyszerűen csak szeretné tudni, milyen lehetőségei vannak, keressen bizalommal!'] : t.aboutParas.slice(1);
    about.innerHTML=`<div class="eyebrow" style="color:var(--gold)">${t.aboutEyebrow}</div><h2>${t.aboutTitle}</h2><p><strong>${firstStrong}</strong>${LANG==='hu'?' Irodánk Dabas és vonzáskörzetének egyik meghatározó ingatlanirodája, széles és folyamatosan bővülő ingatlankínálattal.':''}</p><p>${rest[0]||''}</p><p>${rest[1]||''}</p><p>${rest[2]||''}</p><blockquote>${t.aboutQuote}</blockquote><p>${rest[3]||''}</p><p><strong>${rest[4]||''}</strong></p><p class="profile-signature"><strong>Péter-Kovács Ildikó</strong><br>CDC Dabas Ingatlaniroda</p>`;}
  const cb=document.querySelector('#kapcsolat .contactbox');if(cb){cb.querySelector('.eyebrow').textContent=t.contactEyebrow;cb.querySelector('h2').textContent=t.contactTitle;cb.querySelector('.contact-intro').textContent=t.contactIntro;cb.querySelector('.contact-details p:last-child').textContent='🕘 '+t.hours;cb.querySelector('.contact-actions .gold').textContent='📞 '+t.call;cb.querySelector('.contact-actions .light').textContent='✉ '+t.email;}
  const cw=document.querySelector('#kapcsolat .contact-why');if(cw){cw.querySelector('.eyebrow').textContent=t.why;cw.querySelectorAll('.why-items > div').forEach((el,i)=>{if(t.whyItems[i]){el.querySelector('strong').textContent=t.whyItems[i][0];el.querySelector('span:last-child').textContent=t.whyItems[i][1];}});cw.querySelector('.why-claim').textContent=t.claim;}
  const form=document.getElementById('cdc-contact-form');if(form){form.querySelector('.cdc-contact-form-eyebrow').textContent=t.formEyebrow;form.querySelector('h2').textContent=t.formTitle;form.querySelector('.cdc-contact-form-heading p').textContent=t.formIntro;form.querySelector('label[for="cdcContactName"]').firstChild.textContent=t.name+' ';form.querySelector('#cdcContactName').placeholder=t.namePh;form.querySelector('label[for="cdcContactEmail"]').firstChild.textContent=t.emailLabel+' ';if(t.emailPh)form.querySelector('#cdcContactEmail').placeholder=t.emailPh;form.querySelector('label[for="cdcContactPhone"]').textContent=t.phone;form.querySelector('label[for="cdcContactSubject"]').textContent=t.subject;form.querySelector('#cdcContactSubject').placeholder=t.subjectPh;form.querySelector('label[for="cdcContactMessage"]').firstChild.textContent=t.message+' ';form.querySelector('#cdcContactMessage').placeholder=t.messagePh;form.querySelector('.cdc-contact-consent span').textContent=t.consent;form.querySelector('.cdc-contact-submit').innerHTML=t.send+' <span aria-hidden="true">→</span>';form.querySelector('.cdc-contact-note').textContent=t.required;}
  const pr=document.querySelector('#adatvedelem .head');if(pr){pr.querySelector('.eyebrow').textContent=t.privacyEyebrow;pr.querySelector('h2').textContent=t.privacyTitle;const ps=pr.querySelectorAll('.legal p');if(ps[0]&&t.privacyIntro)ps[0].innerHTML=t.privacyIntro;t.privacyText.forEach((x,i)=>{if(ps[i+1])ps[i+1].textContent=x;});}
  const lj=document.querySelector('#jogi .head');if(lj){lj.querySelector('.eyebrow').textContent=t.legalEyebrow;lj.querySelector('h2').textContent=t.legalTitle;const ps=lj.querySelectorAll('.legal p');const labels=[t.serviceProvider,t.owner,t.business,t.email,t.phoneLabel,t.registry];ps.forEach((p,i)=>{if(labels[i]){const strong=p.querySelector('strong');if(strong)strong.textContent=labels[i];}});}
  const footer=document.querySelector('.footer');if(footer)footer.innerHTML=`<div>© 2026 CDC Dabas Ingatlaniroda · <a href="#adatvedelem">${t.privacyTitle}</a> · <a href="#jogi">${t.legalTitle}</a><span class="footer-social"> · <a href="https://www.facebook.com/share/19k3GC5SF7/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">Facebook</a> · <a href="https://www.instagram.com/cdc.dabas.ingatlaniroda?stkn=eDBkNmY0Zml6ZjR5&utm_source=qr" target="_blank" rel="noopener noreferrer">Instagram</a></span></div>`;
  document.querySelectorAll('.lang-switch button').forEach(b=>{b.classList.toggle('active',b.dataset.lang===LANG);b.setAttribute('aria-pressed',String(b.dataset.lang===LANG));});
  document.querySelector('.modalclose').setAttribute('aria-label',t.close);
  document.getElementById('mobileMenu').textContent=UI.menu;
  document.getElementById('moreFiltersLabel').textContent=UI.more;
  document.getElementById('sortLabel').textContent=UI.sort;
  const sort=document.getElementById('sortProperties');const previous=sort.value;
  sort.replaceChildren(...[['',UI.default],['low',UI.low],['high',UI.high],['area',UI.area],['recent',UI.recent]].map(([v,n])=>new Option(n,v)));sort.value=previous||'';
  document.getElementById('allProperties').textContent=UI.all;
  document.querySelector('.navbtn').setAttribute('href','#cdc-contact-form');
  document.querySelector('.mobile-call').textContent=UI.call;
  document.querySelector('.mobile-interest').textContent=UI.interest;
  ['minPrice','maxPrice'].forEach(id=>document.getElementById(id).placeholder=LANG==='en'?'e.g. 49.9':LANG==='de'?'z.B. 49,9':'pl. 49,9');
  const consent=document.querySelector('.cdc-contact-consent span');consent.replaceChildren(document.createTextNode(UI.consent));const privacy=document.createElement('a');privacy.href='#adatvedelem';privacy.textContent=UI.privacy;consent.append(privacy,document.createTextNode(LANG==='de'?' gelesen und akzeptiere sie.':'.'));
  const owner=document.querySelector('#kapcsolat .contactbox h3 + p strong');if(owner)owner.textContent=UI.owner;
  document.querySelectorAll('.service .icon').forEach(el=>el.setAttribute('aria-hidden','true'));
  document.querySelectorAll('.field label').forEach(el=>{if(el.htmlFor==='city')document.getElementById('city').setAttribute('aria-label',el.textContent);});
  if(LANG==='hu'){const items=document.querySelectorAll('.why-items > div');if(items[1])items[1].querySelector('span:last-child').textContent='Nálunk Ön nem egy ügyfélszám.';if(items[2])items[2].querySelector('strong').textContent='Végig Ön mellett vagyunk';}
  updateHomeSeo();
}
function updateHomeSeo(){
  if(location.pathname.match(/\/ingatlan\//i))return;
  const t=T();const data={hu:{title:'CDC Dabas Ingatlaniroda | Eladó és kiadó ingatlanok Dabas és környékén',desc:'CDC Dabas Ingatlaniroda – eladó és kiadó ingatlanok Dabas és környékén. Házak, lakások, telkek és egyéb ingatlanok személyes ügyintézéssel.'},en:{title:'CDC Dabas Real Estate | Properties for sale and rent in Dabas',desc:'CDC Dabas Real Estate – properties for sale and rent in Dabas and the surrounding area, with personal service.'},de:{title:'CDC Dabas Immobilien | Immobilien zum Verkauf und zur Miete in Dabas',desc:'CDC Dabas Immobilien – Immobilien zum Verkauf und zur Miete in Dabas und Umgebung, mit persönlicher Betreuung.'}}[LANG];
  document.title=data.title;const base='https://www.dabasingatlan.hu';const url=base+(LANG==='hu'?'':`/${LANG}/`);const set=(sel,attr,val)=>{let e=document.querySelector(sel);if(!e){e=document.createElement('meta');e.setAttribute(attr[0],attr[1]);document.head.appendChild(e);}e.content=val;};set('meta[name="description"]',['name','description'],data.desc);set('meta[property="og:title"]',['property','og:title'],data.title);set('meta[property="og:description"]',['property','og:description'],data.desc);set('meta[property="og:url"]',['property','og:url'],url);set('meta[name="twitter:title"]',['name','twitter:title'],data.title);set('meta[name="twitter:description"]',['name','twitter:description'],data.desc);let c=document.querySelector('link[rel="canonical"]');if(!c){c=document.createElement('link');c.rel='canonical';document.head.appendChild(c);}c.href=url;
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(e=>e.remove());[['hu','/'],['en','/en/'],['de','/de/'],['x-default','/']].forEach(([l,p])=>{const e=document.createElement('link');e.rel='alternate';e.hreflang=l;e.href=base+p;document.head.appendChild(e);});
}

document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('.lang-switch button').forEach(b=>b.addEventListener('click',()=>switchLanguage(b.dataset.lang)));applyLanguage();});

const ALL_PROPERTY_TYPES=['Családi ház','Lakás','Iroda','Telek','Üzlethelyiség','Egyéb','Tégla lakás','Panel lakás','Ikerház','Ipari terület','Sorház','Ipari telephely','Raktár','Tanya','Mezőgazdasági terület'];
function uniqueSorted(values){return [...new Set(values.filter(Boolean).map(v=>String(v).trim()))].sort((a,b)=>a.localeCompare(b,"hu"));}
function fillSearchOptions(){
  const deals=uniqueSorted(P.map(p=>p.deal));
  const types=ALL_PROPERTY_TYPES;
  const cities=uniqueSorted(P.map(p=>p.city));
  const rooms=[...new Set(P.map(p=>Number(p.rooms||0)).filter(n=>n>0))].sort((a,b)=>a-b);
  document.getElementById("deal").innerHTML=`<option value="">${T().any}</option>`+deals.map(v=>`<option value="${escapeHtml(v)}">${escapeHtml(dealLabel(v))}</option>`).join("");
  document.getElementById("type").innerHTML=`<option value="">${T().any}</option>`+types.map(v=>`<option value="${escapeHtml(v)}">${escapeHtml(typeLabel(v))}</option>`).join("");
  window.cityOptions=cities;
  document.getElementById("minRooms").innerHTML=`<option value="">${T().any}</option>`+rooms.map(v=>`<option value="${v}">${v}+ ${T().rooms.toLowerCase()}</option>`).join("");
}

function updateCitySuggestions(){
  const input=document.getElementById("city");
  const box=document.getElementById("citySuggestions");
  const value=norm(input.value);
  if(!value){box.innerHTML="";box.style.display="none";return;}
  const matches=(window.cityOptions||[]).filter(city=>norm(city).includes(value)).slice(0,10);
  if(!matches.length){box.innerHTML="";box.style.display="none";return;}
  box.innerHTML=matches.map(city=>`<button type="button" class="city-suggestion" role="option" data-city="${escapeHtml(city)}">${escapeHtml(city)}</button>`).join("");
  box.style.display="block";
}
function chooseCity(city){
  document.getElementById("city").value=city;
  const box=document.getElementById("citySuggestions");
  box.innerHTML="";box.style.display="none";
}
function render(x=P, page=1){
  currentResults=x;
  x=sortResults(x);
  activeFilters();
  const cards=document.getElementById("cards");
  const pagination=document.getElementById("pagination");
  const totalPages=Math.max(1,Math.ceil(x.length/PAGE_SIZE));
  currentPage=Math.min(Math.max(1,page),totalPages);
  if(!x.length){
    cards.innerHTML=`<div class="muted" style="grid-column:1/-1;padding:20px 0"><strong>${T().noResults}</strong><br>${T().changeFilters}</div>`;
    if(pagination) pagination.innerHTML='';
    return;
  }
  const start=(currentPage-1)*PAGE_SIZE;
  const visible=x.slice(start,start+PAGE_SIZE);
  cards.innerHTML=visible.map(p=>{
    const badges=[];
    if(p.isNew) badges.push(`<span class="badge new">${LANG==='en'?'NEW':LANG==='de'?'NEU':'ÚJ'}</span>`);
    if(p.exclusive) badges.push(`<span class="badge exclusive">${LANG==='en'?'EXCLUSIVE':LANG==='de'?'EXKLUSIV':'KIZÁRÓLAGOS'}</span>`);
    if(!badges.length) badges.push(`<span class="badge">${escapeHtml(dealLabel(p.deal||"Eladó"))}</span>`);
    if(!badges.some(s=>s.includes('badge">'))) badges.unshift(`<span class="badge deal">${escapeHtml(dealLabel(p.deal||"Eladó"))}</span>`);
    return `<article class="card"><a class="card-link" href="${propertyPath(p)}" data-property-id="${escapeHtml(p.id)}"><div class="photo ${p.photo?'':'photo-unavailable'}"><span class="photo-fallback" aria-hidden="${p.photo?'true':'false'}">${UI.noPhoto}</span>${photoMarkup(p.photo,propertyName(p),'loading="lazy" decoding="async" width="600" height="400"')}<div class="badge-row">${badges.join("")}</div></div><div class="body"><h3>${escapeHtml(propertyName(p))}</h3><div class="price">${F(p.price)}${p.deal==="Kiadó"?rentSuffix():""}</div><div class="meta">${p.area?`<span>${fmtNum(p.area)} m²</span>`:""}${p.lot?`<span>${fmtNum(p.lot)} m² ${LANG==='en'?'plot':LANG==='de'?'Grundstück':'telek'}</span>`:""}${p.rooms?`<span>${p.rooms} ${UI.room}</span>`:""}</div><span class="details">${T().details}</span></div></a></article>`;
  }).join("");
  if(pagination){
    if(totalPages<=1){ pagination.innerHTML=''; return; }
    let html=`<button class="page-btn" ${currentPage===1?'disabled':''} onclick="goPage(${currentPage-1})" aria-label="${T().prev}">‹</button>`;
    const maxButtons=7;
    let first=1,last=totalPages;
    if(totalPages>maxButtons){
      first=Math.max(1,currentPage-3); last=Math.min(totalPages,first+maxButtons-1);
      if(last-first<maxButtons-1) first=Math.max(1,last-maxButtons+1);
    }
    if(first>1) html+=`<button class="page-btn" onclick="goPage(1)">1</button>${first>2?'<span class="page-info">…</span>':''}`;
    for(let i=first;i<=last;i++) html+=`<button class="page-btn ${i===currentPage?'active':''}" onclick="goPage(${i})" aria-current="${i===currentPage?'page':'false'}">${i}</button>`;
    if(last<totalPages) html+=`${last<totalPages-1?'<span class="page-info">…</span>':''}<button class="page-btn" onclick="goPage(${totalPages})">${totalPages}</button>`;
    html+=`<button class="page-btn" ${currentPage===totalPages?'disabled':''} onclick="goPage(${currentPage+1})" aria-label="${T().next}">›</button>`;
    pagination.innerHTML=html;
  }
}
document.getElementById("city").addEventListener("input",updateCitySuggestions);
document.getElementById("city").addEventListener("focus",updateCitySuggestions);
document.getElementById("citySuggestions").addEventListener("click",e=>{
  const btn=e.target.closest("[data-city]");
  if(btn) chooseCity(btn.getAttribute("data-city"));
});
document.addEventListener("click",e=>{
  if(!e.target.closest(".city-autocomplete")){
    const box=document.getElementById("citySuggestions");
    if(box){box.style.display="none";}
  }
});

document.getElementById("cards").addEventListener("click",e=>{
  const link=e.target.closest("[data-property-id]");
  if(!link)return;
  // A valódi href megmarad a Google és a megnyitás új lapon számára.
  // Normál kattintásnál továbbra is a meglévő modal nyílik meg.
  if(e.defaultPrevented || e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target==="_blank")return;
  e.preventDefault();
  const id=link.getAttribute("data-property-id");
  openMById(id);
});

function goPage(page){
  render(currentResults,page);
  document.getElementById("ingatlanok").scrollIntoView({behavior:"smooth",block:"start"});
}

function filter(scroll=true,save=true){
  const d=document.getElementById("deal").value;
  const t=document.getElementById("type").value;
  const city=norm(document.getElementById("city").value);
  const q=norm(document.getElementById("q").value);
  const minPrice=Number(document.getElementById("minPrice").value||0)*1e6;
  const maxPrice=Number(document.getElementById("maxPrice").value||0)*1e6;
  const minArea=Number(document.getElementById("minArea").value||0);
  const maxArea=Number(document.getElementById("maxArea").value||0);
  const minRooms=Number(document.getElementById("minRooms").value||0);
  const err=document.getElementById('searchError');
  if(['minPrice','maxPrice','minArea','maxArea'].some(id=>!document.getElementById(id).checkValidity())||(maxPrice&&minPrice>maxPrice)||(maxArea&&minArea>maxArea)){err.textContent=UI.invalid;return;}
  err.textContent='';
  const results=P.filter(p=>{
    const hay=norm(`${p.city} ${p.type} ${p.description} ${p.descriptionEn||""} ${p.descriptionDe||""}`);
    return (!d||p.deal===d)&&(!t||p.type===t)&&(!city||norm(p.city).includes(city))&&(!q||hay.includes(q))&&(!minPrice||p.price>=minPrice)&&(!maxPrice||p.price<=maxPrice)&&(!minArea||p.area>=minArea)&&(!maxArea||(p.area>0&&p.area<=maxArea))&&(!minRooms||Number(p.rooms||0)>=minRooms);
  });
  searchActive=true;
  currentPage=1;
  document.getElementById("resultsTitle").textContent=T().results;
  document.getElementById("resultsSubtitle").textContent=LANG==='en'?`${results.length} published properties match your search.`:LANG==='de'?`${results.length} veröffentlichte Immobilien entsprechen Ihrer Suche.`:`${results.length} közzétett ingatlan felel meg a megadott feltételeknek.`;
  render(results,1);
  if(save)persistSearch();
  if(scroll)document.getElementById("ingatlanok").scrollIntoView({behavior:"smooth",block:"start"});
}
function resetSearch(){
  ["city","minPrice","maxPrice","minArea","maxArea","q"].forEach(id=>document.getElementById(id).value="");
  const cityBox=document.getElementById("citySuggestions"); if(cityBox){cityBox.innerHTML="";cityBox.style.display="none";}
  ["deal","type","minRooms"].forEach(id=>document.getElementById(id).value="");
  searchActive=false;
  document.getElementById("searchError").textContent="";
  document.getElementById("sortProperties").value="";
  currentPage=1;
  document.getElementById("resultsTitle").textContent=T().featured;
  document.getElementById("resultsSubtitle").textContent=T().featuredSub;
  render(P.filter(p=>p.featured),1);
  persistSearch();
}
function getVisitorId(){
  const key="cdc_dabas_visitor_id";
  try{
    let id=localStorage.getItem(key);
    if(!id){
      id=(crypto&&crypto.randomUUID)?crypto.randomUUID():`v_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(key,id);
    }
    return id;
  }catch(_){
    return null;
  }
}
async function trackPropertyView(propertyId){
  const uniqueKey=`cdc_dabas_unique_view_${propertyId}`;
  let isUnique=false;
  try{isUnique=localStorage.getItem(uniqueKey)!=="1";}catch(_){}
  try{
    const r=await fetch('/api/view',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:propertyId,unique:isUnique,visitorId:getVisitorId()})});
    if(r.ok&&isUnique){try{localStorage.setItem(uniqueKey,"1");}catch(_){}}
  }catch(err){console.error('Megtekintés számlálási hiba:',err);}
}
function slugify(value){
  return String(value||"")
    .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .toLowerCase().replace(/&/g," es ").replace(/[^a-z0-9]+/g,"-")
    .replace(/^-+|-+$/g,"").replace(/-+/g,"-");
}
function propertySlug(p){
  const code=slugify(p.code||p.ingatlanId||p.id);
  const type=slugify(p.type||"");
  const city=slugify(p.city||"");
  const title=slugify(p.title||"");
  const descriptive=(type && city) ? `${type}-${city}` : (title||city||type||"ingatlan");
  return `${code}-${descriptive}`.replace(/-+/g,"-");
}
function propertyPath(p){
  return `${langPrefix()}/ingatlan/${encodeURIComponent(propertySlug(p))}`;
}
function updateSeoForProperty(p){
  const base="https://www.dabasingatlan.hu/";
  const url=`${base.slice(0,-1)}${propertyPath(p)}`;
  const seoType=p.type||p.title||"Ingatlan";
  const seoCity=p.city||"Dabas és környéke";
  const title=`${p.deal||"Ingatlan"} ${seoType} ${seoCity} | CDC Dabas Ingatlaniroda`;
  const desc=(propertyDescription(p)||`${p.city||"Dabas és környéke"} – ${p.type||"ingatlan"}.`).replace(/\s+/g," ").trim().slice(0,155);
  document.title=(LANG==='en'?`${dealLabel(p.deal||"Property")} ${typeLabel(seoType)} ${seoCity} | CDC Dabas Real Estate`:LANG==='de'?`${dealLabel(p.deal||"Immobilie")} ${typeLabel(seoType)} ${seoCity} | CDC Dabas Immobilien`:title);
  const setMeta=(selector,attr,value)=>{let el=document.querySelector(selector);if(!el){el=document.createElement("meta");el.setAttribute(attr[0],attr[1]);document.head.appendChild(el);}el.content=value;};
  setMeta('meta[name="description"]',['name','description'],desc);
  setMeta('meta[property="og:title"]',['property','og:title'],title);
  setMeta('meta[property="og:description"]',['property','og:description'],desc);
  setMeta('meta[property="og:url"]',['property','og:url'],url);
  setMeta('meta[property="og:image"]',['property','og:image'],p.photo?`${base}ingatlan-kepek/${encodeURIComponent(propertySlug(p))}.jpg`:`${base}icon-512.png`);
  setMeta('meta[name="twitter:title"]',['name','twitter:title'],title);
  setMeta('meta[name="twitter:description"]',['name','twitter:description'],desc);
  setMeta('meta[name="twitter:image"]',['name','twitter:image'],p.photo?`${base}ingatlan-kepek/${encodeURIComponent(propertySlug(p))}.jpg`:`${base}icon-512.png`);
  let canonical=document.querySelector('link[rel="canonical"]'); if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.appendChild(canonical);} canonical.href=url;
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(e=>e.remove());[['hu',`${base}${propertyPath(p).replace(/^\/(en|de)/,'')}`],['en',`${base}/en/ingatlan/${encodeURIComponent(propertySlug(p))}`],['de',`${base}/de/ingatlan/${encodeURIComponent(propertySlug(p))}`],['x-default',`${base}/ingatlan/${encodeURIComponent(propertySlug(p))}`]].forEach(([l,u])=>{const e=document.createElement('link');e.rel='alternate';e.hreflang=l;e.href=u;document.head.appendChild(e);});
  let schema=document.getElementById("propertySchema"); if(!schema){schema=document.createElement("script");schema.type="application/ld+json";schema.id="propertySchema";document.head.appendChild(schema);}
  const listingSchema={"@context":"https://schema.org","@type":"RealEstateListing","@id":`${url}#listing`,"name":title,"url":url,"description":desc,"image":p.photos||[],"mainEntityOfPage":{"@type":"WebPage","@id":url},"offers":{"@type":"Offer","price":p.price||0,"priceCurrency":"HUF","availability":"https://schema.org/InStock"},"address":{"@type":"PostalAddress","addressLocality":p.city||"Dabas","addressCountry":"HU"}};
  if(p.deal==="Kiadó"){listingSchema.offers.priceSpecification={"@type":"UnitPriceSpecification","price":p.price||0,"priceCurrency":"HUF","unitCode":"MON"};}
  const breadcrumbName=`${p.deal||"Ingatlan"} ${seoType} ${seoCity}`.replace(/\s+/g," ").trim();
  const breadcrumbSchema={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":T().home,"item":`${base}${langPrefix()||"/"}`},{"@type":"ListItem","position":2,"name":T().property,"item":`${base}${langPrefix()||"/"}#ingatlanok`},{"@type":"ListItem","position":3,"name":breadcrumbName,"item":url}]};
  schema.textContent=JSON.stringify({"@context":"https://schema.org","@graph":[listingSchema,breadcrumbSchema]});
}
function resetSeo(){
  document.title=I18N[LANG].heroTitle+" | CDC Dabas";
  const base="https://www.dabasingatlan.hu/";
  const setMeta=(selector,attr,value)=>{let el=document.querySelector(selector);if(!el){el=document.createElement("meta");el.setAttribute(attr[0],attr[1]);document.head.appendChild(el);}el.content=value;};
  setMeta('meta[name="description"]',['name','description'],"CDC Dabas Ingatlaniroda – eladó és kiadó ingatlanok Dabas és környékén. Házak, lakások, telkek és egyéb ingatlanok személyes ügyintézéssel.");
  ["og:title","og:description","og:url","og:image"].forEach((prop,i)=>{const vals=["CDC Dabas Ingatlaniroda | Eladó és kiadó ingatlanok","Eladó és kiadó ingatlanok Dabas és környékén, személyes figyelemmel.",base,`${base}icon-512.png`];setMeta(`meta[property="${prop}"]`,['property',prop],vals[i]);});
  let canonical=document.querySelector('link[rel="canonical"]');if(!canonical){canonical=document.createElement("link");canonical.rel="canonical";document.head.appendChild(canonical);} canonical.href=base;
  const schema=document.getElementById("propertySchema");if(schema)schema.remove();
  updateHomeSeo();
}
async function openMById(id,fromHistory=false){
  const p=P.find(x=>String(x.id)===String(id));if(!p)return;
  const modal=document.getElementById("modal"),wasOpen=modal.classList.contains('open');
  if(!wasOpen){returnFocus=document.activeElement;listURL=location.pathname.includes('/ingatlan/')?listPath():location.pathname+location.search+location.hash;}
  const token=++detailRequest;
  currentDetail={...p};currentPhoto=0;fullscreenPhoto=false;photoState=UI.loading;
  modal.classList.add('open');document.body.style.overflow='hidden';setBackgroundInert(true);
  renderDetail();updateSeoForProperty(currentDetail);
  modal.querySelector('.modalbox').scrollTop=0;modal.querySelector('.modalclose').focus({preventScroll:true});
  if(!fromHistory){history[wasOpen?'replaceState':'pushState']({propertyId:p.id,cdcModal:true,listURL},"",propertyPath(p));}
  trackPropertyView(p.id);
  try{
    const r=await fetch('/api/properties?id='+encodeURIComponent(p.id));if(!r.ok)throw Error('photos');
    const data=await r.json();if(token!==detailRequest)return;
    const d=data.property;if(!d)throw Error('photos');
    currentDetail={...p,...d};photoState=d.mediaIncomplete?UI.photosError:'';renderDetail();updateSeoForProperty(currentDetail);
  }catch(e){if(token===detailRequest){photoState=UI.photosError;renderDetail();}}
}
function setBackgroundInert(value){[...document.body.children].forEach(e=>{if(!['SCRIPT','STYLE','LINK'].includes(e.tagName)&&e.id!=='modal')e.inert=value;});}
function unitPrice(p){const a=p.area||p.lot;if(p.deal!=='Eladó'||!a||!p.price)return '';return fmtNum(Math.round(p.price/a))+' '+UI.perArea;}
function detailStats(p){
  const items=[[p.area?fmtNum(p.area)+' m²':'',T().area],[p.rooms?fmtNum(p.rooms)+' '+UI.room:'',T().rooms],[p.bathrooms?fmtNum(p.bathrooms):'',T().bathroom],[p.lot?fmtNum(p.lot)+' m²':'',T().lot]].filter(x=>x[0]);
  return items.length?`<div class="detail-stats">${items.map(x=>`<div class="stat"><span>${x[1]}</span><strong>${escapeHtml(x[0])}</strong></div>`).join("")}</div>`:'';
}
function detailSpecs(p){
  const labelMap={
    hu:{"Ingatlan állapota":"Ingatlan állapota","Építés éve":"Építés éve","Komfort":"Komfort","Emelet":"Emelet","Épület szintjei":"Épület szintjei","Lift":"Lift","Belmagasság":"Belmagasság","Légkondicionáló":"Légkondicionáló","Akadálymentesített":"Akadálymentesített","Fürdő és wc":"Fürdő és wc","Tájolás":"Tájolás","Kilátás":"Kilátás","Erkély mérete":"Erkély mérete","Kertkapcsolatos":"Kertkapcsolatos","Tetőtér":"Tetőtér","Parkolás":"Parkolás","Fűtés típusa":"Fűtés típusa","Pince":"Pince","Tároló":"Tároló"},
    en:{"Ingatlan állapota":"Property condition","Építés éve":"Year built","Komfort":"Comfort","Emelet":"Floor","Épület szintjei":"Number of floors","Lift":"Lift","Belmagasság":"Ceiling height","Légkondicionáló":"Air conditioning","Akadálymentesített":"Accessible","Fürdő és wc":"Bathroom & WC","Tájolás":"Orientation","Kilátás":"View","Erkély mérete":"Balcony size","Kertkapcsolatos":"Garden access","Tetőtér":"Attic","Parkolás":"Parking","Fűtés típusa":"Heating","Pince":"Basement","Tároló":"Storage"},
    de:{"Ingatlan állapota":"Zustand der Immobilie","Építés éve":"Baujahr","Komfort":"Komfort","Emelet":"Etage","Épület szintjei":"Anzahl der Etagen","Lift":"Aufzug","Belmagasság":"Raumhöhe","Légkondicionáló":"Klimaanlage","Akadálymentesített":"Barrierefrei","Fürdő és wc":"Bad & WC","Tájolás":"Ausrichtung","Kilátás":"Aussicht","Erkély mérete":"Balkongröße","Kertkapcsolatos":"Gartenzugang","Tetőtér":"Dachgeschoss","Parkolás":"Parken","Fűtés típusa":"Heizung","Pince":"Keller","Tároló":"Abstellraum"}
  };
  const valueMap={
    en:{"Újszerű":"Near-new","Új építésű":"Newly built","Jó":"Good","Felújított":"Renovated","Felújítandó":"Needs renovation","Összkomfortos":"Fully serviced","Komfortos":"Comfortable","Félkomfortos":"Semi-comfortable","Komfort nélküli":"Without comfort","Földszint":"Ground floor","Tetőtér":"Attic","Kertkapcsolatos":"Garden access","Igen":"Yes","Nem":"No"},
    de:{"Újszerű":"Neuwertig","Új építésű":"Neubau","Jó":"Gut","Felújított":"Renoviert","Felújítandó":"Renovierungsbedürftig","Összkomfortos":"Vollkomfort","Komfortos":"Komfortabel","Félkomfortos":"Teilkomfort","Komfort nélküli":"Ohne Komfort","Földszint":"Erdgeschoss","Tetőtér":"Dachgeschoss","Kertkapcsolatos":"Gartenzugang","Igen":"Ja","Nem":"Nein"}
  };
  const fields=[
    ["Ingatlan állapota",p.extra?.["Ingatlan állapota"]],["Építés éve",p.extra?.["Építés éve"]],["Komfort",p.extra?.["Komfort"]],["Emelet",p.extra?.["Emelet"]],["Épület szintjei",p.extra?.["Épület szintjei"]],["Lift",p.extra?.["Lift"]],["Belmagasság",p.extra?.["Belmagasság"]],["Légkondicionáló",p.extra?.["Légkondicionáló"]],["Akadálymentesített",p.extra?.["Akadálymentesített"]],["Fürdő és wc",p.extra?.["Fürdő és wc"]],["Tájolás",p.extra?.["Tájolás"]],["Kilátás",p.extra?.["Kilátás"]],["Erkély mérete",p.extra?.["Erkély mérete"]],["Kertkapcsolatos",p.extra?.["Kertkapcsolatos"]],["Tetőtér",p.extra?.["Tetőtér"]],["Parkolás",p.extra?.["Parkolás"]],["Fűtés típusa",p.extra?.["Fűtés típusa"]],["Pince",p.extra?.["Pince"]],["Tároló",p.extra?.["Tároló"]]
  ].filter(([,v])=>v!==undefined&&v!==null&&String(v).trim()!=="");
  if(!fields.length)return "";
  return `<div class="detail-specs"><h3>${T().features}</h3><div class="spec-grid">${fields.map(([label,value])=>{const l=labelMap[LANG]?.[label]||label;const v=valueMap[LANG]?.[String(value)]||value;return `<div class="spec-item"><div class="spec-label">${escapeHtml(l)}</div><div class="spec-value">${escapeHtml(v)}</div></div>`;}).join("")}</div></div>`;
}
function gallery(p){
  const photos=(p.photos||[]).filter(Boolean);
  if(!photos.length)return `<div class="main-photo photo-unavailable"><span class="photo-fallback">${UI.noPhoto}</span></div>`;
  const src=photos[currentPhoto]||photos[0];const alt=propertyName(p)+' – '+T().photo+' '+(currentPhoto+1);
  const thumbs=photos.length>1?`<div class="thumbs">${photos.map((url,i)=>`<button class="thumb ${i===currentPhoto?'active':''}" aria-label="${T().photo} ${i+1}" aria-pressed="${i===currentPhoto}" onclick="setPhoto(${i})">${photoMarkup(url, '', 'loading="lazy" decoding="async"')}</button>`).join("")}</div>`:"";
  return `<div class="main-photo ${fullscreenPhoto?'full-photo':''}"><span class="photo-fallback" aria-hidden="true">${UI.noPhoto}</span><button class="photo-zoom" type="button" aria-label="${fullscreenPhoto?T().close:UI.expand}" onclick="togglePhoto()">${photoMarkup(src,alt,'decoding="async"')}<span class="zoom-label">${fullscreenPhoto?'×':'⤢'}</span></button>${photos.length>1?`<button class="gallery-arrow prev" onclick="changePhoto(-1)" aria-label="${T().prevPhoto}">‹</button><button class="gallery-arrow next" onclick="changePhoto(1)" aria-label="${T().nextPhoto}">›</button><div class="photo-count" aria-live="polite">${currentPhoto+1} / ${photos.length}</div>`:""}</div>${thumbs}`;
}
function related(p){
  const similar=P.filter(x=>x.id!==p.id&&x.deal===p.deal&&(x.type===p.type||x.city===p.city)).sort((a,b)=>Number(b.city===p.city&&b.type===p.type)-Number(a.city===p.city&&a.type===p.type)).slice(0,3);
  return similar.length?`<div class="detail-section"><h3>${UI.related}</h3><div class="related-list">${similar.map(x=>`<a href="${propertyPath(x)}" data-related="${escapeHtml(x.id)}"><div class="related-photo">${photoMarkup(x.photo,propertyName(x),'loading="lazy" decoding="async"')}</div><strong>${escapeHtml(propertyName(x))}</strong><span>${F(x.price)}${x.deal==='Kiadó'?rentSuffix():''}</span></a>`).join('')}</div></div>`:'';
}
function renderDetail(){
  const p=currentDetail;if(!p)return;
  const plan=p.floorplan?`<div class="detail-section"><h3>${T().floorplan}</h3><img class="plan" loading="lazy" src="${escapeHtml(safeUrl(p.floorplan))}" alt="${T().floorplan}" onerror="this.hidden=true"></div>`:"";
  const map=p.map&&String(p.map).startsWith('https://')?`<a class="btn map-link" href="${escapeHtml(p.map)}" target="_blank" rel="noopener">📍 ${T().map}</a>`:"";
  const interest=`<a class="btn interest" href="#cdc-contact-form" onclick="interestInProperty(currentDetail);return false;">${T().interest}</a>`;
  const badge=p.exclusive?`<span class="inline-badge">${LANG==='hu'?'KIZÁRÓLAGOS':LANG==='en'?'EXCLUSIVE':'EXKLUSIV'}</span>`:'';
  const unit=unitPrice(p);
  const missingTranslation=LANG!=='hu'&&!p[LANG==='en'?'descriptionEn':'descriptionDe']&&p.description;
  const mc=document.getElementById('mc'),oldFocus=document.activeElement,focusClass=oldFocus?.classList.contains('gallery-arrow')?(oldFocus.classList.contains('next')?'next':'prev'):oldFocus?.classList.contains('thumb')?'thumb':oldFocus?.classList.contains('photo-zoom')?'zoom':'';
  mc.innerHTML=`<div class="detail-lang">${['hu','en','de'].map(l=>`<button type="button" aria-pressed="${l===LANG}" class="${l===LANG?'active':''}" onclick="switchLanguage('${l}')">${l.toUpperCase()}</button>`).join('')}</div><div class="detail-content detail-summary"><nav class="breadcrumb" aria-label="${UI.breadcrumb}"><a href="${listPath()}" onclick="closeM();return false;">${T().home}</a><span aria-hidden="true">›</span><a href="${listPath()}#ingatlanok" onclick="closeM();return false;">${T().property}</a></nav><div class="eyebrow">${escapeHtml(dealLabel(p.deal))} ${badge}</div><div class="detail-top"><div><h2 id="detailHeading">${escapeHtml(propertyName(p))}</h2><div class="detail-meta">${escapeHtml(p.code||p.label||'')}</div></div><div><div class="detail-price">${F(p.price)}${p.deal==='Kiadó'?rentSuffix():''}</div>${unit?`<div class="muted">${unit}</div>`:''}</div></div>${detailStats(p)}<div class="detail-actions top-interest">${interest}<a class="btn secondary" href="tel:+36709777820">${UI.call}</a></div></div><div class="detail-gallery">${gallery(p)}<p class="media-status" role="status">${photoState}</p></div><div class="detail-content">${detailSpecs(p)}<div class="detail-section"><h3>${T().aboutProperty}</h3>${missingTranslation?`<p class="muted">${UI.untranslated}</p>`:''}<div class="description" lang="${missingTranslation?'hu':LANG}">${escapeHtml(propertyDescription(p))}</div></div>${plan}<div class="detail-actions">${map}${interest}</div>${related(p)}</div>`;
  const target=focusClass==='thumb'?mc.querySelector('.thumb.active'):focusClass==='zoom'?mc.querySelector('.photo-zoom'):focusClass?mc.querySelector('.gallery-arrow.'+focusClass):null;if(target)target.focus({preventScroll:true});
}
function interestInProperty(p){
  if(!p)return;const parts=[p.label||p.code,p.city,F(p.price)].filter(Boolean);
  closeM(false);contactJump(UI.interest+' – '+parts.join(' – '));
}
function setPhoto(i){currentPhoto=i;renderDetail()}
function changePhoto(delta){const n=(currentDetail?.photos||[]).length;if(!n)return;currentPhoto=(currentPhoto+delta+n)%n;renderDetail()}
function togglePhoto(){fullscreenPhoto=!fullscreenPhoto;renderDetail();document.querySelector('.photo-zoom')?.focus({preventScroll:true});}
function closeM(restoreFocus=true,fromHistory=false){
  const modal=document.getElementById('modal');if(!modal.classList.contains('open'))return;
  ++detailRequest;modal.classList.remove('open');document.body.style.overflow='';fullscreenPhoto=false;setBackgroundInert(false);
  if(!fromHistory)history.replaceState(null,'',listURL||listPath());resetSeo();
  if(restoreFocus&&returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
}
window.addEventListener('popstate',()=>{const match=location.pathname.split('/ingatlan/')[1];if(!match){closeM(true,true);return;}const p=P.find(x=>propertySlug(x)===decodeURIComponent(match));if(p)openMById(p.id,true);});
document.getElementById('mc').addEventListener('click',e=>{const a=e.target.closest('[data-related]');if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.button===0){e.preventDefault();openMById(a.dataset.related);}});
let touchStart=null;
document.getElementById('mc').addEventListener('touchstart',e=>{if(e.target.closest('.main-photo'))touchStart=[e.touches[0].clientX,e.touches[0].clientY];},{passive:true});
document.getElementById('mc').addEventListener('touchend',e=>{if(!touchStart)return;const dx=e.changedTouches[0].clientX-touchStart[0],dy=e.changedTouches[0].clientY-touchStart[1];touchStart=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)changePhoto(dx>0?-1:1);},{passive:true});
FILTER_IDS.forEach(id=>document.getElementById(id).addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();filter()}}));
document.addEventListener('keydown',e=>{
  const modal=document.getElementById('modal');if(!modal.classList.contains('open'))return;
  if(e.key==='Escape'){e.preventDefault();if(fullscreenPhoto)togglePhoto();else closeM();return;}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();changePhoto(e.key==='ArrowLeft'?-1:1);}
  if(e.key==='Tab'){const focusable=[...modal.querySelectorAll('button:not([disabled]),a[href]')].filter(el=>el.getClientRects().length&&(!fullscreenPhoto||el.closest('.full-photo')));const first=focusable[0],last=focusable.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}
});
document.getElementById('sortProperties').addEventListener('change',()=>{render(currentResults,1);persistSearch();});
document.getElementById('allProperties').addEventListener('click',()=>filter());
document.querySelector('.navbtn').addEventListener('click',e=>{e.preventDefault();contactJump(UI.sell)});
document.querySelector('.mobile-interest').addEventListener('click',e=>{e.preventDefault();contactJump('')});
const menu=document.getElementById('mobileMenu'),nav=document.querySelector('.links');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('mobile-open',open);});
nav.addEventListener('click',()=>{nav.classList.remove('mobile-open');menu.setAttribute('aria-expanded','false');});

async function loadProperties(){
  const cards=document.getElementById("cards"); cards.innerHTML=`<p class="muted">${T().loading}</p>`;
  try{
    const r=await fetch('/api/properties?v=5');
    const data=await r.json();
    if(!r.ok)throw new Error(data.error||'API hiba');
    P=data.properties||[];
    fillSearchOptions();
    applyLanguage();
    const params=new URLSearchParams(location.search);
    if(!location.pathname.includes('/ingatlan/')){FILTER_IDS.forEach(id=>{if(params.has(id))document.getElementById(id).value=params.get(id)});if(params.has('sort'))document.getElementById('sortProperties').value=params.get('sort');if(params.has('search')||FILTER_IDS.some(id=>params.has(id)))filter(false,false);else render(P.filter(p=>p.featured),1);}else render(P.filter(p=>p.featured),1);
    const queryTarget=new URLSearchParams(location.search).get('ingatlan');
    const pathMatch=location.pathname.match(/^(?:\/(?:en|de))?\/ingatlan\/([^/]+)\/?$/i);
    const pathTarget=pathMatch?decodeURIComponent(pathMatch[1]):null;
    let found=null;
    if(queryTarget) found=P.find(p=>p.id===queryTarget);
    if(!found && pathTarget) found=P.find(p=>propertySlug(p)===pathTarget);
    if(found){openMById(found.id,true);}
  }catch(e){console.error(e);cards.innerHTML=`<p class="muted">${T().notAvailable}</p><button class="btn secondary" onclick="loadProperties()">${UI.retry}</button>`;}
}
loadProperties();


(function(){
  const form=document.getElementById("cdcContactForm");
  const status=document.getElementById("cdcContactStatus");
  if(!form||!status)return;
  form.addEventListener("submit",async function(e){
    e.preventDefault();
    if(!form.reportValidity())return;
    const btn=form.querySelector(".cdc-contact-submit");
    const d=new FormData(form);
    btn.disabled=true; btn.textContent=LANG==='en'?"Sending…":LANG==='de'?"Wird gesendet…":"Küldés…";
    status.className="cdc-contact-status"; status.textContent="";
    try{
      const r=await fetch("/api/contact",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name:d.get("name"), email:d.get("email"), phone:d.get("phone"), subject:d.get("subject"), message:d.get("message"), consent:d.get("consent")==="on"})
      });
      const data=await r.json();
      if(!r.ok)throw new Error(data.error||"Az üzenet küldése nem sikerült.");
      status.className="cdc-contact-status is-visible is-success";
      status.textContent=T().success;
      form.reset();
    }catch(err){
      status.className="cdc-contact-status is-visible is-error";
      status.textContent=T().error;
    }finally{
      btn.disabled=false; btn.innerHTML=T().send+' <span aria-hidden="true">→</span>';
    }
  });
})();
const advanced=document.querySelector('.advanced-filters');
if(matchMedia('(max-width:850px)').matches)advanced.open=['minArea','maxArea','minRooms','q'].some(k=>new URLSearchParams(location.search).has(k));
matchMedia('(max-width:850px)').addEventListener('change',e=>{advanced.open=!e.matches;});
const topLine=document.querySelector('.top div span:last-child');
if(topLine){const phone='+36 70 977 7820';if(topLine.textContent.includes(phone)){topLine.textContent=topLine.textContent.replace(phone,'');const a=document.createElement('a');a.href='tel:+36709777820';a.textContent=phone;topLine.append(a);}}
