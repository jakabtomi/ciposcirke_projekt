// @ts-nocheck
/* Rákillió – a teljes játék egy fájlban (az App.tsx csak elindítja). A kérdések a fájl elején vannak (Q). */
var Q = [
  {"p": "Nevezz meg egy európai fővárost!", "a": [["Párizs", 14, "paris"], ["London", 12], ["Berlin", 11], ["Róma", 10, "roma|rome"], ["Madrid", 9], ["Budapest", 8], ["Bécs", 6, "becs|wien|vienna"], ["Prága", 5, "praga|prague"], ["Athén", 4, "athen|athens"], ["Lisszabon", 4, "lisbon"], ["Varsó", 3, "varso|warsaw"], ["Amszterdam", 3], ["Brüsszel", 2.5, "brussel|brussels"], ["Dublin", 2], ["Helsinki", 1.5], ["Oslo", 1.5], ["Stockholm", 1.5], ["Koppenhága", 1.2, "koppenhaga|copenhagen"], ["Zágráb", 1, "zagrab|zagreb"], ["Pozsony", 1, "bratislava"], ["Belgrád", 0.8, "belgrad|belgrade"], ["Bukarest", 0.7, "bucharest"], ["Reykjavík", 0.6, "reykjavik"], ["Valletta", 0.2], ["Andorra la Vella", 0.1, "andorra"], ["Vaduz", 0.1], ["Moszkva", 3, "moscow"], ["Kijev", 1.2, "kiev"], ["Bern", 1, "berne"], ["Tallinn", 1.2], ["Riga", 1.2], ["Vilnius", 1.2], ["Szófia", 0.9, "sofia"], ["Ljubljana", 0.9], ["Szarajevó", 0.7, "sarajevo"], ["Tirana", 0.5], ["Skopje", 0.5], ["Minszk", 0.5, "minsk"], ["Luxembourg", 0.5], ["Podgorica", 0.3], ["Pristina", 0.3], ["Chisinau", 0.3, "kisinyov"], ["Nicosia", 0.3, "nikozia"], ["Vatikánváros", 0.3, "vatikan"], ["Monaco", 0.2], ["San Marino", 0.15]], "wd": {"d": "capital"}, "c": "orszag", "h": "főváros|fővárosa"},
  {"p": "Nevezz meg egy gyümölcsöt, ami piros is lehet!", "a": [["Alma", 22], ["Eper", 18], ["Cseresznye", 12], ["Meggy", 7], ["Málna", 7, "malna"], ["Görögdinnye", 6, "gorogdinnye|dinnye"], ["Ribizli", 5], ["Paradicsom", 4], ["Gránátalma", 4, "granatalma"], ["Vörös áfonya", 1.5, "piros afonya|vörös áfonya"], ["Licsi", 1], ["Csipkebogyó", 0.8, "csipkebogyo"], ["Sárkánygyümölcs", 0.8, "sarkanygyumolcs|pitaja"], ["Som", 0.6], ["Goji", 0.5, "goji bogyo"], ["Kaktuszfüge", 0.3, "kaktuszfuge"], ["Berkenye", 0.2], ["Szamóca", 1.5], ["Piros szőlő", 1.2], ["Mangó", 1], ["Őszibarack", 1], ["Vérnarancs", 1, "piros narancs"], ["Piros grapefruit", 0.7, "grapefruit"], ["Piros körte", 0.8], ["Papaya", 0.4], ["Galagonya", 0.5], ["Cseresznyeszilva", 0.5], ["Rambutan", 0.3], ["Piros banán", 0.3], ["Madárbirs", 0.3], ["Tamarillo", 0.15], ["Vörös ribizli", 0.8, "piros ribizli"], ["Barack", 0.8, "kajszi|kajszibarack"], ["Cseresznyeparadicsom", 0.4]], "wd": {"d": "fruit|berry|plant|tree|shrub|cultivar|genus"}, "c": "novenyek", "h": "gyümölcs|bogyó|növény|termés|fa |cserje|fajta"},
  {"p": "Nevezz meg egy hangszert!", "a": [["Gitár", 20, "gitar"], ["Zongora", 18], ["Dob", 10], ["Hegedű", 9, "hegedu"], ["Fuvola", 7], ["Trombita", 5], ["Szaxofon", 4], ["Cselló", 4, "csello"], ["Klarinét", 3, "klarinet"], ["Basszusgitár", 3, "basszusgitar|basszus"], ["Hárfa", 2.5, "harfa"], ["Harmonika", 2], ["Orgona", 2], ["Furulya", 1.5], ["Citera", 1.5], ["Cimbalom", 1.2], ["Tuba", 1], ["Oboa", 0.9], ["Duda", 0.8], ["Tárogató", 0.4, "tarogato"], ["Okarina", 0.3], ["Tekerőlant", 0.15, "tekerolant"], ["Teremin", 0.1, "theremin"], ["Üvegharmonika", 0.05, "uvegharmonika"], ["Ukulele", 0.8], ["Mandolin", 0.7], ["Szintetizátor", 2, "szinti"], ["Xilofon", 1, "xylofon"], ["Cintányér", 1.2, "cinel"], ["Triangulum", 1.2], ["Kürt", 1.2], ["Harsona", 1.2, "pozan"], ["Fagott", 0.8], ["Bendzsó", 0.6, "banjo"], ["Szitár", 0.3, "sitar"], ["Gong", 0.8], ["Tamburin", 1, "csorgodob"], ["Marimba", 0.4], ["Kalimba", 0.3], ["Didzseridu", 0.5], ["Pánsíp", 0.5], ["Lant", 0.6], ["Koboz", 0.4], ["Cajón", 0.2], ["Bongó", 0.4], ["Dobfelszerelés", 1, "dobszerko"], ["Brácsa", 1.2, "viola"], ["Nagybőgő", 1.5, "bogo"], ["Elektromos gitár", 2, "e-gitar|elektromos"], ["Akusztikus gitár", 1], ["Szájharmonika", 2], ["Piccolo", 0.5], ["Angolkürt", 0.2], ["Harmónium", 0.3], ["Billentyű", 0.5, "keyboard|billentyus"]], "wd": {"d": "instrument|drum|guitar|flute|horn|violin|piano|keyboard|string|woodwind|brass|percussion|organ|harp"}, "c": "kultura", "h": "hangszer|ütőhangszer|fúvós|vonós|billentyűs|pengetős"},
  {"p": "Nevezz meg egy tengeri élőlényt!", "a": [["Cápa", 18, "capa"], ["Delfin", 15], ["Bálna", 12, "balna"], ["Rák", 8, "rak"], ["Polip", 8], ["Medúza", 7, "meduza"], ["Tengeri csillag", 5], ["Tintahal", 4], ["Tengeri teknős", 4, "teknos|teknőc"], ["Kagyló", 3, "kagylo"], ["Rája", 2.5, "raja"], ["Fóka", 2, "foka"], ["Homár", 2, "homar"], ["Angolna", 1.5], ["Korall", 1.5], ["Tengeri csikó", 1.5, "tengeri csiko|csikohal"], ["Krill", 1.2], ["Rozmár", 1.2, "rozmar"], ["Moréna", 0.8, "morena"], ["Szivacs", 0.8], ["Narvál", 0.5, "narval"], ["Ördöghal", 0.4, "ordoghal"], ["Tengeri uborka", 0.4], ["Nautilusz", 0.3], ["Lámpáshal", 0.2, "lampashal"], ["Tonhal", 2], ["Lazac", 1.5], ["Hering", 1], ["Kardhal", 1], ["Barrakuda", 0.4], ["Tengeri sün", 1.5], ["Garnélarák", 2, "garnela"], ["Languszta", 0.8], ["Fésűkagyló", 0.4], ["Osztriga", 1.5], ["Kalmár", 1.2], ["Szépia", 0.6, "sepia"], ["Cetcápa", 0.5], ["Óriáspolip", 0.3], ["Manta", 1.2, "mantaraja"], ["Pörölycápa", 0.6], ["Bohóchal", 2, "nemo"], ["Papagájhal", 0.5], ["Orka", 2, "kardszarnyu delfin"], ["Manátusz", 0.5, "tengeri tehen"], ["Tengeri vidra", 0.6], ["Tengeri csiga", 0.5], ["Hínár", 0.3], ["Plankton", 1.2], ["Tengeri kígyó", 0.5]], "wd": {"d": "fish|shark|whale|dolphin|crab|mollus|jelly|squid|octopus|marine|sea |shrimp|lobster|starfish|urchin|coral|ray |seal|walrus|eel|plankton"}, "c": "allat", "h": "hal|cápa|bálna|delfin|rák|puhatestű|medúza|tengeri|polip|tintahal|fóka|korall|tüskésbőrű|kagyló|csiga"},
  {"p": "Nevezz meg egy magyar várost!", "a": [["Budapest", 20], ["Debrecen", 12], ["Szeged", 9], ["Pécs", 8, "pecs"], ["Győr", 7, "gyor"], ["Miskolc", 6], ["Eger", 5], ["Sopron", 3], ["Székesfehérvár", 3, "szekesfehervar"], ["Kecskemét", 2.5, "kecskemet"], ["Veszprém", 2.5, "veszprem"], ["Szombathely", 2], ["Nyíregyháza", 2, "nyiregyhaza"], ["Esztergom", 1.5], ["Szolnok", 1.5], ["Zalaegerszeg", 1.5], ["Siófok", 1.5, "siofok"], ["Békéscsaba", 1, "bekescsaba"], ["Tokaj", 1.2], ["Hódmezővásárhely", 0.8, "hodmezovasarhely"], ["Gyula", 0.8], ["Kalocsa", 0.5], ["Mohács", 0.5, "mohacs"], ["Sárospatak", 0.4, "sarospatak"], ["Tata", 0.4], ["Pannonhalma", 0.2], ["Hollókő", 0.1, "hollokő|hollokõ"], ["Szekszárd", 1], ["Kaposvár", 1.2], ["Nagykanizsa", 0.8], ["Dunaújváros", 1], ["Érd", 1.2], ["Tatabánya", 1.2], ["Salgótarján", 0.8], ["Balatonfüred", 0.8], ["Keszthely", 1.2], ["Hajdúszoboszló", 1.5], ["Gödöllő", 0.8], ["Szentendre", 1], ["Visegrád", 0.8], ["Vác", 0.8], ["Baja", 0.6], ["Orosháza", 0.4], ["Makó", 0.4], ["Szarvas", 0.4], ["Jászberény", 0.4], ["Gyöngyös", 0.8], ["Mosonmagyaróvár", 0.4], ["Kőszeg", 0.6], ["Pápa", 0.6], ["Ajka", 0.3], ["Paks", 1], ["Dombóvár", 0.2], ["Mezőkövesd", 0.4], ["Tiszaújváros", 0.3], ["Ózd", 0.5], ["Cegléd", 0.6], ["Szentes", 0.3], ["Kisvárda", 0.3], ["Hajdúböszörmény", 0.8], ["Hajdúnánás", 0.2], ["Berettyóújfalu", 0.2], ["Komló", 0.3], ["Siklós", 0.2], ["Villány", 0.5], ["Abádszalók", 0.4], ["Abaújszántó", 0.4], ["Abony", 0.4], ["Ács", 0.4], ["Adony", 0.4], ["Albertirsa", 0.4], ["Alsózsolca", 0.4], ["Aszód", 0.4], ["Bábolna", 0.4], ["Bácsalmás", 0.4], ["Badacsonytomaj", 0.4], ["Baktalórántháza", 0.4], ["Balassagyarmat", 0.4], ["Balatonalmádi", 0.4], ["Balatonboglár", 0.4], ["Balatonföldvár", 0.4], ["Balkány", 0.4], ["Barcs", 0.4], ["Bátonyterenye", 0.4], ["Battonya", 0.4], ["Bélapátfalva", 0.4], ["Békés", 0.4], ["Bóly", 0.4], ["Bonyhád", 0.4], ["Budakeszi", 0.4], ["Budaörs", 0.4], ["Cigánd", 0.4], ["Csenger", 0.4], ["Csepreg", 0.4], ["Csongrád", 0.4], ["Csorna", 0.4], ["Csurgó", 0.4], ["Dabas", 0.4], ["Derecske", 0.4], ["Devecser", 0.4], ["Dombrád", 0.4], ["Dunaföldvár", 0.4], ["Dunakeszi", 0.4], ["Dunavarsány", 0.4], ["Edelény", 0.4], ["Encs", 0.4], ["Enying", 0.4], ["Fehérgyarmat", 0.4], ["Fertőd", 0.4], ["Fonyód", 0.4], ["Gárdony", 0.4], ["Gyál", 0.4], ["Gyömrő", 0.4], ["Gyönk", 0.4], ["Hajós", 0.4], ["Halásztelek", 0.4], ["Harkány", 0.4], ["Hatvan", 0.4], ["Heves", 0.4], ["Hévíz", 0.4], ["Ibrány", 0.4], ["Isaszeg", 0.4], ["Izsák", 0.4], ["Jánossomorja", 0.4], ["Jászapáti", 0.4], ["Jászárokszállás", 0.4], ["Kapuvár", 0.4], ["Karcag", 0.4], ["Kazincbarcika", 0.4], ["Kemecse", 0.4], ["Kerepes", 0.4], ["Kiskőrös", 0.4], ["Kiskunfélegyháza", 0.4], ["Kiskunhalas", 0.4], ["Kiskunmajsa", 0.4], ["Komárom", 0.4], ["Körmend", 0.4], ["Kunszentmárton", 0.4], ["Lenti", 0.4], ["Létavértes", 0.4], ["Lajosmizse", 0.4], ["Letenye", 0.4], ["Mágocs", 0.4], ["Marcali", 0.4], ["Martfű", 0.4], ["Mátészalka", 0.4], ["Mezőberény", 0.4], ["Mezőcsát", 0.4], ["Mezőhegyes", 0.4], ["Mezőtúr", 0.4], ["Mór", 0.4], ["Nagyatád", 0.4], ["Nagykáta", 0.4], ["Nagykőrös", 0.4], ["Nyírbátor", 0.4], ["Nyíradony", 0.4], ["Ócsa", 0.4], ["Pásztó", 0.4], ["Pécel", 0.4], ["Pécsvárad", 0.4], ["Pilisvörösvár", 0.4], ["Polgár", 0.4], ["Püspökladány", 0.4], ["Pusztaszabolcs", 0.4], ["Rákóczifalva", 0.4], ["Rétság", 0.4], ["Sárbogárd", 0.4], ["Sárvár", 0.4], ["Sátoraljaújhely", 0.4], ["Sellye", 0.4], ["Sümeg", 0.4], ["Szabadszállás", 0.4], ["Szécsény", 0.4], ["Szentgotthárd", 0.4], ["Szigetszentmiklós", 0.4], ["Szigetvár", 0.4], ["Tab", 0.4], ["Tamási", 0.4], ["Tapolca", 0.4], ["Tiszafüred", 0.4], ["Tiszavasvári", 0.4], ["Tolna", 0.4], ["Törökszentmiklós", 0.4], ["Túrkeve", 0.4], ["Újfehértó", 0.4], ["Vámospércs", 0.4], ["Vasvár", 0.4], ["Várpalota", 0.4], ["Vecsés", 0.4], ["Velence", 0.4], ["Zalakaros", 0.4], ["Zirc", 0.4], ["Balatonfűzfő", 0.4], ["Ercsi", 0.4], ["Mélykút", 0.4], ["Kunszentmiklós", 0.4], ["Tótkomlós", 0.4], ["Gyomaendrőd", 0.4], ["Jánoshalma", 0.4], ["Bátaszék", 0.4], ["Dunaharaszti", 0.4], ["Százhalombatta", 0.4], ["Biatorbágy", 0.4], ["Törökbálint", 0.4], ["Diósd", 0.4], ["Szentlőrinc", 0.4], ["Hegyeshalom", 0.4], ["Lébény", 0.4], ["Tét", 0.4], ["Zsámbék", 0.4], ["Pomáz", 0.4], ["Veresegyház", 0.4], ["Fót", 0.4], ["Mogyoród", 0.4], ["Tura", 0.4], ["Ráckeve", 0.4], ["Szob", 0.4], ["Nagymaros", 0.4], ["Solymár", 0.4], ["Szigethalom", 0.4], ["Tököl", 0.4], ["Monor", 0.4], ["Üllő", 0.4], ["Maglód", 0.4]], "wd": {"p17": "Q28", "pop": true, "d": "in Hungary|Hungarian", "strict": true}, "c": "helyek", "h": "város|község|település|nagyközség"},
  {"p": "Nevezz meg egy elemet a periódusos rendszerből!", "a": [["Oxigén", 15, "oxigen"], ["Hidrogén", 14, "hidrogen"], ["Szén", 10, "szen"], ["Vas", 9], ["Arany", 8], ["Nitrogén", 6, "nitrogen"], ["Hélium", 6, "helium"], ["Ezüst", 4, "ezust"], ["Réz", 3, "rez"], ["Urán", 3, "uran"], ["Nátrium", 2.5, "natrium"], ["Klór", 2, "klor"], ["Kalcium", 2], ["Higany", 2], ["Ólom", 2, "olom"], ["Neon", 1.5], ["Cink", 1.2], ["Platina", 1], ["Kén", 1, "ken"], ["Foszfor", 1], ["Szilícium", 1, "szilicium"], ["Bór", 0.5, "bor"], ["Gallium", 0.4], ["Bizmut", 0.3], ["Ozmium", 0.1], ["Lantán", 0.1, "lantan"], ["Lítium", 2.2], ["Magnézium", 2], ["Alumínium", 3.5], ["Titán", 1.5], ["Króm", 1.2], ["Nikkel", 1.2], ["Kobalt", 1], ["Mangán", 0.7], ["Jód", 1.2], ["Fluor", 1], ["Bróm", 0.6], ["Argon", 1.2], ["Kripton", 0.8], ["Xenon", 0.8], ["Radon", 1], ["Rádium", 0.8], ["Plutónium", 1.2], ["Kálium", 1.8], ["Arzén", 0.8], ["Ón", 1], ["Volfrám", 0.8, "wolfram"], ["Palládium", 0.4], ["Berillium", 0.5], ["Bárium", 0.5], ["Stroncium", 0.4], ["Cézium", 0.4], ["Rubídium", 0.2], ["Antimon", 0.4], ["Tallium", 0.3], ["Kadmium", 0.5], ["Szelén", 0.4], ["Tellúr", 0.2], ["Germánium", 0.2], ["Cirkónium", 0.2], ["Molibdén", 0.3], ["Vanádium", 0.3], ["Neodímium", 0.2], ["Európium", 0.1], ["Oganesszon", 0.02], ["Einsteinium", 0.03], ["Kalifornium", 0.03], ["Hafnium", 0.05], ["Tantál", 0.1], ["Irídium", 0.2], ["Ródium", 0.1], ["Rénium", 0.05], ["Technécium", 0.1], ["Prométium", 0.05], ["Nobélium", 0.03]], "wd": {"p31": ["Q11344"], "d": "chemical element"}, "c": "tudomany", "h": "kémiai elem|fém|nemesgáz|félfém"},
  {"p": "Nevezz meg egy zöldséget!", "a": [["Répa", 12, "sargarepa|sárgarépa|repa"], ["Paradicsom", 11], ["Burgonya", 10, "krumpli"], ["Uborka", 9], ["Paprika", 9], ["Hagyma", 8, "voroshagyma|vöröshagyma"], ["Brokkoli", 5], ["Káposzta", 4, "kaposzta"], ["Cukkini", 3.5], ["Karfiol", 3], ["Spenót", 3, "spenot"], ["Padlizsán", 2, "padlizsan"], ["Fokhagyma", 2], ["Zeller", 1.5], ["Kukorica", 1.5], ["Borsó", 1.5, "borso|zoldborso"], ["Retek", 1.2], ["Sütőtök", 1.2, "sutotok|toktok"], ["Spárga", 1, "sparga"], ["Karalábé", 0.8, "karalabe"], ["Kelkáposzta", 0.8, "kelkaposzta"], ["Cékla", 0.8, "cekla"], ["Édesburgonya", 0.7, "edesburgonya"], ["Kelbimbó", 0.6, "kelbimbo"], ["Pasztinák", 0.5, "pasztinak"], ["Articsóka", 0.4, "articsoka"], ["Mángold", 0.4, "mangold"], ["Torma", 0.3], ["Rebarbara", 0.1], ["Édeskömény", 0.5], ["Póréhagyma", 1.5, "poreh"], ["Zöldbab", 1.8, "bab"], ["Csicseriborsó", 0.4, "csicseri"], ["Saláta", 3], ["Rukkola", 0.8], ["Kínai kel", 0.5], ["Pak choi", 0.2], ["Újhagyma", 1], ["Fehérrépa", 0.5], ["Petrezselyemgyökér", 0.6, "petrezselyem"], ["Patisszon", 0.3], ["Gomba", 1.5], ["Okra", 0.3], ["Csicsóka", 0.3, "topinambur"], ["Lilahagyma", 0.5], ["Mogyoróhagyma", 0.3], ["Cukorborsó", 0.3], ["Szójabab", 0.2], ["Daikon", 0.15, "kinai retek"], ["Vöröskáposzta", 1], ["Romanesco", 0.15], ["Chili", 1, "csipos paprika"], ["Pritaminpaprika", 1.2, "pritamin"], ["Tök", 2]], "wd": {"d": "vegetable|plant|crop|cultivar|tuber|herb|root|genus"}, "c": "novenyek", "h": "zöldség|növény|termesztett|gyökér|gumó|levél|hüvelyes|káposzta|fűszer"},
  {"p": "Nevezz meg egy sportágat!", "a": [["Foci", 25, "labdarugas|futball"], ["Kosárlabda", 10, "kosarlabda|kosar"], ["Tenisz", 9], ["Úszás", 8, "uszas"], ["Kézilabda", 6, "kezilabda"], ["Röplabda", 5, "roplabda"], ["Atlétika", 4, "atletika|futas"], ["Jégkorong", 4, "jegkorong|hoki"], ["Vízilabda", 3.5, "vizilabda"], ["Torna", 3], ["Kerékpározás", 2.5, "kerekparozas|biciklizes"], ["Vívás", 2, "vivas"], ["Birkózás", 1.8, "birkozas"], ["Íjászat", 1.5, "ijaszat"], ["Golf", 1.5], ["Rögbi", 1.5, "rogbi"], ["Lovaglás", 1.2, "lovaglas"], ["Curling", 0.9], ["Cselgáncs", 0.8, "cselgancs|judo"], ["Kajak-kenu", 0.8, "kajak|kenu"], ["Krikett", 0.7, "cricket"], ["Sziklamászás", 0.6, "sziklamaszas"], ["Modern ötpróba", 0.4, "otproba|pentatlon"], ["Skeleton", 0.15], ["Sepak takraw", 0.05], ["Triatlon", 1], ["Maratoni futás", 0.6, "maraton"], ["Sífutás", 0.6], ["Műkorcsolya", 1], ["Gyorskorcsolya", 0.5], ["Síugrás", 0.6], ["Snowboard", 0.8], ["Alpesi síelés", 1.2, "sizes|sielés"], ["Szörfözés", 0.8, "szorf"], ["Vitorlázás", 0.8], ["Evezés", 1], ["Ökölvívás", 1.8, "boksz"], ["Karate", 1.2], ["Taekwondo", 1], ["Asztalitenisz", 2, "ping-pong|pingpong"], ["Tollaslabda", 1.5, "tollas"], ["Squash", 0.5], ["Baseball", 0.8], ["Amerikai futball", 0.8], ["Softball", 0.2], ["Bowling", 0.6], ["Darts", 0.4], ["Biliárd", 0.4], ["Snooker", 0.3], ["Súlyemelés", 1.2], ["Gyaloglás", 0.3], ["Rúdugrás", 0.4], ["Magasugrás", 0.3], ["Távolugrás", 0.3], ["Gerelyhajítás", 0.4], ["Diszkoszvetés", 0.4], ["Kalapácsvetés", 0.3], ["Műugrás", 0.4], ["Szinkronúszás", 0.3], ["Ritmikus gimnasztika", 0.5, "ritmikus"], ["Parkour", 0.2], ["Gyephoki", 0.5], ["Sakk", 0.5], ["E-sport", 0.2]], "wd": {"d": "sport|game|martial art|athletic|discipline|event|exercise|competition"}, "c": "kultura", "h": "sport|játék|küzdősport|verseny|olimpiai"},
  {"p": "Nevezz meg egy színt!", "a": [["Piros", 20], ["Kék", 18, "kek"], ["Zöld", 16, "zold"], ["Sárga", 10, "sarga"], ["Fekete", 6], ["Fehér", 5, "feher"], ["Narancs", 5, "narancssarga"], ["Lila", 4], ["Rózsaszín", 3, "rozsaszin"], ["Barna", 3], ["Szürke", 2.5, "szurke"], ["Vörös", 1.5, "voros"], ["Türkiz", 1.5, "turkiz"], ["Bordó", 1.2, "bordo"], ["Ibolya", 1.2], ["Arany", 0.8], ["Indigó", 0.6, "indigo"], ["Okker", 0.4], ["Bíbor", 0.4, "bibor"], ["Cián", 0.3, "cian|cyan"], ["Magenta", 0.3], ["Karmazsin", 0.2], ["Azúr", 0.2, "azur"], ["Világoskék", 1.5], ["Sötétkék", 1.5], ["Világoszöld", 0.8], ["Sötétzöld", 0.8], ["Citromsárga", 0.8], ["Mályva", 0.5], ["Levendula", 0.4], ["Smaragdzöld", 0.5, "smaragd"], ["Rubinvörös", 0.2, "rubin"], ["Korall", 0.3], ["Bézs", 1], ["Krémszín", 0.3, "krem"], ["Khaki", 0.3], ["Olívazöld", 0.4, "oliva"], ["Mentazöld", 0.2, "menta"], ["Tengerkék", 0.3], ["Égszínkék", 0.5], ["Ciklámen", 0.2], ["Pink", 1.5], ["Fukszia", 0.2], ["Ezüst", 1], ["Terrakotta", 0.2], ["Mahagóni", 0.1], ["Homok", 0.15], ["Mustár", 0.2, "mustarsarga"], ["Kobaltkék", 0.2], ["Zafírkék", 0.1], ["Mélykék", 0.1]], "wd": {"d": "color|colour|shade|hue|pigment"}, "c": "tudomany", "h": "szín|árnyalat"},
  {"p": "Nevezz meg egy afrikai országot!", "a": [["Egyiptom", 16], ["Dél-Afrika", 12], ["Nigéria", 8, "nigeria"], ["Kenya", 8], ["Marokkó", 7, "marokko"], ["Etiópia", 5, "etiopia"], ["Ghána", 4, "ghana"], ["Tunézia", 4, "tunezia"], ["Algéria", 3.5, "algeria"], ["Tanzánia", 3, "tanzania"], ["Szenegál", 2.5, "szenegal"], ["Uganda", 2], ["Kamerun", 1.8], ["Madagaszkár", 1.8, "madagaszkar"], ["Szomália", 1.2, "szomalia"], ["Namíbia", 1.2, "namibia"], ["Zimbabwe", 1], ["Botswana", 0.8], ["Mali", 0.7], ["Eritrea", 0.4], ["Szváziföld", 0.3, "eswatini|svazifold"], ["Dzsibuti", 0.2], ["Comore-szigetek", 0.1, "comore"], ["Angola", 1.2], ["Mozambik", 1.2], ["Zambia", 1], ["Malawi", 0.6], ["Ruanda", 1], ["Burundi", 0.4], ["Szudán", 1.8], ["Dél-Szudán", 0.5], ["Líbia", 1.5], ["Csád", 0.6], ["Niger", 0.5], ["Burkina Faso", 0.4], ["Elefántcsontpart", 1.8], ["Libéria", 0.5], ["Sierra Leone", 0.5], ["Guinea", 0.5], ["Gambia", 0.4], ["Zöld-foki Köztársaság", 0.2, "zold-foki szigetek"], ["Mauritánia", 0.5], ["Benin", 0.3], ["Togo", 0.3], ["Gabon", 0.4], ["Kongó", 1.2, "kongoi koztarsasag"], ["Kongói Demokratikus Köztársaság", 0.8, "kongoi demokratikus"], ["Közép-afrikai Köztársaság", 0.3], ["Egyenlítői-Guinea", 0.2], ["Lesotho", 0.4], ["Mauritius", 0.4], ["Seychelle-szigetek", 0.3, "seychelles"], ["Bissau-Guinea", 0.1, "guinea-bissau"]], "wd": {"p31": ["Q6256", "Q3624078"], "p30": ["Q15"], "d": "africa", "strict": true}, "c": "orszag", "h": "ország|állam|Afrika"},
  {"p": "Nevezz meg egy madarat!", "a": [["Sas", 12], ["Veréb", 11, "vereb"], ["Galamb", 10], ["Varjú", 8, "varju"], ["Fecske", 7], ["Papagáj", 6, "papagaj"], ["Bagoly", 6], ["Gólya", 5, "golya"], ["Holló", 5, "hollo"], ["Szarka", 4], ["Pingvin", 4], ["Kolibri", 3], ["Sólyom", 3, "solyom"], ["Strucc", 3], ["Flamingó", 2.5, "flamingo"], ["Cinege", 2], ["Rigó", 2, "rigo"], ["Páva", 1.8, "pava"], ["Harkály", 1.5, "harkaly"], ["Pelikán", 1.5, "pelikan"], ["Daru", 1.5], ["Kakukk", 1.5], ["Tukán", 1, "tukan"], ["Albatrosz", 1], ["Kiwi", 0.9], ["Búbosbanka", 0.8, "bubosbanka"], ["Emu", 0.7], ["Kormorán", 0.6, "kormoran"], ["Kakapó", 0.1, "kakapo"], ["Fácán", 1.5], ["Fogoly", 0.6], ["Túzok", 0.5], ["Pacsirta", 1.2], ["Fülemüle", 0.6], ["Csalogány", 0.8], ["Vörösbegy", 1.2], ["Széncinege", 0.8], ["Kék cinege", 0.5], ["Seregély", 0.8], ["Csóka", 0.6], ["Vörös kánya", 0.4], ["Egerészölyv", 0.8, "olyv"], ["Karvaly", 0.8], ["Vércse", 0.6], ["Rétisas", 0.4], ["Parlagi sas", 0.3], ["Uhu", 0.8], ["Fülesbagoly", 0.5], ["Kuvik", 0.3], ["Gém", 0.8], ["Kócsag", 0.4], ["Kanalasgém", 0.2], ["Fekete gólya", 0.3], ["Hattyú", 4], ["Lúd", 1.8], ["Kacsa", 5], ["Liba", 4], ["Pulyka", 2.5], ["Tyúk", 4], ["Kakas", 2.5], ["Csirke", 4], ["Gyöngytyúk", 0.6], ["Sarlósfecske", 0.5], ["Jégmadár", 0.6], ["Szajkó", 0.6], ["Gyurgyalag", 0.4], ["Gerle", 0.5], ["Vadgalamb", 0.3], ["Kakadu", 1.2], ["Ara", 0.5], ["Hullámos papagáj", 1.5, "hullamos"], ["Kanári", 1], ["Nimfapapagáj", 0.6, "nimfa"], ["Sirály", 1.8], ["Császárpingvin", 0.5], ["Kondor", 0.6], ["Keselyű", 1], ["Dodó", 0.4], ["Paradicsommadár", 0.3]], "wd": {"d": "bird|owl|eagle|duck|goose|fowl|poultry|passerine"}, "c": "allat", "h": "madár|ragadozó|énekesmadár|szárnyas|családjába|rendjébe"},
  {"p": "Nevezz meg egy tésztafélét!", "a": [["Spagetti", 22, "spaghetti"], ["Penne", 10], ["Lasagne", 6, "lasagna|lazanya"], ["Tagliatelle", 5], ["Makaróni", 5, "makaroni"], ["Fusilli", 5], ["Gnocchi", 4, "nyoki"], ["Tortellini", 3.5], ["Ravioli", 3.5], ["Farfalle", 3], ["Fettuccine", 2.5], ["Rigatoni", 2.2], ["Cannelloni", 2], ["Tarhonya", 1.5], ["Galuska", 1.5], ["Nokedli", 1.5], ["Pappardelle", 1.2], ["Orecchiette", 0.8], ["Csipetke", 0.7], ["Bucatini", 0.6], ["Orzo", 0.5, "risoni"], ["Gemelli", 0.3], ["Cavatappi", 0.1], ["Trofie", 0.1], ["Rotini", 0.8, "spiral"], ["Linguine", 1.2], ["Tagliolini", 0.3], ["Capellini", 0.2, "angyalhaj"], ["Ziti", 0.2], ["Paccheri", 0.1], ["Conchiglie", 0.4], ["Agnolotti", 0.2], ["Cappelletti", 0.1], ["Tortelloni", 0.3], ["Vermicelli", 0.5], ["Ditalini", 0.1], ["Soba", 0.6], ["Udon", 0.5], ["Ramen", 1.2], ["Rizstészta", 0.8], ["Üvegtészta", 0.4], ["Metélt", 1.5], ["Cérnametélt", 1], ["Kockatészta", 1, "kocka"], ["Csigatészta", 0.8, "csiga"], ["Szarvacska", 1], ["Lebbencs", 0.6], ["Szaggatott", 0.3], ["Derelye", 0.2], ["Kiflitészta", 0.3], ["Radiatori", 0.05], ["Lumaconi", 0.05]], "wd": {"d": "pasta|noodle|dumpling|dish|food"}, "c": "etel", "h": "tészta|étel|leves|köret|olasz|galuska"},
  {"p": "Nevezz meg egy háziállatot!", "a": [["Kutya", 28, "eb"], ["Macska", 26, "cica"], ["Nyúl", 6, "hazinyul"], ["Hörcsög", 5], ["Papagáj", 4], ["Aranyhal", 4, "hal"], ["Tengerimalac", 3.5], ["Teknős", 3], ["Ló", 2.5], ["Tyúk", 1.5], ["Disznó", 1, "malac|sertes"], ["Kecske", 1.2], ["Juh", 0.8, "birka"], ["Kanári", 1], ["Gekkó", 1], ["Kígyó", 1.2], ["Tarantula", 0.5, "pok"], ["Görény", 0.6], ["Csincsilla", 0.8], ["Patkány", 0.8], ["Egér", 0.5], ["Axolotl", 0.4], ["Díszhal", 0.4], ["Törpesün", 0.3], ["Iguána", 0.4], ["Kaméleon", 0.3], ["Szakállas agáma", 0.3, "agama"], ["Alpaka", 0.2], ["Láma", 0.15], ["Hasas disznó", 0.1, "vietnami hasasdiszno"]], "wd": {"d": "domestic|pet|mammal|bird|fish|reptile|breed|animal|rodent"}, "c": "allat", "h": "háziállat|állat|emlős|madár|hal|hüllő|faj|fajta|rágcsáló"},
  {"p": "Nevezz meg egy fát!", "a": [["Tölgy", 14], ["Fenyő", 12], ["Nyírfa", 9, "nyir"], ["Bükk", 8], ["Akác", 8], ["Fűz", 6], ["Szil", 3], ["Hárs", 4], ["Juhar", 5], ["Éger", 2.5], ["Cédrus", 2.5], ["Platán", 2.5], ["Gesztenye", 3, "gesztenyefa"], ["Dió", 3, "diofa"], ["Almafa", 3, "alma"], ["Cseresznyefa", 2], ["Körtefa", 1.5], ["Ciprus", 1.5], ["Pálma", 2.5], ["Eukaliptusz", 1.5], ["Bambusz", 0.8], ["Olajfa", 1.8], ["Lucfenyő", 1.5], ["Jegenyefenyő", 0.8], ["Mamutfenyő", 0.6], ["Vörösfenyő", 0.8], ["Tiszafa", 0.4], ["Ginkgo", 0.4, "ginko"], ["Kőris", 1.2], ["Nyárfa", 2.5, "nyar"], ["Vadgesztenye", 2], ["Eperfa", 0.8], ["Datolyapálma", 0.3], ["Banyánfa", 0.2, "banyan"], ["Baobab", 0.8, "majomkenyerfa"], ["Szekvoja", 0.5, "sequoia"], ["Mahagóni", 0.2], ["Teak", 0.1], ["Balzsafa", 0.05], ["Sárkányfa", 0.05], ["Kakaófa", 0.2]], "wd": {"d": "tree|conifer|palm|shrub|genus of plants|species of plant|genus of flowering|woody"}, "c": "novenyek", "h": "fa |fafaj|növény|nemzetség|faj|cserje|toboztermő|lombhullató|örökzöld"},
  {"p": "Nevezz meg egy európai országot!", "a": [["Németország", 12], ["Franciaország", 12], ["Olaszország", 12], ["Spanyolország", 12], ["Egyesült Királyság", 12, "anglia|nagy-britannia|uk|skocia"], ["Magyarország", 12], ["Lengyelország", 12], ["Ausztria", 6], ["Svájc", 6], ["Hollandia", 6], ["Belgium", 6], ["Görögország", 6], ["Portugália", 6], ["Svédország", 6], ["Románia", 6], ["Csehország", 6], ["Ukrajna", 6], ["Oroszország", 6], ["Norvégia", 3], ["Dánia", 3], ["Finnország", 3], ["Írország", 3], ["Horvátország", 3], ["Szerbia", 3], ["Szlovákia", 3], ["Bulgária", 3], ["Törökország", 3], ["Szlovénia", 1.5], ["Litvánia", 1.5], ["Lettország", 1.5], ["Észtország", 1.5], ["Izland", 1.5], ["Fehéroroszország", 1.5], ["Bosznia-Hercegovina", 1.5], ["Albánia", 1.5], ["Észak-Macedónia", 1.5, "macedonia"], ["Moldova", 1.5], ["Luxemburg", 0.7], ["Montenegró", 0.7], ["Málta", 0.7], ["Ciprus", 0.7], ["Koszovó", 0.7], ["Liechtenstein", 0.2], ["Monaco", 0.2], ["San Marino", 0.2], ["Andorra", 0.2], ["Vatikán", 0.2]], "wd": {"p31": ["Q6256", "Q3624078"], "p30": ["Q46"], "d": "europe", "strict": true}, "c": "orszag", "h": "ország|állam|Európa"},
  {"p": "Nevezz meg egy ázsiai országot!", "a": [["Kína", 12], ["Japán", 12], ["India", 12], ["Dél-Korea", 12], ["Thaiföld", 12], ["Vietnám", 6], ["Indonézia", 6], ["Fülöp-szigetek", 6], ["Szaúd-Arábia", 6], ["Irán", 6], ["Irak", 6], ["Izrael", 6], ["Pakisztán", 6], ["Észak-Korea", 6], ["Malajzia", 3], ["Szingapúr", 3], ["Kazahsztán", 3], ["Mongólia", 3], ["Nepál", 3], ["Banglades", 3], ["Afganisztán", 3], ["Szíria", 3], ["Libanon", 3], ["Egyesült Arab Emírségek", 3, "emirsegek|dubai"], ["Jordánia", 1.5], ["Kuvait", 1.5], ["Katar", 1.5], ["Omán", 1.5], ["Jemen", 1.5], ["Mianmar", 1.5, "burma"], ["Kambodzsa", 1.5], ["Laosz", 1.5], ["Srí Lanka", 1.5], ["Üzbegisztán", 1.5], ["Grúzia", 1.5], ["Örményország", 1.5], ["Azerbajdzsán", 1.5], ["Bhután", 0.7], ["Brunei", 0.7], ["Kirgizisztán", 0.7], ["Tádzsikisztán", 0.7], ["Türkmenisztán", 0.7], ["Bahrein", 0.7], ["Palesztina", 0.7], ["Maldív-szigetek", 0.2, "maldiv"], ["Kelet-Timor", 0.2], ["Tajvan", 0.2]], "wd": {"p31": ["Q6256", "Q3624078"], "p30": ["Q48"], "d": "asia", "strict": true}, "c": "orszag", "h": "ország|állam|Ázsia"},
  {"p": "Nevezz meg egy amerikai országot!", "a": [["Egyesült Államok", 12, "usa|amerika"], ["Kanada", 12], ["Brazília", 12], ["Mexikó", 12], ["Argentína", 12], ["Kuba", 6], ["Chile", 6], ["Kolumbia", 6], ["Peru", 6], ["Venezuela", 6], ["Ecuador", 3], ["Bolívia", 3], ["Uruguay", 3], ["Paraguay", 3], ["Costa Rica", 3], ["Panama", 3], ["Jamaica", 3], ["Haiti", 3], ["Dominikai Köztársaság", 3], ["Guatemala", 1.5], ["Honduras", 1.5], ["Nicaragua", 1.5], ["El Salvador", 1.5], ["Belize", 1.5], ["Guyana", 1.5], ["Suriname", 1.5], ["Bahama-szigetek", 1.5, "bahamak"], ["Trinidad és Tobago", 1.5, "trinidad"], ["Barbados", 0.7], ["Grenada", 0.7], ["Antigua és Barbuda", 0.7], ["Saint Lucia", 0.7], ["Dominika", 0.7], ["Saint Kitts és Nevis", 0.2], ["Saint Vincent és a Grenadine-szigetek", 0.2]], "wd": {"p31": ["Q6256", "Q3624078"], "p30": ["Q49", "Q18"], "d": "america|caribbean", "strict": true}, "c": "orszag", "h": "ország|állam|Amerika|Karib"},
  {"p": "Nevezz meg egy folyót!", "a": [["Duna", 12], ["Tisza", 12], ["Rajna", 12], ["Nílus", 12], ["Amazonas", 12], ["Dráva", 6], ["Rába", 6], ["Mississippi", 6], ["Volga", 6], ["Szajna", 6, "szena"], ["Temze", 6], ["Dnyeper", 6], ["Jangce", 6], ["Sárga-folyó", 6, "huang ho"], ["Zala", 3], ["Hernád", 3], ["Körös", 3], ["Maros", 3], ["Sajó", 3], ["Ipoly", 3], ["Garam", 3], ["Vág", 3], ["Moldva", 3], ["Visztula", 3], ["Odera", 3], ["Rhône", 3], ["Pó", 3], ["Tigris", 3], ["Eufrátesz", 3], ["Gangesz", 3], ["Indus", 3], ["Kongó", 3], ["Zambézi", 3], ["Száva", 3], ["Szamos", 1.5], ["Berettyó", 1.5], ["Kapos", 1.5], ["Sió", 1.5], ["Zagyva", 1.5], ["Hortobágy", 1.5], ["Ebro", 1.5], ["Tajo", 1.5], ["Loire", 1.5], ["Elba", 1.5], ["Don", 1.5], ["Ob", 1.5], ["Léna", 1.5], ["Jenyiszej", 1.5], ["Amur", 1.5], ["Mekong", 1.5], ["Orinoco", 1.5], ["Niger", 1.5], ["Colorado", 1.5], ["Yukon", 1.5], ["Murray", 1.5], ["Lajta", 0.7], ["Marcal", 0.7], ["Répce", 0.7], ["Fekete-Körös", 0.7], ["Kraszna", 0.7], ["Bodrog", 0.7], ["Latorca", 0.7], ["Tarna", 0.7], ["Pinka", 0.2], ["Szinva", 0.2], ["Sebes-Körös", 0.2]], "wd": {"p31": ["Q4022"], "d": "river|stream|tributary"}, "c": "termeszetfold", "h": "folyó|folyam|patak|vízfolyás|mellékfolyó"},
  {"p": "Nevezz meg egy hegyet vagy hegységet!", "a": [["Mount Everest", 12, "everest"], ["Alpok", 12], ["Mátra", 12], ["Kékes", 12, "kekestető"], ["Kilimandzsáró", 12], ["Mont Blanc", 6], ["Bükk", 6], ["Tátra", 6], ["Kárpátok", 6], ["Himalája", 6], ["Andok", 6], ["Pireneusok", 6], ["Matterhorn", 6], ["Zempléni-hegység", 3, "zemplen"], ["Bakony", 3], ["Mecsek", 3], ["Vértes", 3], ["Pilis", 3], ["Börzsöny", 3], ["Gerecse", 3], ["K2", 3], ["Fudzsi", 3, "fuji"], ["Elbrusz", 3], ["Urál", 3], ["Kaukázus", 3], ["Sziklás-hegység", 3], ["Aconcagua", 3], ["Denali", 3], ["Vezúv", 3], ["Gerlachfalvi-csúcs", 1.5, "gerlach"], ["Gellért-hegy", 1.5], ["Szent György-hegy", 1.5], ["Badacsony", 1.5], ["Cserhát", 1.5], ["Grossglockner", 1.5], ["Zugspitze", 1.5], ["Olimposz", 1.5], ["Etna", 1.5], ["Kangcsendzsönga", 1.5], ["Lhotse", 1.5], ["Makalu", 1.5], ["Annapurna", 1.5], ["Chimborazo", 1.5], ["Sas-hegy", 0.7], ["Naszály", 0.7], ["Visegrádi-hegység", 0.7], ["Soproni-hegység", 0.7], ["Velencei-hegység", 0.7], ["Zselic", 0.2], ["Kőszegi-hegység", 0.2]], "wd": {"p31": ["Q8502", "Q46831"], "d": "mountain|peak|range|volcano|summit"}, "c": "termeszetfold", "h": "hegy|hegység|csúcs|vulkán|hegylánc"},
  {"p": "Nevezz meg egy tavat!", "a": [["Balaton", 12], ["Velencei-tó", 12], ["Fertő", 12], ["Tisza-tó", 12], ["Bajkál", 12], ["Genfi-tó", 6], ["Garda-tó", 6], ["Bodeni-tó", 6], ["Viktória-tó", 6], ["Aral-tó", 6], ["Kaszpi-tenger", 6], ["Hévízi-tó", 3], ["Orfűi-tó", 3], ["Kolon-tó", 3], ["Fehér-tó", 3], ["Szelidi-tó", 3], ["Ontario-tó", 3], ["Huron-tó", 3], ["Michigan-tó", 3], ["Erie-tó", 3], ["Ladoga", 3], ["Onyega", 3], ["Öreg-tó", 1.5], ["Kis-Balaton", 1.5], ["Maggiore-tó", 1.5], ["Lugánói-tó", 1.5], ["Tanganyika-tó", 1.5], ["Malawi-tó", 1.5], ["Titicaca-tó", 1.5], ["Nagy-Medve-tó", 1.5], ["Winnipeg-tó", 1.5], ["Ohridi-tó", 0.7], ["Bledi-tó", 0.7], ["Hallstatti-tó", 0.7], ["Königssee", 0.7], ["Sevan-tó", 0.7], ["Van-tó", 0.7], ["Morskie Oko", 0.2], ["Vörös-tó", 0.2]], "wd": {"p31": ["Q23397"], "d": "lake|reservoir"}, "c": "termeszetfold", "h": "tó|víztározó"},
  {"p": "Nevezz meg egy ruhadarabot!", "a": [["Póló", 12], ["Nadrág", 12], ["Pulóver", 12], ["Kabát", 12], ["Zokni", 12], ["Sapka", 12], ["Farmer", 12], ["Ing", 6], ["Szoknya", 6], ["Ruha", 6], ["Dzseki", 6], ["Kalap", 6], ["Sál", 6], ["Kesztyű", 6], ["Cipő", 6], ["Csizma", 6], ["Szandál", 6], ["Papucs", 6], ["Rövidnadrág", 6], ["Alsónadrág", 6], ["Melltartó", 6], ["Mellény", 3], ["Kardigán", 3], ["Esőkabát", 3], ["Télikabát", 3], ["Trikó", 3], ["Leggings", 3], ["Melegítő", 3], ["Fürdőruha", 3], ["Bikini", 3], ["Nyakkendő", 3], ["Öv", 3], ["Harisnya", 3], ["Blúz", 1.5], ["Tunika", 1.5], ["Overall", 1.5], ["Kosztüm", 1.5], ["Kötény", 1.5], ["Pizsama", 1.5], ["Hálóing", 1.5], ["Köntös", 1.5], ["Fejpánt", 1.5], ["Kendő", 1.5], ["Zakó", 1.5], ["Öltöny", 1.5], ["Szmoking", 1.5], ["Poncsó", 0.7], ["Kaftán", 0.7], ["Kimonó", 0.7], ["Szári", 0.7], ["Sarong", 0.7], ["Bunda", 0.7], ["Ködmön", 0.7], ["Suba", 0.7], ["Szűr", 0.7], ["Mente", 0.7], ["Kalucsni", 0.2], ["Pelerin", 0.2], ["Kamásli", 0.2], ["Pantalló", 0.2], ["Zsabó", 0.2], ["Frakk", 0.2]], "wd": {"d": "clothing|garment|clothes|dress|shirt|trousers|coat|jacket|footwear|shoe|hat|cap"}, "c": "targy", "h": "ruha|ruházat|öltözék|cipő|lábbeli|fejfedő|kabát|nadrág"},
  {"p": "Nevezz meg egy magyar ételt!", "a": [["Gulyásleves", 12, "gulyas"], ["Pörkölt", 12], ["Lecsó", 12], ["Töltött káposzta", 12], ["Halászlé", 12], ["Rántott hús", 12], ["Paprikás csirke", 12], ["Palacsinta", 12], ["Húsleves", 6], ["Rakott krumpli", 6], ["Főzelék", 6], ["Paprikás krumpli", 6], ["Lángos", 6], ["Túrós csusza", 6], ["Kolbász", 6], ["Szalonna", 6], ["Kocsonya", 6], ["Pogácsa", 6], ["Székelygulyás", 6], ["Bableves", 6], ["Tökfőzelék", 6], ["Rántott sajt", 6], ["Bécsi szelet", 6], ["Hortobágyi palacsinta", 6], ["Gyümölcsleves", 3], ["Meggyleves", 3], ["Pacalpörkölt", 3], ["Szilvásgombóc", 3], ["Túrógombóc", 3], ["Sólet", 3], ["Hurka", 3], ["Tepertő", 3], ["Zsíros kenyér", 3], ["Töltött paprika", 3], ["Rizseshús", 3], ["Rakott káposzta", 3], ["Zöldbableves", 3], ["Gombapaprikás", 3], ["Cigánypecsenye", 1.5], ["Dödölle", 1.5], ["Bográcsgulyás", 1.5], ["Bakonyi sertésszelet", 1.5], ["Brassói aprópecsenye", 1.5], ["Vadas marha", 1.5], ["Betyárleves", 1.5], ["Lacipecsenye", 1.5], ["Szalontüdő", 1.5], ["Ludaskása", 0.7], ["Székelykáposzta", 0.7], ["Mákos tészta", 0.7], ["Tejbegríz", 0.7], ["Rókagombás", 0.2], ["Fogasfilé", 0.2], ["Fatányéros", 0.2]], "wd": {"d": "dish|food|soup|stew|meal|pastry|cuisine"}, "c": "etel", "h": "étel|leves|főzelék|sütemény|hús|tészta|magyar konyha|fogás"},
  {"p": "Nevezz meg egy süteményt vagy desszertet!", "a": [["Dobostorta", 12], ["Rétes", 12], ["Somlói galuska", 12], ["Fagylalt", 12], ["Muffin", 12], ["Tiramisu", 12], ["Brownie", 12], ["Sacher-torta", 6], ["Linzer", 6], ["Kürtőskalács", 6], ["Bukta", 6], ["Képviselőfánk", 6], ["Eszterházy-torta", 6], ["Rigó Jancsi", 6], ["Krémes", 6], ["Túrógombóc", 6], ["Palacsinta", 6], ["Csokitorta", 6], ["Sajttorta", 6], ["Almáspite", 6], ["Mézeskalács", 6], ["Panna cotta", 6], ["Profiterol", 6], ["Macaron", 6], ["Fánk", 6], ["Briós", 6], ["Gesztenyepüré", 3], ["Flódni", 3], ["Zserbó", 3], ["Hókifli", 3], ["Vaníliás kifli", 3], ["Bejgli", 3], ["Lúdláb", 3], ["Rumos golyó", 3], ["Kókuszgolyó", 3], ["Baklava", 3], ["Churros", 3], ["Pavlova", 3], ["Crème brûlée", 3], ["Eclair", 3], ["Madeleine", 3], ["Croissant", 3], ["Gofri", 3], ["Balatoni szelet", 1.5], ["Francia krémes", 1.5], ["Rákóczi túrós", 1.5], ["Aranygaluska", 1.5], ["Gundel palacsinta", 1.5], ["Szaloncukor", 1.5], ["Csörögefánk", 1.5], ["Pozsonyi kifli", 1.5], ["Kakaós csiga", 1.5], ["Pischinger", 1.5], ["Feketeerdő torta", 0.7], ["Cannoli", 0.7], ["Cheesecake", 0.7], ["Zabajone", 0.7], ["Mille-feuille", 0.7], ["Salzburgi nokedli", 0.2], ["Kremsnitt", 0.2]], "wd": {"d": "cake|dessert|pastry|confection|sweet|pie|biscuit|cookie|pudding|dish"}, "c": "etel", "h": "sütemény|desszert|édesség|torta|krém|péksütemény|fagylalt"},
  {"p": "Nevezz meg egy italt!", "a": [["Víz", 12], ["Tej", 12], ["Kávé", 12], ["Tea", 12], ["Kóla", 12], ["Sör", 12], ["Bor", 12], ["Limonádé", 12], ["Narancslé", 6], ["Almalé", 6], ["Ásványvíz", 6], ["Szóda", 6], ["Kakaó", 6], ["Pálinka", 6], ["Whisky", 6], ["Vodka", 6], ["Fröccs", 6], ["Energiaital", 6], ["Cappuccino", 3], ["Espresso", 3], ["Latte", 3], ["Rum", 3], ["Gin", 3], ["Tequila", 3], ["Konyak", 3], ["Pezsgő", 3], ["Prosecco", 3], ["Unicum", 3], ["Jegeskávé", 3], ["Forralt bor", 3], ["Almabor", 3], ["Fanta", 3], ["Sprite", 3], ["Pepsi", 3], ["Tokaji", 1.5], ["Egri bikavér", 1.5], ["Törköly", 1.5], ["Likőr", 1.5], ["Kefir", 1.5], ["Sangria", 1.5], ["Mojito", 1.5], ["Margarita", 1.5], ["Martini", 1.5], ["Absinth", 1.5], ["Matcha", 0.7], ["Rooibos", 0.7], ["Chai", 0.7], ["Kombucha", 0.7], ["Ayran", 0.7], ["Lassi", 0.7], ["Maté", 0.7], ["Kvasz", 0.2], ["Cosmopolitan", 0.2], ["Pina colada", 0.2]], "wd": {"d": "drink|beverage|liquor|wine|beer|spirit|coffee|tea|cocktail|juice|liqueur"}, "c": "etel", "h": "ital|szeszesital|üdítő|bor|sör|kávé|tea|likőr|pálinka|koktél|gyümölcslé|alkohol"},
  {"p": "Nevezz meg egy fűszert vagy gyógynövényt!", "a": [["Paprika", 12], ["Só", 12], ["Bors", 12], ["Fokhagyma", 12], ["Petrezselyem", 12], ["Bazsalikom", 12], ["Oregánó", 12], ["Majoranna", 12], ["Kapor", 6], ["Kakukkfű", 6], ["Rozmaring", 6], ["Menta", 6], ["Fahéj", 6], ["Szegfűszeg", 6], ["Gyömbér", 6], ["Kömény", 6], ["Lestyán", 6], ["Babérlevél", 3], ["Zsálya", 3], ["Koriander", 3], ["Kurkuma", 3], ["Szerecsendió", 3], ["Vanília", 3], ["Kardamom", 3], ["Sáfrány", 3], ["Tárkony", 3], ["Citromfű", 3], ["Snidling", 3], ["Mustármag", 3], ["Ánizs", 1.5], ["Kamilla", 1.5], ["Csalán", 1.5], ["Levendula", 1.5], ["Római kömény", 1.5], ["Fűszerpaprika", 1.5], ["Szumák", 1.5], ["Szecsuáni bors", 1.5], ["Csillagánizs", 1.5], ["Galangál", 1.5], ["Tamarind", 1.5], ["Wasabi", 1.5], ["Zatar", 0.7], ["Asafoetida", 0.7], ["Fekete kömény", 0.7]], "wd": {"d": "spice|herb|seasoning|plant|condiment"}, "c": "novenyek", "h": "fűszer|gyógynövény|növény|illóolaj"},
  {"p": "Nevezz meg egy virágot!", "a": [["Rózsa", 12], ["Tulipán", 12], ["Százszorszép", 12], ["Napraforgó", 12], ["Margaréta", 12], ["Orgona", 12], ["Hóvirág", 12], ["Liliom", 12], ["Gyöngyvirág", 12], ["Árvácska", 12], ["Nárcisz", 6], ["Szegfű", 6], ["Kankalin", 6], ["Búzavirág", 6], ["Pipacs", 6], ["Muskátli", 6], ["Petúnia", 6], ["Ibolya", 6], ["Jácint", 6], ["Krizantém", 6], ["Mályva", 6], ["Pitypang", 6], ["Írisz", 3], ["Dália", 3], ["Gerbera", 3], ["Orchidea", 3], ["Lótusz", 3], ["Fátyolvirág", 3], ["Boglárka", 3], ["Kökörcsin", 3], ["Gladiólusz", 3], ["Begónia", 3], ["Rezeda", 3], ["Hortenzia", 1.5], ["Mimóza", 1.5], ["Kamélia", 1.5], ["Azálea", 1.5], ["Rododendron", 1.5], ["Tűzliliom", 1.5], ["Szarkaláb", 1.5], ["Vadrózsa", 1.5], ["Gyopár", 0.7], ["Tárnics", 0.7], ["Kardvirág", 0.7], ["Kikerics", 0.7], ["Mák", 0.7], ["Rafflesia", 0.2], ["Kosbor", 0.2]], "wd": {"d": "flower|flowering plant|genus of plants|species of plant|plant"}, "c": "novenyek", "h": "virág|növény|nemzetség|faj|dísznövény|évelő"},
  {"p": "Nevezz meg egy gyümölcsöt!", "a": [["Alma", 12], ["Banán", 12], ["Körte", 12], ["Narancs", 12], ["Szőlő", 12], ["Eper", 12], ["Citrom", 12], ["Barack", 12], ["Meggy", 6], ["Cseresznye", 6], ["Szilva", 6], ["Dinnye", 6], ["Őszibarack", 6], ["Ananász", 6], ["Mandarin", 6], ["Kiwi", 6], ["Mangó", 6], ["Málna", 6], ["Szeder", 6], ["Grapefruit", 3], ["Áfonya", 3], ["Ribizli", 3], ["Egres", 3], ["Füge", 3], ["Datolya", 3], ["Gránátalma", 3], ["Papaya", 3], ["Avokádó", 3], ["Kókusz", 3], ["Maracuja", 3], ["Licsi", 3], ["Birsalma", 1.5], ["Naspolya", 1.5], ["Kökény", 1.5], ["Som", 1.5], ["Nektarin", 1.5], ["Mirabella", 1.5], ["Ringló", 1.5], ["Kaki", 1.5], ["Kumquat", 1.5], ["Pomelo", 1.5], ["Guava", 1.5], ["Durián", 0.7], ["Mangosztán", 0.7], ["Jackfruit", 0.7], ["Rambutan", 0.7], ["Longan", 0.7], ["Karambola", 0.7], ["Sárkánygyümölcs", 0.7], ["Noni", 0.7], ["Salak", 0.7], ["Cherimoya", 0.7]], "wd": {"d": "fruit|berry|tree|plant"}, "c": "novenyek", "h": "gyümölcs|bogyó|növény|fa|termés|faj"},
  {"p": "Nevezz meg egy emlős állatot!", "a": [["Kutya", 12], ["Macska", 12], ["Ló", 12], ["Tehén", 12], ["Disznó", 12], ["Nyúl", 12], ["Egér", 12], ["Elefánt", 12], ["Oroszlán", 12], ["Tigris", 12], ["Medve", 6], ["Farkas", 6], ["Róka", 6], ["Szarvas", 6], ["Őz", 6], ["Vaddisznó", 6], ["Zsiráf", 6], ["Majom", 6], ["Kenguru", 6], ["Delfin", 6], ["Bálna", 6], ["Zebra", 6], ["Víziló", 6], ["Orrszarvú", 6], ["Gepárd", 6], ["Leopárd", 6], ["Mókus", 3], ["Sün", 3], ["Borz", 3], ["Nyest", 3], ["Menyét", 3], ["Vidra", 3], ["Hód", 3], ["Pocok", 3], ["Patkány", 3], ["Denevér", 3], ["Panda", 3], ["Koala", 3], ["Jegesmedve", 3], ["Rozmár", 3], ["Fóka", 3], ["Teve", 3], ["Láma", 3], ["Alpaka", 3], ["Bölény", 3], ["Jak", 3], ["Gorilla", 3], ["Csimpánz", 3], ["Orángután", 3], ["Hiéna", 1.5], ["Sakál", 1.5], ["Hiúz", 1.5], ["Puma", 1.5], ["Jaguár", 1.5], ["Ocelot", 1.5], ["Tapír", 1.5], ["Lajhár", 1.5], ["Hangyász", 1.5], ["Nyérc", 1.5], ["Görény", 1.5], ["Hermelin", 1.5], ["Coboly", 1.5], ["Mongúz", 1.5], ["Szurikáta", 1.5], ["Gazella", 1.5], ["Antilop", 1.5], ["Gnú", 1.5], ["Hörcsög", 0.7], ["Ürge", 0.7], ["Tasmán ördög", 0.7], ["Vombat", 0.7], ["Csőrös emlős", 0.7, "ornitorinkusz"], ["Okapi", 0.7], ["Narvál", 0.7], ["Manátusz", 0.7], ["Pangolin", 0.7], ["Kinkaju", 0.7], ["Aye-aye", 0.2], ["Binturong", 0.2], ["Fossza", 0.2], ["Dugong", 0.2]], "wd": {"d": "mammal|rodent|carnivor|primate|bat|whale|dolphin|breed"}, "c": "allat", "h": "emlős|rágcsáló|ragadozó|főemlős|patás|denevér|állat|faj|családjába"},
  {"p": "Nevezz meg egy rovart!", "a": [["Méh", 12], ["Légy", 12], ["Szúnyog", 12], ["Hangya", 12], ["Darázs", 12], ["Pillangó", 12], ["Katica", 12], ["Szöcske", 12], ["Szitakötő", 12], ["Bogár", 12], ["Lepke", 6], ["Tücsök", 6], ["Poszméh", 6], ["Szarvasbogár", 6], ["Cserebogár", 6], ["Csótány", 6], ["Bolha", 6], ["Tetű", 6], ["Moly", 6], ["Kabóca", 6], ["Fülbemászó", 6], ["Sáska", 3], ["Imádkozó sáska", 3], ["Botsáska", 3], ["Lótücsök", 3], ["Hangyaleső", 3], ["Szúbogár", 3], ["Ganajtúró", 3], ["Aranybogár", 3], ["Levéltetű", 3], ["Poloska", 3], ["Kérész", 3], ["Álkérész", 1.5], ["Tűzlepke", 1.5], ["Pávaszem", 1.5], ["Atlaszlepke", 1.5], ["Halálfejes lepke", 1.5], ["Ászka", 1.5], ["Tripsz", 1.5], ["Cikád", 1.5], ["Fürkész", 0.7], ["Pajzstetű", 0.7]], "wd": {"d": "insect|beetle|butterfly|moth|bee|wasp|ant|fly|mosquito|cricket|grasshopper|dragonfly|bug|aphid"}, "c": "allat", "h": "rovar|bogár|lepke|hártyásszárnyú|légy|szöcske|kétszárnyú|rend"},
  {"p": "Nevezz meg egy dinoszauruszt!", "a": [["Tyrannosaurus rex", 12, "t-rex|t rex|tirannoszaurusz"], ["Triceratops", 12], ["Velociraptor", 12], ["Brontosaurus", 12], ["Stegosaurus", 12], ["Diplodocus", 6], ["Brachiosaurus", 6], ["Spinosaurus", 6], ["Ankylosaurus", 6], ["Allosaurus", 6], ["Iguanodon", 6], ["Parasaurolophus", 6], ["Pachycephalosaurus", 3], ["Compsognathus", 3], ["Archaeopteryx", 3], ["Apatosaurus", 3], ["Carnotaurus", 3], ["Giganotosaurus", 3], ["Megalosaurus", 3], ["Dilophosaurus", 3], ["Gallimimus", 3], ["Therizinosaurus", 1.5], ["Oviraptor", 1.5], ["Baryonyx", 1.5], ["Argentinosaurus", 1.5], ["Microraptor", 1.5], ["Utahraptor", 1.5], ["Edmontosaurus", 1.5], ["Maiasaura", 1.5], ["Deinonychus", 1.5], ["Coelophysis", 1.5], ["Mamenchisaurus", 0.7], ["Kentrosaurus", 0.7], ["Plateosaurus", 0.7], ["Camarasaurus", 0.7], ["Troodon", 0.7], ["Albertosaurus", 0.7], ["Styracosaurus", 0.7], ["Protoceratops", 0.7], ["Eoraptor", 0.2], ["Herrerasaurus", 0.2], ["Amargasaurus", 0.2], ["Nigersaurus", 0.2], ["Suchomimus", 0.2], ["Tarbosaurus", 0.2], ["Telmatosaurus", 0.2]], "wd": {"d": "dinosaur|theropod|sauropod|ornithischian|genus of"}, "c": "allat", "h": "dinoszaurusz|nemzetség|kréta|jura|triász"},
  {"p": "Nevezz meg egy égitestet!", "a": [["Nap", 12], ["Hold", 12], ["Mars", 12], ["Vénusz", 12], ["Jupiter", 12], ["Szaturnusz", 12], ["Merkúr", 12], ["Föld", 12], ["Uránusz", 12], ["Neptunusz", 12], ["Plútó", 12], ["Szíriusz", 6], ["Sarkcsillag", 6, "polaris"], ["Androméda-galaxis", 6], ["Tejút", 6], ["Halley-üstökös", 6, "halley"], ["Orion-köd", 6], ["Phobos", 6], ["Deimos", 6], ["Io", 6], ["Európa", 6], ["Ganymedes", 6], ["Callisto", 6], ["Titán", 6], ["Enceladus", 6], ["Triton", 6], ["Charon", 6], ["Ceres", 6], ["Proxima Centauri", 3], ["Betelgeuse", 3], ["Rigel", 3], ["Vega", 3], ["Aldebaran", 3], ["Arcturus", 3], ["Eris", 3], ["Makemake", 3], ["Haumea", 3], ["Mimas", 3], ["Dione", 3], ["Rhea", 3], ["Iapetus", 3], ["Oberon", 3], ["Titania", 3], ["Miranda", 3], ["Umbriel", 3], ["Ariel", 3], ["Nereid", 3], ["TRAPPIST-1", 1.5], ["Alfa Centauri", 1.5], ["Barnard-csillaga", 1.5], ["Wolf 359", 1.5], ["Tau Ceti", 1.5], ["Gliese 581", 1.5], ["Kepler-22b", 1.5]], "wd": {"d": "planet|star|moon|satellite|galaxy|comet|asteroid|nebula|constellation"}, "c": "tudomany", "h": "bolygó|hold|csillag|üstökös|galaxis|aszteroida|törpebolygó|égitest|csillagkép|köd"},
  {"p": "Nevezz meg egy járművet!", "a": [["Autó", 12], ["Busz", 12, "autóbusz"], ["Vonat", 12], ["Repülő", 12, "repülőgép"], ["Hajó", 12], ["Bicikli", 12, "kerékpár"], ["Motor", 12, "motorkerékpár"], ["Villamos", 12], ["Metró", 12], ["Taxi", 12], ["Teherautó", 12], ["Roller", 6], ["Kamion", 6], ["Tank", 6], ["Helikopter", 6], ["Traktor", 6], ["Troli", 6, "trolibusz"], ["Komp", 6], ["Vitorlás", 6], ["Csónak", 6], ["Kajak", 6], ["Kenu", 6], ["Szán", 6], ["Gördeszka", 6], ["Görkorcsolya", 6], ["Kocsi", 6], ["Szekér", 6], ["Mentőautó", 6], ["Tűzoltóautó", 6], ["Rendőrautó", 6], ["Léghajó", 3], ["Hőlégballon", 3, "ballon"], ["Űrhajó", 3], ["Rakéta", 3], ["Tengeralattjáró", 3], ["Jacht", 3], ["Ladik", 3], ["Kerekesszék", 3], ["Kismotor", 3], ["Quad", 3], ["Fogaskerekű", 3], ["Libegő", 3], ["Sikló", 3], ["Siklóernyő", 3], ["Segway", 3], ["Riksa", 3], ["Tuk-tuk", 3], ["Lovaskocsi", 3], ["Fiáker", 3], ["Hintó", 3], ["Gokart", 3], ["Hidrofoil", 1.5], ["Légpárnás hajó", 1.5], ["Kotrógép", 1.5], ["Daru", 1.5], ["Markológép", 1.5], ["Buldózer", 1.5], ["Úthenger", 1.5], ["Hókotró", 1.5], ["Dzsonka", 1.5], ["Gondola", 1.5], ["Monorail", 1.5], ["Drezina", 1.5], ["Zeppelin", 0.7], ["Cirkáló", 0.7], ["Anyahajó", 0.7], ["Teherhajó", 0.7], ["Gőzmozdony", 0.7], ["Gőzhajó", 0.7], ["Gyorsvonat", 0.7]], "wd": {"d": "vehicle|car|bus|train|aircraft|ship|boat|bicycle|motorcycle|truck|transport|helicopter|tram"}, "c": "targy", "h": "jármű|közlekedési|gépkocsi|autó|vonat|hajó|repülő|kerékpár|busz|motor"},
  {"p": "Nevezz meg egy szerszámot!", "a": [["Kalapács", 12], ["Csavarhúzó", 12], ["Fogó", 12], ["Fűrész", 12], ["Olló", 12], ["Véső", 12], ["Reszelő", 12], ["Csavarkulcs", 6], ["Franciakulcs", 6], ["Fúró", 6], ["Gyalu", 6], ["Vízmérték", 6], ["Mérőszalag", 6], ["Balta", 6], ["Csákány", 6], ["Ásó", 6], ["Kapa", 6], ["Gereblye", 6], ["Vasvilla", 6], ["Lapát", 6], ["Kasza", 6], ["Sarló", 6], ["Metszőolló", 6], ["Szögfogó", 3], ["Imbuszkulcs", 3], ["Villáskulcs", 3], ["Dugókulcs", 3], ["Fúrógép", 3], ["Csiszoló", 3], ["Flex", 3], ["Sarokcsiszoló", 3], ["Szike", 3], ["Spatulya", 3], ["Simító", 3], ["Kőműveskanál", 3], ["Sablon", 3], ["Satu", 3], ["Vonókés", 1.5], ["Tárcsás fűrész", 1.5], ["Szegecselő", 1.5], ["Pillanatszorító", 1.5], ["Hajlítógép", 1.5], ["Ráspoly", 1.5], ["Kézi gyalu", 1.5], ["Dörzsár", 0.7], ["Menetfúró", 0.7], ["Tolómérő", 0.7], ["Mikrométer", 0.7], ["Ékkulcs", 0.7]], "wd": {"d": "tool|hammer|saw|wrench|screwdriver|pliers|instrument|device"}, "c": "targy", "h": "szerszám|eszköz|kéziszerszám|gép|munkaeszköz"},
  {"p": "Nevezz meg egy konyhai eszközt!", "a": [["Kés", 12], ["Villa", 12], ["Kanál", 12], ["Tányér", 12], ["Pohár", 12], ["Serpenyő", 12], ["Fazék", 12], ["Lábas", 12], ["Tepsi", 12], ["Sodrófa", 12], ["Fakanál", 12], ["Merőkanál", 6], ["Habverő", 6], ["Reszelő", 6], ["Szita", 6], ["Tölcsér", 6], ["Evőpálcika", 6], ["Kávéfőző", 6], ["Turmixgép", 6], ["Botmixer", 6], ["Robotgép", 6], ["Húsdaráló", 6], ["Fokhagymanyomó", 6], ["Zöldségpucoló", 6], ["Palacsintasütő", 6], ["Kuktafazék", 6], ["Wok", 6], ["Mozsár", 6], ["Teáskanna", 6], ["Tálca", 6], ["Spatula", 6], ["Hőmérő", 3], ["Konzervnyitó", 3], ["Dugóhúzó", 3], ["Tésztaszűrő", 3], ["Késélező", 3], ["Kenyérvágó", 3], ["Szeletelő", 3], ["Gyümölcscentrifuga", 3], ["Vízforraló", 3], ["Kenyérpirító", 3], ["Mikrohullámú sütő", 3, "mikró"], ["Fagyasztó", 3], ["Mosogatógép", 3], ["Szószkanál", 1.5], ["Pástétomforma", 1.5], ["Hústűző", 1.5], ["Gombóckiszúró", 1.5], ["Citrusprés", 1.5], ["Pizzavágó", 1.5], ["Tésztagép", 1.5], ["Kuglófforma", 1.5], ["Perecsütő", 1.5]], "wd": {"d": "kitchen|utensil|cookware|appliance|tool|cutlery|tableware|pan|pot"}, "c": "targy", "h": "konyha|eszköz|edény|háztartási|készülék|evőeszköz"},
  {"p": "Nevezz meg egy foglalkozást!", "a": [["Tanár", 12], ["Orvos", 12], ["Ápoló", 12], ["Rendőr", 12], ["Tűzoltó", 12], ["Pék", 12], ["Szakács", 12], ["Pincér", 12], ["Sofőr", 12], ["Építész", 12], ["Villanyszerelő", 12], ["Programozó", 12], ["Mérnök", 12], ["Ügyvéd", 12], ["Bíró", 12], ["Fodrász", 12], ["Eladó", 12], ["Gazdálkodó", 6, "farmer"], ["Ács", 6], ["Asztalos", 6], ["Kőműves", 6], ["Szobafestő", 6], ["Vízvezeték-szerelő", 6, "vízszerelő"], ["Kovács", 6], ["Cipész", 6], ["Szabó", 6], ["Hentes", 6], ["Halász", 6], ["Pásztor", 6], ["Postás", 6], ["Pilóta", 6], ["Színész", 6], ["Zenész", 6], ["Festő", 6], ["Író", 6], ["Újságíró", 6], ["Fotós", 6], ["Gyógyszerész", 6], ["Fogorvos", 6], ["Állatorvos", 6], ["Kémikus", 3], ["Fizikus", 3], ["Csillagász", 3], ["Régész", 3], ["Történész", 3], ["Mentős", 3], ["Katona", 3], ["Matróz", 3], ["Kéményseprő", 3], ["Bányász", 3], ["Üvegfúvó", 3], ["Kosárfonó", 3], ["Fazekas", 3], ["Kerékgyártó", 3], ["Bognár", 3], ["Molnár", 3], ["Pszichológus", 3], ["Könyvelő", 3], ["Titkár", 3], ["Recepciós", 3], ["Takarító", 3], ["Biztonsági őr", 3], ["Gemológus", 1.5], ["Szőlész", 1.5], ["Borász", 1.5], ["Méhész", 1.5], ["Erdész", 1.5], ["Vadász", 1.5], ["Halőr", 1.5], ["Kőfaragó", 1.5], ["Hímző", 1.5], ["Cukrász", 1.5], ["Gyorsíró", 1.5], ["Fordító", 1.5], ["Tolmács", 1.5], ["Műszerész", 0.7], ["Órás", 0.7], ["Ötvös", 0.7], ["Kalapos", 0.7], ["Csizmadia", 0.7], ["Takács", 0.7], ["Tímár", 0.7], ["Szíjgyártó", 0.7], ["Kádár", 0.7], ["Ostyasütő", 0.7]], "wd": {"d": "occupation|profession|job|worker|trade|craft"}, "c": "tudomany", "h": "foglalkozás|szakma|mesterség|munka|hivatás|dolgozó"},
  {"p": "Nevezz meg egy iskolai tantárgyat!", "a": [["Matematika", 12, "matek"], ["Magyar", 12], ["Történelem", 12], ["Fizika", 12], ["Kémia", 12], ["Biológia", 12], ["Földrajz", 12], ["Angol", 12], ["Német", 12], ["Ének", 12], ["Rajz", 12], ["Testnevelés", 12], ["Informatika", 12], ["Technika", 6], ["Irodalom", 6], ["Nyelvtan", 6], ["Erkölcstan", 6], ["Hittan", 6], ["Osztályfőnöki", 6], ["Latin", 6], ["Francia", 6], ["Spanyol", 6], ["Természetismeret", 6], ["Környezetismeret", 6], ["Olvasás", 6], ["Írás", 6], ["Művészettörténet", 3], ["Filozófia", 3], ["Pszichológia", 3], ["Közgazdaságtan", 3], ["Etika", 3], ["Dráma", 3], ["Mozgóképkultúra", 3], ["Tánc", 3], ["Számtan", 3], ["Háztartástan", 3], ["Ábrázoló geometria", 1.5], ["Statisztika", 1.5], ["Jog", 1.5], ["Szociológia", 1.5], ["Logika", 1.5], ["Retorika", 1.5], ["Kézügyesség", 1.5], ["Asztronómia", 0.7], ["Gépírás", 0.7], ["Ókori görög", 0.7], ["Héber", 0.7]], "wd": {"d": "academic discipline|subject|science|field of study|branch"}, "c": "tudomany", "h": "tudomány|tantárgy|tudományág|iskolai|tanulmány|oktatás|nyelv"},
  {"p": "Nevezz meg egy testrészt!", "a": [["Fej", 12], ["Haj", 12], ["Szem", 12], ["Orr", 12], ["Száj", 12], ["Fül", 12], ["Nyak", 12], ["Váll", 12], ["Kar", 12], ["Kéz", 12], ["Ujj", 12], ["Mellkas", 12], ["Has", 12], ["Hát", 12], ["Láb", 12], ["Térd", 12], ["Boka", 12], ["Talp", 12], ["Lábujj", 12], ["Comb", 6], ["Könyök", 6], ["Csukló", 6], ["Fog", 6], ["Nyelv", 6], ["Ajak", 6], ["Áll", 6], ["Homlok", 6], ["Arc", 6], ["Szemöldök", 6], ["Szempilla", 6], ["Köldök", 6], ["Derék", 6], ["Csípő", 6], ["Sarok", 6], ["Lábszár", 6], ["Alkar", 6], ["Felkar", 6], ["Tenyér", 6], ["Köröm", 6], ["Hüvelykujj", 6], ["Mutatóujj", 6], ["Halánték", 3], ["Torok", 3], ["Gége", 3], ["Orrcimpa", 3], ["Pofa", 3], ["Orrlyuk", 3], ["Fülcimpa", 3], ["Állkapocs", 3], ["Lapocka", 3], ["Kulcscsont", 3], ["Gerinc", 3], ["Ágyék", 3], ["Vádli", 3], ["Belső comb", 3], ["Nyakszirt", 3], ["Tarkó", 3], ["Orrnyereg", 1.5], ["Szemgolyó", 1.5], ["Pupilla", 1.5], ["Szivárványhártya", 1.5], ["Ínhüvely", 1.5], ["Kisujj", 1.5], ["Gyűrűsujj", 1.5], ["Középső ujj", 1.5], ["Hüvelykujjtőpercs", 1.5], ["Dobhártya", 0.7], ["Fülkagyló", 0.7], ["Nyelvcsap", 0.7], ["Lágyék", 0.7], ["Térdkalács", 0.7], ["Sarokcsont", 0.7]], "wd": {"d": "body|anatomy|anatomical|organ|bone|muscle|limb|part of"}, "c": "tudomany", "h": "test|testrész|szerv|csont|izom|anatómia|végtag|ember"},
  {"p": "Nevezz meg egy zenei műfajt!", "a": [["Pop", 12], ["Rock", 12], ["Jazz", 12], ["Metál", 12], ["Rap", 12], ["Hip-hop", 12], ["Techno", 12], ["House", 12], ["Country", 12], ["Blues", 12], ["Reggae", 12], ["Klasszikus", 12], ["Opera", 6], ["Folk", 6], ["Punk", 6], ["Disco", 6], ["Soul", 6], ["Funk", 6], ["R&B", 6], ["Latin", 6], ["Szving", 6, "swing"], ["Ska", 6], ["Grunge", 6], ["Indie", 6], ["Elektronikus", 6], ["Dubstep", 6], ["Drum and bass", 6], ["Trance", 6], ["Hard rock", 6], ["Gospel", 6], ["Bossa nova", 3], ["Flamenco", 3], ["Tangó", 3], ["Népzene", 3], ["Operett", 3], ["Alternatív", 3], ["Death metal", 3], ["Black metal", 3], ["Gregorián", 3], ["Ambient", 3], ["Lo-fi", 3], ["Trap", 3], ["Fado", 1.5], ["Polka", 1.5], ["Valcer", 1.5], ["Mazurka", 1.5], ["Csárdás", 1.5], ["Verbunkos", 1.5], ["Zydeco", 1.5], ["Bluegrass", 1.5], ["Chanson", 1.5], ["Throat singing", 0.7], ["Kantele", 0.7], ["Qawwali", 0.7], ["Gamelan", 0.7], ["Rembetiko", 0.7]], "wd": {"d": "music genre|genre|style of music|musical"}, "c": "kultura", "h": "műfaj|zenei|zenestílus|stílus|zene"},
  {"p": "Nevezz meg egy tengert vagy óceánt!", "a": [["Atlanti-óceán", 12], ["Csendes-óceán", 12], ["Indiai-óceán", 12], ["Földközi-tenger", 12], ["Fekete-tenger", 12], ["Adriai-tenger", 12, "adria"], ["Északi-sarki-óceán", 6], ["Balti-tenger", 6], ["Északi-tenger", 6], ["Vörös-tenger", 6], ["Holt-tenger", 6], ["Karib-tenger", 6], ["Dél-kínai-tenger", 6], ["Japán-tenger", 6], ["Égei-tenger", 6], ["Jón-tenger", 3], ["Tirrén-tenger", 3], ["Ligur-tenger", 3], ["Azovi-tenger", 3], ["Márvány-tenger", 3], ["Fehér-tenger", 3], ["Barents-tenger", 3], ["Bering-tenger", 3], ["Arab-tenger", 3], ["Sárga-tenger", 3], ["Koral-tenger", 1.5], ["Tasman-tenger", 1.5], ["Timor-tenger", 1.5], ["Szargasszó-tenger", 1.5], ["Ross-tenger", 1.5], ["Weddell-tenger", 1.5], ["Labrador-tenger", 1.5], ["Norvég-tenger", 1.5], ["Kara-tenger", 1.5], ["Beaufort-tenger", 1.5], ["Laptyev-tenger", 0.7], ["Ohotszki-tenger", 0.7], ["Kelet-szibériai-tenger", 0.7], ["Chukcs-tenger", 0.7], ["Szulu-tenger", 0.7]], "wd": {"p31": ["Q165", "Q9430", "Q37901"], "d": "sea|ocean|gulf|bay"}, "c": "termeszetfold", "h": "tenger|óceán|öböl"},
  {"p": "Nevezz meg egy szigetet!", "a": [["Szicília", 12], ["Szardínia", 12], ["Korzika", 12], ["Málta", 12], ["Ciprus", 12], ["Kréta", 12], ["Mallorca", 12], ["Ibiza", 12], ["Izland", 12], ["Írország", 12], ["Nagy-Britannia", 12], ["Grönland", 12], ["Hawaii", 12], ["Madagaszkár", 12], ["Kuba", 12], ["Rodosz", 6], ["Korfu", 6], ["Menorca", 6], ["Madeira", 6], ["Bali", 6], ["Jáva", 6], ["Szumátra", 6], ["Borneó", 6], ["Jamaica", 6], ["Haiti", 6], ["Tahiti", 6], ["Tasmania", 6], ["Szahalin", 6], ["Hokkaidó", 6], ["Honshu", 6], ["Srí Lanka", 6], ["Zanzibár", 6], ["Santorini", 6], ["Mykonos", 6], ["Capri", 6], ["Elba", 3], ["Wight-sziget", 3], ["Man-sziget", 3], ["Gotland", 3], ["Bornholm", 3], ["Rügen", 3], ["Csepel", 3], ["Szentendrei-sziget", 3], ["Margit-sziget", 3], ["Hajógyári-sziget", 3], ["Óbudai-sziget", 3], ["Fidzsi-szigetek", 3], ["Húsvét-sziget", 3], ["Galápagos", 3], ["Helgoland", 1.5], ["Feröer-szigetek", 1.5, "feroer"], ["Lampedusa", 1.5], ["Kyushu", 1.5], ["Shikoku", 1.5], ["Hiiumaa", 1.5], ["Saaremaa", 1.5], ["Lofoten", 1.5]], "wd": {"p31": ["Q23442"], "d": "island|archipelago|isle"}, "c": "termeszetfold", "h": "sziget|szigetcsoport|félsziget"},
  {"p": "Nevezz meg egy magyar megyét!", "a": [["Pest", 12], ["Borsod-Abaúj-Zemplén", 12, "borsod"], ["Hajdú-Bihar", 12], ["Szabolcs-Szatmár-Bereg", 6, "szabolcs"], ["Fejér", 12], ["Veszprém", 6], ["Győr-Moson-Sopron", 12], ["Zala", 6], ["Somogy", 12], ["Baranya", 6], ["Jász-Nagykun-Szolnok", 6], ["Heves", 6], ["Nógrád", 0.7], ["Komárom-Esztergom", 0.7], ["Vas", 3], ["Tolna", 3], ["Bács-Kiskun", 6], ["Csongrád-Csanád", 0.7, "csongrad"], ["Békés", 3]], "wd": {"d": "county|Hungary"}, "c": "helyek", "h": "megye|vármegye"},
  {"p": "Nevezz meg egy nyelvet!", "a": [["Magyar", 12], ["Angol", 12], ["Német", 12], ["Francia", 12], ["Spanyol", 12], ["Olasz", 12], ["Orosz", 12], ["Kínai", 12], ["Japán", 12], ["Arab", 12], ["Portugál", 6], ["Török", 6], ["Hindi", 6], ["Koreai", 6], ["Lengyel", 6], ["Holland", 6], ["Svéd", 6], ["Dán", 6], ["Norvég", 6], ["Finn", 6], ["Görög", 6], ["Héber", 6], ["Román", 6], ["Cseh", 6], ["Szlovák", 6], ["Szerb", 6], ["Horvát", 6], ["Bolgár", 6], ["Ukrán", 6], ["Latin", 6], ["Észt", 3], ["Lett", 3], ["Litván", 3], ["Albán", 3], ["Thai", 3], ["Vietnami", 3], ["Indonéz", 3], ["Perzsa", 3], ["Szuahéli", 3], ["Eszperantó", 3], ["Katalán", 3], ["Baszk", 3], ["Ír", 3], ["Walesi", 3], ["Izlandi", 3], ["Máltai", 3], ["Jiddis", 3], ["Maori", 1.5], ["Zulu", 1.5], ["Tibeti", 1.5], ["Mongol", 1.5], ["Urdu", 1.5], ["Bengáli", 1.5], ["Tamil", 1.5], ["Romani", 1.5], ["Szlovén", 1.5], ["Macedón", 1.5], ["Grúz", 1.5], ["Örmény", 1.5], ["Okszitán", 0.7], ["Szardíniai", 0.7], ["Feröeri", 0.7], ["Számi", 0.7], ["Kurd", 0.7], ["Pastu", 0.7], ["Hausza", 0.7], ["Amhara", 0.7], ["Navahó", 0.7], ["Guarani", 0.7], ["Kecsua", 0.7]], "wd": {"p31": ["Q34770", "Q1288568"], "d": "language|dialect"}, "c": "kultura", "h": "nyelv|nyelvcsalád|nyelvjárás|beszélik"},
  {"p": "Nevezz meg egy pénznemet!", "a": [["Forint", 12], ["Euró", 12], ["Dollár", 12, "amerikai dollár|usd"], ["Font", 12, "angol font"], ["Jen", 12, "japán jen"], ["Frank", 6, "svájci frank"], ["Cseh korona", 6, "korona"], ["Zloty", 6], ["Rubel", 6], ["Jüan", 6, "renminbi"], ["Rúpia", 6], ["Lej", 6, "román lej"], ["Dinár", 6], ["Lira", 6, "török líra"], ["Peso", 6], ["Real", 6, "brazil real"], ["Won", 6], ["Baht", 6], ["Dirham", 3], ["Rand", 3], ["Dán korona", 3], ["Svéd korona", 3], ["Norvég korona", 3], ["Kanadai dollár", 3], ["Ausztrál dollár", 3], ["Hrivnya", 3], ["Leva", 3, "bolgár leva"], ["Kuna", 1.5], ["Lari", 1.5], ["Dram", 1.5], ["Tenge", 1.5], ["Kwacha", 0.7], ["Naira", 0.7], ["Birr", 0.7], ["Cedi", 0.7], ["Shilling", 0.7], ["Riyal", 0.7], ["Rial", 0.7], ["Taka", 0.7]], "wd": {"p31": ["Q8142"], "d": "currency|monetary|money|coin"}, "c": "kultura", "h": "pénznem|fizetőeszköz|valuta|pénz|érme"},
  {"p": "Nevezz meg egy hüllőt vagy kétéltűt!", "a": [["Béka", 12], ["Varangy", 12], ["Gyík", 12], ["Kígyó", 12], ["Teknős", 12], ["Krokodil", 12], ["Gekkó", 12], ["Kaméleon", 12], ["Szalamandra", 12], ["Gőte", 12], ["Aligátor", 6], ["Iguána", 6], ["Pitón", 6], ["Kobra", 6], ["Vipera", 6], ["Keresztes vipera", 6], ["Rézsikló", 6], ["Vízisikló", 6], ["Zöld gyík", 6], ["Fürge gyík", 6], ["Mocsári teknős", 6], ["Varánusz", 6], ["Anakonda", 6], ["Boa", 6], ["Csörgőkígyó", 6], ["Komodói varánusz", 3], ["Mamba", 3], ["Axolotl", 3], ["Tarajos gőte", 3], ["Foltos szalamandra", 3], ["Levelibéka", 3], ["Nílusi krokodil", 3], ["Gaviál", 3], ["Szakállas agáma", 3], ["Tuatara", 3], ["Taipán", 1.5], ["Szarvas vipera", 1.5], ["Gyémánthátú csörgőkígyó", 1.5], ["Madagaszkári levélfarkú gekkó", 1.5], ["Bőrhátú tengeri teknős", 1.5], ["Tengeri iguána", 1.5], ["Óriás szalamandra", 1.5]], "wd": {"d": "reptile|amphibian|frog|toad|lizard|snake|turtle|salamander|newt|gecko|crocodil"}, "c": "allat", "h": "hüllő|kétéltű|béka|gyík|kígyó|teknős|krokodil|szalamandra|gőte|faj"},
  {"p": "Nevezz meg egy halat!", "wd": {"d": "fish|shark|ray|eel|salmon|trout|carp|perch|pike|tuna|cod|herring"}, "a": [["Ponty", 12], ["Harcsa", 12], ["Csuka", 12], ["Süllő", 12], ["Keszeg", 12], ["Pisztráng", 12], ["Lazac", 12], ["Tonhal", 12], ["Hering", 12], ["Compó", 6], ["Márna", 6], ["Balin", 6], ["Domolykó", 6], ["Fogas", 6], ["Angolna", 6], ["Tőkehal", 6], ["Szardínia", 6], ["Makréla", 6], ["Busa", 6], ["Amur", 6], ["Sügér", 6], ["Kárász", 6], ["Cápa", 6], ["Törpeharcsa", 3], ["Tok", 3], ["Viza", 3], ["Dévérkeszeg", 3], ["Garda", 3], ["Menyhal", 3], ["Naphal", 3], ["Bodorka", 3], ["Aranyhal", 3], ["Koi", 3], ["Szardella", 3], ["Pangasius", 3], ["Tilápia", 3], ["Barramundi", 3], ["Rája", 3], ["Piranha", 1.5], ["Kardhal", 1.5], ["Lepényhal", 1.5], ["Rombuszhal", 1.5], ["Tengeri sügér", 1.5], ["Fürge cselle", 1.5], ["Ördöghal", 0.7], ["Holdhal", 0.7], ["Szentpéterhal", 0.7], ["Csíkhal", 0.7], ["Papagájhal", 0.7], ["Bohóchal", 0.7], ["Latimeria", 0.2], ["Elektromos angolna", 0.2], ["Orfe", 0.2]], "c": "allat", "h": "hal|halfaj|csontoshal|porcos|sugarasúszójú"},
  {"p": "Nevezz meg egy kutyafajtát!", "wd": {"d": "dog|breed|hound|terrier|retriever|spaniel|shepherd"}, "a": [["Labrador", 12], ["Puli", 12], ["Német juhász", 12], ["Golden retriever", 12], ["Tacskó", 12], ["Bulldog", 12], ["Husky", 12], ["Uszkár", 12], ["Komondor", 6], ["Vizsla", 6], ["Kuvasz", 6], ["Pumi", 6], ["Mudi", 6], ["Dalmata", 6], ["Dobermann", 6], ["Rottweiler", 6], ["Boxer", 6], ["Beagle", 6], ["Csivava", 6], ["Spániel", 6], ["Pitbull", 6], ["Berni pásztorkutya", 6], ["Dán dog", 6], ["Agár", 6], ["Cocker spániel", 6], ["Yorkshire terrier", 6], ["Foxterrier", 6], ["Shiba inu", 6], ["Basset", 3], ["Bernáthegyi", 3], ["Szent Bernát", 3], ["Mopsz", 3], ["Francia bulldog", 3], ["Ír szetter", 3], ["Collie", 3], ["Border collie", 3], ["Mastiff", 3], ["Newfoundlandi", 3], ["Pomerániai", 3], ["Szamojéd", 3], ["Malamut", 3], ["Kelpie", 3], ["Whippet", 3], ["Szalukí", 3], ["Afgán agár", 3], ["Dingó", 3], ["Erdélyi kopó", 1.5], ["Magyar agár", 1.5], ["Borzoi", 1.5], ["Tibeti masztiff", 1.5], ["Akita", 1.5], ["Chow chow", 1.5], ["Shar pei", 1.5], ["Beauceron", 1.5], ["Cane corso", 1.5], ["Rhodéziai ridgeback", 1.5], ["Lagotto romagnolo", 1.5], ["Xoloitzcuintle", 0.7], ["Azawakh", 0.7], ["Basenji", 0.7], ["Lundehund", 0.7], ["Kishu inu", 0.7]], "c": "allat", "h": "kutya|kutyafajta|terrier|vadászkutya|juhászkutya|fajta"},
  {"p": "Nevezz meg egy macskafajtát!", "wd": {"d": "cat|breed|feline"}, "a": [["Perzsa", 12], ["Sziámi", 12], ["Maine coon", 12], ["Bengáli", 12], ["Ragdoll", 12], ["Brit rövidszőrű", 12], ["Szfinx", 6], ["Orosz kék", 6], ["Norvég erdei", 6], ["Abesszin", 6], ["Burmai", 6], ["Skót lógófülű", 6], ["Devon rex", 6], ["Cornish rex", 6], ["Szibériai", 6], ["Egzotikus rövidszőrű", 6], ["Himalájai", 3], ["Török angóra", 3], ["Savannah", 3], ["Bombay", 3], ["Chartreux", 3], ["Ocicat", 3], ["Egyiptomi mau", 3], ["Tonkini", 3], ["Szomáli", 3], ["Laperm", 1.5], ["Korat", 1.5], ["Manx", 1.5], ["Kurilian bobtail", 1.5], ["Japán bobtail", 1.5], ["Peterbald", 1.5], ["Munchkin", 1.5], ["Toyger", 0.7], ["Serengeti", 0.7], ["Pixiebob", 0.7], ["Selkirk rex", 0.7]], "c": "allat", "h": "macska|macskafajta|házimacska|fajta"},
  {"p": "Nevezz meg egy gombát!", "wd": {"d": "mushroom|fungus|fungi|edible"}, "a": [["Csiperke", 12], ["Vargánya", 12], ["Rókagomba", 12], ["Laskagomba", 12], ["Szarvasgomba", 12], ["Kucsmagomba", 12], ["Gyilkos galóca", 12], ["Légyölő galóca", 12], ["Őzlábgomba", 12], ["Pöfeteg", 12], ["Shiitake", 6], ["Szegfűgomba", 6], ["Tinóru", 6], ["Tölcsérgomba", 6], ["Gyöngyházlaskagomba", 6], ["Fehér galóca", 6], ["Fenyőpereszke", 3], ["Kerti csiperke", 3], ["Enoki", 3], ["Maitake", 3], ["Reishi", 3], ["Cordyceps", 1.5]], "c": "novenyek", "h": "gomba|taplógomba|tönkös|kalaposgomba|ehető|mérgező"},
  {"p": "Nevezz meg egy bútort!", "wd": {"d": "furniture|chair|table|bed|cabinet|sofa|seat|desk|shelf"}, "a": [["Asztal", 12], ["Szék", 12], ["Ágy", 12], ["Szekrény", 12], ["Kanapé", 12], ["Fotel", 12], ["Polc", 12], ["Íróasztal", 12], ["Komód", 12], ["Heverő", 6], ["Dohányzóasztal", 6], ["Éjjeliszekrény", 6], ["Könyvespolc", 6], ["Tálalószekrény", 6], ["Étkezőasztal", 6], ["Pad", 6], ["Puff", 6], ["Vitrin", 3], ["Konzolasztal", 3], ["Sarokpad", 3], ["Gardrób", 3], ["Bárszék", 3], ["Hintaszék", 3], ["Függőágy", 3], ["Kiságy", 3], ["Emeletes ágy", 3], ["Franciaágy", 3], ["Pelenkázó", 3], ["Chesterfield", 1.5], ["Kredenc", 1.5], ["Sublót", 1.5], ["Ládapad", 1.5], ["Díványasztal", 1.5], ["Fésülködőasztal", 1.5]], "c": "targy", "h": "bútor|szék|asztal|ágy|szekrény|ülőbútor|berendezés"},
  {"p": "Nevezz meg egy ékszert vagy drágakövet!", "wd": {"d": "gem|gemstone|mineral|precious|jewel|metal|quartz|stone"}, "a": [["Gyémánt", 12], ["Smaragd", 12], ["Rubin", 12], ["Zafír", 12], ["Gyöngy", 12], ["Arany", 12], ["Ezüst", 12], ["Opál", 12], ["Ametiszt", 12], ["Topáz", 12], ["Gránát", 6], ["Türkiz", 6], ["Achát", 6], ["Borostyán", 6], ["Jade", 6], ["Jáspis", 6], ["Holdkő", 6], ["Lápis lazuli", 6], ["Citrin", 6], ["Onix", 6], ["Korall", 6], ["Akvamarin", 6], ["Platina", 6], ["Turmalin", 3], ["Peridot", 3], ["Alexandrit", 3], ["Tanzanit", 3], ["Spinell", 3], ["Malachit", 3], ["Hegyikristály", 3], ["Rózsakvarc", 3], ["Kalcedon", 3], ["Obszidián", 3], ["Pirit", 3], ["Fluorit", 3], ["Moissanit", 1.5], ["Zirkon", 1.5], ["Benitoit", 1.5], ["Jeremejevit", 1.5], ["Painit", 1.5], ["Rodonit", 1.5], ["Larimar", 1.5], ["Sugilit", 1.5], ["Charoit", 1.5]], "c": "targy", "h": "ékszer|drágakő|féldrágakő|ásvány|kő|nemesfém|fém"},
  {"p": "Nevezz meg egy társasjátékot vagy kártyajátékot!", "wd": {"d": "game|board game|card game|tile game|strategy"}, "a": [["Sakk", 12], ["Póker", 12], ["Römi", 12], ["Uno", 12], ["Monopoly", 12], ["Activity", 12], ["Malom", 12], ["Dáma", 12], ["Scrabble", 12], ["Ulti", 6], ["Snapszer", 6], ["Tarokk", 6], ["Kanaszta", 6], ["Bridzs", 6], ["Pasziánsz", 6], ["Backgammon", 6], ["Go", 6], ["Mah-jong", 6], ["Dominó", 6], ["Jenga", 6], ["Twister", 6], ["Catan", 6], ["Risk", 6], ["Cluedo", 6], ["Ki nevet a végén", 3], ["Barkochba", 3], ["Memória", 3], ["Quarto", 3], ["Mikado", 3], ["Bingo", 3], ["Rummikub", 3], ["Dixit", 3], ["Pandemic", 3], ["Ticket to Ride", 3], ["Azul", 3], ["Splendor", 3], ["Kingdomino", 3], ["Hanabi", 1.5], ["Agricola", 1.5], ["Terraforming Mars", 1.5], ["Gloomhaven", 1.5], ["Twilight Struggle", 1.5]], "c": "kultura", "h": "játék|társasjáték|kártyajáték|stratégiai|kártya"},
  {"p": "Nevezz meg egy magyar költőt vagy írót!", "wd": {"d": "poet|writer|novelist|author|playwright|dramatist"}, "a": [["Petőfi Sándor", 12, "petofi"], ["Arany János", 12, "arany"], ["Jókai Mór", 12, "jokai"], ["Ady Endre", 12, "ady"], ["József Attila", 12], ["Móricz Zsigmond", 12], ["Kosztolányi Dezső", 12], ["Mikszáth Kálmán", 12], ["Babits Mihály", 12], ["Radnóti Miklós", 12], ["Vörösmarty Mihály", 6], ["Madách Imre", 6], ["Kisfaludy Sándor", 6], ["Berzsenyi Dániel", 6], ["Csokonai Vitéz Mihály", 6], ["Illyés Gyula", 6], ["Weöres Sándor", 6], ["Nagy László", 6], ["Karinthy Frigyes", 6], ["Gárdonyi Géza", 6], ["Tóth Árpád", 6], ["Márai Sándor", 6], ["Örkény István", 6], ["Szabó Magda", 6], ["Kertész Imre", 6], ["Esterházy Péter", 6], ["Krúdy Gyula", 3], ["Tömörkény István", 3], ["Kassák Lajos", 3], ["Pilinszky János", 3], ["Nemes Nagy Ágnes", 3], ["Szabó Lőrinc", 3], ["Mándy Iván", 3], ["Déry Tibor", 3], ["Füst Milán", 3], ["Lázár Ervin", 3], ["Fekete István", 3], ["Rejtő Jenő", 3], ["Kányádi Sándor", 3], ["Sütő András", 3], ["Tamási Áron", 3], ["Wass Albert", 3], ["Zrínyi Miklós", 1.5], ["Balassi Bálint", 1.5], ["Tinódi Lantos Sebestyén", 1.5], ["Janus Pannonius", 1.5], ["Mikes Kelemen", 1.5], ["Katona József", 1.5], ["Kazinczy Ferenc", 1.5], ["Tompa Mihály", 1.5], ["Reviczky Gyula", 1.5], ["Vajda János", 1.5], ["Juhász Gyula", 1.5], ["Dsida Jenő", 1.5], ["Faludi Ferenc", 0.7], ["Pázmány Péter", 0.7], ["Bornemisza Péter", 0.7], ["Gyöngyösi István", 0.7], ["Dayka Gábor", 0.7]], "c": "emberek", "h": "költő|író|drámaíró|novellista|regényíró|szerző|publicista"},
  {"p": "Nevezz meg egy zeneszerzőt!", "wd": {"d": "composer"}, "a": [["Bach", 12], ["Mozart", 12], ["Beethoven", 12], ["Chopin", 12], ["Liszt Ferenc", 12, "liszt"], ["Bartók Béla", 12, "bartok"], ["Kodály Zoltán", 12, "kodaly"], ["Vivaldi", 12], ["Verdi", 12], ["Wagner", 12], ["Csajkovszkij", 12, "tchaikovsky"], ["Haydn", 6], ["Schubert", 6], ["Schumann", 6], ["Brahms", 6], ["Debussy", 6], ["Ravel", 6], ["Händel", 6], ["Puccini", 6], ["Rossini", 6], ["Strauss", 6], ["Mahler", 6], ["Dvořák", 6], ["Grieg", 6], ["Sibelius", 6], ["Rahmanyinov", 6], ["Prokofjev", 6], ["Sosztakovics", 6], ["Sztravinszkij", 6], ["Erkel Ferenc", 3], ["Lehár Ferenc", 3], ["Kálmán Imre", 3], ["Dohnányi Ernő", 3], ["Ligeti György", 3], ["Kurtág György", 3], ["Monteverdi", 3], ["Purcell", 3], ["Telemann", 3], ["Paganini", 3], ["Bizet", 3], ["Offenbach", 3], ["Gershwin", 3], ["Copland", 3], ["Muszorgszkij", 3], ["Hacsaturján", 1.5], ["Janáček", 1.5], ["Smetana", 1.5], ["Gounod", 1.5], ["Fauré", 1.5], ["Satie", 1.5], ["Messiaen", 1.5], ["Britten", 1.5], ["Elgar", 1.5], ["Holst", 1.5], ["Albinoni", 1.5], ["Pachelbel", 1.5], ["Corelli", 1.5], ["Hildegard von Bingen", 0.7], ["Machaut", 0.7], ["Palestrina", 0.7], ["Josquin", 0.7], ["Dufay", 0.7], ["Gesualdo", 0.7], ["Scarlatti", 0.7]], "c": "emberek", "h": "zeneszerző|zongoraművész|karmester|szerző"},
  {"p": "Nevezz meg egy festőt!", "wd": {"d": "painter|artist"}, "a": [["Leonardo da Vinci", 12, "leonardo"], ["Picasso", 12], ["Van Gogh", 12], ["Monet", 12], ["Rembrandt", 12], ["Michelangelo", 12], ["Dalí", 12], ["Munkácsy Mihály", 12, "munkacsy"], ["Rubens", 6], ["Vermeer", 6], ["Raffaello", 6, "raphael|rafael"], ["Botticelli", 6], ["Goya", 6], ["Manet", 6], ["Renoir", 6], ["Cézanne", 6], ["Gauguin", 6], ["Matisse", 6], ["Klimt", 6], ["Munch", 6], ["Kandinsky", 6], ["Mondrian", 6], ["Warhol", 6], ["Szinyei Merse Pál", 6, "szinyei"], ["Csontváry Kosztka Tivadar", 6, "csontvary"], ["Paál László", 3], ["Rippl-Rónai József", 3, "rippl-ronai"], ["Gulácsy Lajos", 3], ["Egry József", 3], ["Vajda Lajos", 3], ["Vasarely", 3], ["Moholy-Nagy László", 3], ["Mednyánszky László", 3], ["Barabás Miklós", 3], ["Than Mór", 3], ["Zichy Mihály", 3], ["Madarász Viktor", 3], ["Benczúr Gyula", 3], ["Székely Bertalan", 3], ["Tiziano", 1.5], ["Caravaggio", 1.5], ["Velázquez", 1.5], ["El Greco", 1.5], ["Dürer", 1.5], ["Holbein", 1.5], ["Bosch", 1.5], ["Bruegel", 1.5], ["Turner", 1.5], ["Constable", 1.5], ["Degas", 1.5], ["Pissarro", 1.5], ["Sisley", 1.5], ["Toulouse-Lautrec", 1.5], ["Chagall", 1.5], ["Miró", 1.5], ["Magritte", 1.5], ["Pollock", 1.5], ["Rothko", 1.5], ["Hopper", 1.5], ["Frida Kahlo", 1.5, "kahlo"], ["Giotto", 0.7], ["Fra Angelico", 0.7], ["Masaccio", 0.7], ["Mantegna", 0.7], ["Tintoretto", 0.7], ["Veronese", 0.7], ["Canaletto", 0.7]], "c": "emberek", "h": "festő|festőművész|képzőművész|grafikus|szobrász|művész"},
  {"p": "Nevezz meg egy híres tudóst vagy feltalálót!", "wd": {"d": "physicist|scientist|inventor|chemist|mathematician|astronomer|engineer|biologist|physician|polymath"}, "a": [["Einstein", 12], ["Newton", 12], ["Tesla", 12], ["Edison", 12], ["Marie Curie", 12, "curie"], ["Galilei", 12], ["Darwin", 12], ["Pasteur", 12], ["Hawking", 12], ["Bell", 12], ["Kepler", 6], ["Kopernikusz", 6], ["Faraday", 6], ["Maxwell", 6], ["Bohr", 6], ["Heisenberg", 6], ["Planck", 6], ["Fermi", 6], ["Mengyelejev", 6], ["Pitagorasz", 6], ["Arkhimédész", 6], ["Eukleidész", 6], ["Gutenberg", 6], ["Watt", 6], ["Marconi", 6], ["Wright testvérek", 6, "wright"], ["Bolyai János", 3, "bolyai"], ["Neumann János", 3, "neumann"], ["Semmelweis Ignác", 3, "semmelweis"], ["Eötvös Loránd", 3, "eotvos"], ["Szent-Györgyi Albert", 3, "szent-gyorgyi"], ["Gábor Dénes", 3], ["Bíró László", 3], ["Rubik Ernő", 3, "rubik"], ["Kármán Tódor", 3, "karman"], ["Teller Ede", 3], ["Wigner Jenő", 3], ["Szilárd Leó", 3, "szilard"], ["Jedlik Ányos", 3, "jedlik"], ["Puskás Tivadar", 3], ["Kandó Kálmán", 3], ["Bláthy Ottó", 3], ["Irinyi János", 3], ["Hell Miksa", 3], ["Euler", 1.5], ["Gauss", 1.5], ["Riemann", 1.5], ["Fermat", 1.5], ["Pascal", 1.5], ["Descartes", 1.5], ["Leibniz", 1.5], ["Lavoisier", 1.5], ["Dalton", 1.5], ["Rutherford", 1.5], ["Hubble", 1.5], ["Sagan", 1.5], ["Turing", 1.5], ["Lovelace", 1.5], ["Babbage", 1.5], ["Hooke", 1.5], ["Boyle", 1.5], ["Volta", 1.5], ["Ampère", 1.5], ["Ohm", 1.5], ["Joule", 1.5], ["Kelvin", 1.5], ["Celsius", 1.5], ["Fahrenheit", 1.5], ["Al-Hvárizmi", 0.7], ["Hüpatia", 0.7], ["Eratosztenész", 0.7], ["Avicenna", 0.7], ["Tycho Brahe", 0.7], ["Mendel", 0.7], ["Lamarck", 0.7]], "c": "emberek", "h": "fizikus|kémikus|matematikus|feltaláló|tudós|csillagász|orvos|mérnök|biológus|filozófus|természettudós"},
  {"p": "Nevezz meg egy amerikai államot!", "wd": {"d": "state of the United States|U.S. state|state in the"}, "a": [["Kalifornia", 12], ["Texas", 12], ["New York", 12], ["Florida", 12], ["Hawaii", 12], ["Alaszka", 12, "alaska"], ["Nevada", 6], ["Arizona", 6], ["Colorado", 6], ["Washington", 6], ["Oregon", 6], ["Illinois", 6], ["Pennsylvania", 6], ["Ohio", 6], ["Michigan", 6], ["Georgia", 6], ["Massachusetts", 6], ["Virginia", 6], ["Louisiana", 6], ["Utah", 3], ["Új-Mexikó", 3], ["Montana", 3], ["Idaho", 3], ["Wyoming", 3], ["Minnesota", 3], ["Wisconsin", 3], ["Indiana", 3], ["Kentucky", 3], ["Tennessee", 3], ["Alabama", 3], ["Mississippi", 3], ["Missouri", 3], ["Iowa", 3], ["Oklahoma", 3], ["Kansas", 3], ["Nebraska", 3], ["Arkansas", 3], ["Észak-Karolina", 3], ["Dél-Karolina", 3], ["Maine", 1.5], ["Vermont", 1.5], ["New Hampshire", 1.5], ["Connecticut", 1.5], ["Rhode Island", 1.5], ["New Jersey", 1.5], ["Delaware", 1.5], ["Maryland", 1.5], ["Nyugat-Virginia", 1.5], ["Észak-Dakota", 1.5], ["Dél-Dakota", 1.5]], "c": "orszag", "h": "állam|Amerikai Egyesült Államok|USA"},
  {"p": "Nevezz meg egy német várost!", "wd": {"p17": "Q183", "pop": true, "d": "city|town|municipality|borough", "strict": true}, "a": [["Berlin", 12], ["Hamburg", 12], ["München", 12], ["Köln", 12], ["Frankfurt", 12], ["Stuttgart", 12], ["Düsseldorf", 12], ["Drezda", 12, "dresden"], ["Lipcse", 12, "leipzig"], ["Hannover", 12], ["Nürnberg", 12], ["Bréma", 12, "bremen"], ["Dortmund", 6], ["Essen", 6], ["Bonn", 6], ["Mannheim", 6], ["Karlsruhe", 6], ["Freiburg", 6], ["Heidelberg", 6], ["Mainz", 6], ["Wiesbaden", 6], ["Kiel", 6], ["Lübeck", 6], ["Rostock", 6], ["Münster", 6], ["Augsburg", 6], ["Regensburg", 6], ["Würzburg", 6], ["Potsdam", 6], ["Weimar", 6], ["Erfurt", 6], ["Aachen", 6], ["Trier", 3], ["Passau", 3], ["Bamberg", 3], ["Ulm", 3], ["Jena", 3], ["Halle", 3], ["Magdeburg", 3], ["Schwerin", 3], ["Saarbrücken", 3], ["Kassel", 3], ["Göttingen", 3], ["Tübingen", 3], ["Konstanz", 3], ["Bayreuth", 3], ["Ingolstadt", 3], ["Wolfsburg", 3], ["Bielefeld", 3], ["Duisburg", 3], ["Bochum", 3], ["Wuppertal", 3], ["Quedlinburg", 1.5], ["Görlitz", 1.5], ["Wismar", 1.5], ["Stralsund", 1.5], ["Meißen", 1.5], ["Lindau", 1.5], ["Füssen", 1.5], ["Garmisch-Partenkirchen", 1.5], ["Berchtesgaden", 1.5]], "c": "helyek", "h": "város|Németország|német|település"},
  {"p": "Nevezz meg egy olasz várost!", "wd": {"p17": "Q38", "pop": true, "d": "city|comune|town|municipality", "strict": true}, "a": [["Róma", 12, "rome"], ["Milánó", 12, "milan"], ["Nápoly", 12, "napoli|naples"], ["Velence", 12, "venezia|venice"], ["Firenze", 12], ["Torino", 12], ["Bologna", 12], ["Genova", 12], ["Palermo", 12], ["Verona", 12], ["Pisa", 6], ["Siena", 6], ["Padova", 6], ["Bari", 6], ["Catania", 6], ["Messina", 6], ["Trieszt", 6, "trieste"], ["Parma", 6], ["Modena", 6], ["Perugia", 6], ["Assisi", 6], ["Ravenna", 6], ["Rimini", 6], ["Brindisi", 6], ["Lecce", 6], ["Cagliari", 6], ["Bergamo", 6], ["Brescia", 6], ["Como", 6], ["Mantova", 6], ["Cremona", 6], ["Ferrara", 6], ["Lucca", 6], ["Pompei", 6], ["Amalfi", 6], ["Sorrento", 6], ["Taormina", 3], ["Siracusa", 3], ["Agrigento", 3], ["Trapani", 3], ["Bolzano", 3], ["Trento", 3], ["Aosta", 3], ["Udine", 3], ["Vicenza", 3], ["Treviso", 3], ["Pavia", 3], ["Piacenza", 3], ["Livorno", 3], ["Arezzo", 3], ["Orvieto", 3], ["Viterbo", 3], ["Ancona", 3], ["Pescara", 3], ["Matera", 3], ["Taranto", 3], ["Salerno", 3], ["Positano", 3], ["San Gimignano", 1.5], ["Pienza", 1.5], ["Montepulciano", 1.5], ["Alberobello", 1.5], ["Cefalù", 1.5], ["Ragusa", 1.5], ["Noto", 1.5], ["Erice", 1.5]], "c": "helyek", "h": "város|Olaszország|olasz|település|község"},
  {"p": "Nevezz meg egy francia várost!", "wd": {"p17": "Q142", "pop": true, "d": "city|commune|town", "strict": true}, "a": [["Párizs", 12, "paris"], ["Marseille", 12], ["Lyon", 12], ["Toulouse", 12], ["Nizza", 12, "nice"], ["Nantes", 12], ["Strasbourg", 12], ["Montpellier", 12], ["Bordeaux", 12], ["Lille", 12], ["Rennes", 6], ["Reims", 6], ["Le Havre", 6], ["Dijon", 6], ["Grenoble", 6], ["Angers", 6], ["Nîmes", 6], ["Toulon", 6], ["Cannes", 6], ["Avignon", 6], ["Orléans", 6], ["Rouen", 6], ["Caen", 6], ["Tours", 6], ["Metz", 6], ["Nancy", 6], ["Limoges", 6], ["Perpignan", 6], ["Amiens", 6], ["Brest", 6], ["Lourdes", 6], ["Versailles", 6], ["Carcassonne", 3], ["Arles", 3], ["Biarritz", 3], ["Chamonix", 3], ["Colmar", 3], ["Annecy", 3], ["Saint-Tropez", 3], ["Antibes", 3], ["Menton", 3], ["Bayeux", 3], ["Chartres", 3], ["Poitiers", 3], ["La Rochelle", 3], ["Clermont-Ferrand", 3], ["Besançon", 3], ["Mulhouse", 3], ["Troyes", 3], ["Cognac", 3], ["Saint-Malo", 3], ["Honfleur", 3], ["Albi", 3], ["Pau", 3], ["Bayonne", 3], ["Calais", 3], ["Dunkerque", 3], ["Èze", 1.5], ["Gordes", 1.5], ["Rocamadour", 1.5], ["Sarlat", 1.5], ["Cluny", 1.5], ["Vézelay", 1.5], ["Giverny", 1.5], ["Épernay", 1.5]], "c": "helyek", "h": "város|Franciaország|francia|település|község"},
  {"p": "Nevezz meg egy ünnepet!", "wd": {"d": "holiday|festival|celebration|observance|feast|religious"}, "a": [["Karácsony", 12], ["Húsvét", 12], ["Szilveszter", 12], ["Újév", 12], ["Pünkösd", 12], ["Halloween", 12], ["Valentin-nap", 12, "valentin"], ["Anyák napja", 12], ["Mikulás", 12], ["Március 15.", 6], ["Augusztus 20.", 6], ["Október 23.", 6], ["Munka ünnepe", 6, "majus 1"], ["Gyereknap", 6], ["Apák napja", 6], ["Nőnap", 6], ["Farsang", 6], ["Mindenszentek", 6], ["Halottak napja", 6], ["Luca-nap", 6, "luca"], ["Nagypéntek", 3], ["Nagyszombat", 3], ["Húsvéthétfő", 3], ["Vízkereszt", 3], ["Gyertyaszentelő", 3], ["Márton-nap", 3], ["Katalin-nap", 3], ["András-nap", 3], ["Borbála-nap", 3], ["Ramadán", 3], ["Hanuka", 3], ["Jom Kippur", 3], ["Diwali", 3], ["Holi", 3], ["Kínai újév", 3], ["Hálaadás", 3], ["Függetlenség napja", 3], ["Szent Iván-nap", 1.5], ["Úrnapja", 1.5], ["Mennybemenetel", 1.5], ["Orbán-nap", 1.5], ["Szent György-nap", 1.5]], "c": "kultura", "h": "ünnep|ünnepnap|vallási|nemzeti|hagyomány|egyházi"},
  {"p": "Nevezz meg egy vitamint vagy ásványi anyagot!", "wd": {"d": "vitamin|mineral|nutrient|element|compound|acid"}, "a": [["C-vitamin", 12, "vitamin c"], ["D-vitamin", 12, "vitamin d"], ["A-vitamin", 12, "vitamin a"], ["B12-vitamin", 12, "b12|vitamin b12"], ["E-vitamin", 12, "vitamin e"], ["K-vitamin", 12, "vitamin k"], ["Kalcium", 12], ["Vas", 12], ["Magnézium", 12], ["Cink", 12], ["B6-vitamin", 6, "vitamin b6"], ["B1-vitamin", 6, "vitamin b1"], ["Folsav", 6], ["Niacin", 6], ["Kálium", 6], ["Nátrium", 6], ["Jód", 6], ["Szelén", 6], ["Réz", 6], ["Foszfor", 6], ["Biotin", 3], ["B2-vitamin", 3], ["B5-vitamin", 3], ["Pantoténsav", 3], ["Mangán", 3], ["Króm", 3], ["Molibdén", 3], ["Fluor", 3], ["Kolin", 1.5], ["Riboflavin", 1.5], ["Tiamin", 1.5], ["Retinol", 1.5]], "c": "tudomany", "h": "vitamin|ásványi|nyomelem|tápanyag|vegyület|elem"},
  {"p": "Nevezz meg egy betegséget!", "wd": {"d": "disease|infection|disorder|syndrome|illness|condition|virus|cancer"}, "a": [["Influenza", 12, "flu"], ["Megfázás", 12], ["Covid-19", 12, "covid"], ["Cukorbetegség", 12, "diabetes"], ["Asztma", 12], ["Allergia", 12], ["Migrén", 12], ["Rák", 12], ["Magas vérnyomás", 12], ["Tüdőgyulladás", 6], ["Kanyaró", 6], ["Bárányhimlő", 6], ["Rubeola", 6], ["Mumpsz", 6], ["Szamárköhögés", 6], ["Torokgyulladás", 6], ["Gyomorfekély", 6], ["Epilepszia", 6], ["Alzheimer-kór", 6], ["Parkinson-kór", 6], ["Depresszió", 6], ["Szorongás", 6], ["Ekcéma", 6], ["Pikkelysömör", 6], ["Vérszegénység", 6], ["Tuberkulózis", 3], ["Malária", 3], ["Kolera", 3], ["Tífusz", 3], ["Pestis", 3], ["Himlő", 3], ["Gyermekbénulás", 3], ["Hepatitis", 3], ["Sclerosis multiplex", 3], ["Cisztás fibrózis", 3], ["Lupus", 3], ["Crohn-betegség", 3], ["Cöliákia", 3], ["Hemofília", 3], ["Down-szindróma", 3], ["Autizmus", 3], ["ADHD", 3], ["Lyme-kór", 1.5], ["Ebola", 1.5], ["Dengue-láz", 1.5], ["Zika", 1.5], ["Skorbut", 1.5], ["Beriberi", 1.5], ["Angolkór", 1.5], ["Pellagra", 1.5], ["Lepra", 1.5], ["Veszettség", 1.5], ["Tetanusz", 1.5], ["Diftéria", 1.5], ["Kuru", 0.7], ["Progéria", 0.7], ["Marfan-szindróma", 0.7], ["Fabry-kór", 0.7], ["Addison-kór", 0.7]], "c": "tudomany", "h": "betegség|kór|szindróma|fertőzés|rendellenesség|vírus|baktérium|daganat"},
  {"p": "Nevezz meg egy csillagképet!", "wd": {"d": "constellation|zodiac"}, "a": [["Nagy Medve", 12], ["Kis Medve", 12], ["Orion", 12], ["Oroszlán", 12], ["Skorpió", 12], ["Bika", 12], ["Ikrek", 12], ["Rák", 12], ["Szűz", 12], ["Mérleg", 12], ["Nyilas", 12], ["Bak", 12], ["Vízöntő", 12], ["Halak", 12], ["Kos", 12], ["Cassiopeia", 6], ["Hattyú", 6], ["Lant", 6], ["Sas", 6], ["Perszeusz", 6], ["Andromeda", 6], ["Pegazus", 6], ["Kentaur", 6], ["Déli Kereszt", 6], ["Sárkány", 6], ["Kígyótartó", 6], ["Nagy Kutya", 6], ["Kis Kutya", 6], ["Cet", 6], ["Eridanus", 6], ["Szekeres", 6], ["Ökörhajcsár", 6], ["Cefeusz", 3], ["Északi Korona", 3], ["Herkules", 3], ["Delfin", 3], ["Nyíl", 3], ["Róka", 3], ["Gyík", 3], ["Kamaszán", 3], ["Zsiráf", 3], ["Hajfürt", 3], ["Vadászebek", 3], ["Fiastyúk", 1.5], ["Tukán", 1.5], ["Főnix", 1.5], ["Páva", 1.5], ["Paradicsommadár", 1.5]], "c": "tudomany", "h": "csillagkép|állatöv"},
  {"p": "Nevezz meg egy programozási nyelvet!", "wd": {"d": "programming language|scripting language|language"}, "a": [["JavaScript", 12], ["Python", 12], ["Java", 12], ["C", 12], ["PHP", 12], ["HTML", 12], ["SQL", 12], ["Ruby", 12], ["Go", 6], ["Rust", 6], ["Swift", 6], ["Kotlin", 6], ["TypeScript", 6], ["R", 6], ["Perl", 6], ["Lua", 6], ["Scala", 6], ["Haskell", 6], ["Dart", 6], ["MATLAB", 6], ["Visual Basic", 6], ["Pascal", 6], ["Assembly", 6], ["Bash", 6], ["Fortran", 6], ["COBOL", 6], ["Lisp", 6], ["Elixir", 3], ["Erlang", 3], ["Clojure", 3], ["F#", 3], ["Julia", 3], ["Groovy", 3], ["Objective-C", 3], ["Delphi", 3], ["Prolog", 3], ["Scheme", 3], ["OCaml", 3], ["Ada", 3], ["Smalltalk", 3], ["Scratch", 3], ["Brainfuck", 3], ["Zig", 3], ["Nim", 3], ["Crystal", 3], ["APL", 1.5], ["Forth", 1.5], ["Logo", 1.5], ["Haxe", 1.5], ["Racket", 1.5], ["Idris", 1.5], ["Elm", 1.5], ["PureScript", 1.5], ["ABAP", 1.5], ["Awk", 1.5], ["Tcl", 1.5], ["Eiffel", 1.5], ["Occam", 1.5], ["Befunge", 1.5], ["Malbolge", 1.5], ["LOLCODE", 1.5]], "c": "kultura", "h": "nyelv|nyelvcsalád|nyelvjárás|beszélik"},
  {"p": "Nevezz meg egy autómárkát!", "wd": {"d": "automobile|car manufacturer|car brand|company|manufacturer|marque|brand"}, "a": [["Toyota", 12], ["Volkswagen", 12, "vw"], ["BMW", 12], ["Mercedes-Benz", 12, "mercedes"], ["Audi", 12], ["Ford", 12], ["Opel", 12], ["Škoda", 12], ["Suzuki", 12], ["Honda", 12], ["Renault", 12], ["Peugeot", 12], ["Fiat", 12], ["Hyundai", 12], ["Kia", 12], ["Nissan", 12], ["Volvo", 12], ["Citroën", 6], ["Seat", 6], ["Mazda", 6], ["Mitsubishi", 6], ["Subaru", 6], ["Dacia", 6], ["Tesla", 6], ["Porsche", 6], ["Ferrari", 6], ["Lamborghini", 6], ["Jeep", 6], ["Chevrolet", 6], ["Mini", 6], ["Alfa Romeo", 6], ["Lexus", 6], ["Land Rover", 6], ["Jaguar", 6], ["Bentley", 6], ["Rolls-Royce", 6], ["Maserati", 6], ["Lada", 6], ["Trabant", 6], ["Saab", 3], ["Daewoo", 3], ["Chrysler", 3], ["Dodge", 3], ["Cadillac", 3], ["Buick", 3], ["Lincoln", 3], ["Pontiac", 3], ["Aston Martin", 3], ["Bugatti", 3], ["McLaren", 3], ["Lotus", 3], ["Morgan", 3], ["Smart", 3], ["Lancia", 3], ["Abarth", 3], ["Infiniti", 3], ["Acura", 3], ["Genesis", 3], ["Polestar", 3], ["BYD", 3], ["Geely", 3], ["Wartburg", 1.5], ["Moszkvics", 1.5], ["Zaporozsec", 1.5], ["Tatra", 1.5], ["Pagani", 1.5], ["Koenigsegg", 1.5], ["Spyker", 1.5], ["Rimac", 1.5], ["Maybach", 1.5], ["DeLorean", 1.5], ["Hummer", 1.5]], "c": "targy", "h": "autógyártó|autómárka|gyártó|vállalat|márka|cég|autó"},
  {"p": "Nevezz meg egy budapesti hidat!", "wd": {"d": "bridge"}, "a": [["Erzsébet híd", 12], ["Szabadság híd", 12], ["Lánchíd", 12, "szechenyi lanchid"], ["Margit híd", 12], ["Petőfi híd", 12], ["Árpád híd", 6], ["Rákóczi híd", 6], ["Megyeri híd", 6], ["Szent László híd", 6], ["Galvani híd", 3], ["Újpesti vasúti híd", 3], ["Északi összekötő vasúti híd", 3], ["Déli összekötő vasúti híd", 3], ["Gubacsi híd", 1.5]], "c": "helyek", "h": "híd|Duna|Budapest"},
  {"p": "Nevezz meg egy magyar uralkodót vagy fejedelmet!", "wd": {"d": "king|queen|monarch|prince|ruler|emperor|duke|grand prince"}, "a": [["Szent István", 12], ["Mátyás király", 12], ["Árpád", 12], ["Szent László", 12], ["Nagy Lajos", 12], ["Könyves Kálmán", 6], ["II. András", 6], ["IV. Béla", 6], ["Károly Róbert", 6], ["Zsigmond", 6], ["Hunyadi János", 6], ["Ferenc József", 6], ["Mária Terézia", 6], ["Bethlen Gábor", 6], ["II. Rákóczi Ferenc", 6], ["Thököly Imre", 6], ["Bocskai István", 6], ["Géza fejedelem", 3], ["Szent Imre", 3], ["I. Endre", 3], ["I. Béla", 3], ["Salamon", 3], ["I. Géza", 3], ["II. Géza", 3], ["III. Béla", 3], ["II. Lajos", 3], ["I. Ulászló", 3], ["V. László", 3], ["Szapolyai János", 3], ["I. Ferdinánd", 3], ["IV. Károly", 3], ["Aba Sámuel", 1.5], ["Orseolo Péter", 1.5], ["Vazul", 1.5], ["Szvatopluk", 1.5]], "c": "emberek", "h": "király|fejedelem|uralkodó|herceg|császár|nagyfejedelem|kormányzó"},
  {"p": "Nevezz meg egy nassolnivalót!", "wd": {"d": "snack|chip|chocolate|confection|candy|sweet|crisps|nut|food"}, "h": "snack|rágcsálnivaló|édesség|csokoládé|cukorka|chips|nasi|élelmiszer|sütemény|olajos mag", "a": [["Chips", 12], ["Csokoládé", 12], ["Perec", 12], ["Popcorn", 12], ["Gumicukor", 12], ["Keksz", 12], ["Sósrúd", 12], ["Nápolyi", 12], ["Mogyoró", 6], ["Mandula", 6], ["Kesudió", 6], ["Pisztácia", 6], ["Napraforgómag", 6], ["Tökmag", 6], ["Müzliszelet", 6], ["Cukorka", 6], ["Nugát", 6], ["Pillecukor", 6], ["Rágcsa", 3], ["Zabszelet", 3], ["Szárított gyümölcs", 3], ["Jégkrém", 3], ["Nyalóka", 3], ["Karamell", 3], ["Sajtos stangli", 3], ["Kukoricapehely", 3], ["Aszalt szilva", 1.5], ["Mazsola", 1.5], ["Gyömbéres keksz", 1.5], ["Trail mix", 1.5], ["Édesburgonya chips", 1.5], ["Pörkölt gesztenye", 1.5], ["Mochi", 0.7], ["Wasabi borsó", 0.7], ["Kandírozott gyömbér", 0.7], ["Turrón", 0.7], ["Halva", 0.7]], "c": "etel"},
  {"p": "Nevezz meg egy olasz ételt!", "wd": {"d": "dish|food|pasta|pizza|dessert|sauce|bread|soup|cheese|italian"}, "h": "étel|olasz|tészta|pizza|leves|szósz|desszert|fogás|olasz konyha", "a": [["Pizza", 12], ["Spagetti", 12], ["Lasagne", 12], ["Carbonara", 12], ["Bolognai", 12], ["Tiramisu", 12], ["Risotto", 12], ["Gnocchi", 6], ["Ravioli", 6], ["Tortellini", 6], ["Bruschetta", 6], ["Caprese", 6], ["Panna cotta", 6], ["Minestrone", 6], ["Focaccia", 6], ["Pesto", 6], ["Penne arrabbiata", 6], ["Cannelloni", 6], ["Ossobuco", 6], ["Saltimbocca", 6], ["Panini", 6], ["Calzone", 6], ["Arancini", 3], ["Cacio e pepe", 3], ["Amatriciana", 3], ["Vitello tonnato", 3], ["Polenta", 3], ["Carpaccio", 3], ["Gelato", 3], ["Cannoli", 3], ["Affogato", 3], ["Pasta e fagioli", 1.5], ["Ribollita", 1.5], ["Bagna cauda", 1.5], ["Fritto misto", 1.5], ["Porchetta", 1.5], ["Stracciatella", 1.5], ["Trippa alla fiorentina", 1.5], ["Pizzoccheri", 0.7], ["Culurgiones", 0.7], ["Casu marzu", 0.7], ["Bottarga", 0.7]], "c": "etel"},
  {"p": "Nevezz meg egy sajtfajtát!", "wd": {"d": "cheese"}, "h": "sajt|sajtfajta|tejtermék|érlelt|lágy sajt|kemény sajt", "a": [["Trappista", 12], ["Ementáli", 12], ["Gouda", 12], ["Mozzarella", 12], ["Parmezán", 12], ["Camembert", 12], ["Feta", 12], ["Cheddar", 12], ["Edami", 6], ["Brie", 6], ["Gorgonzola", 6], ["Mascarpone", 6], ["Ricotta", 6], ["Cottage cheese", 6, "cottage"], ["Pálpusztai", 6], ["Karaván", 6], ["Füstölt sajt", 6], ["Juhtúró", 6], ["Liptói", 6], ["Rokfort", 6], ["Pecorino", 6], ["Halloumi", 6], ["Grana Padano", 6], ["Gruyère", 6], ["Provolone", 6], ["Maasdam", 3], ["Havarti", 3], ["Stilton", 3], ["Raclette", 3], ["Burrata", 3], ["Taleggio", 3], ["Manchego", 3], ["Tilsiti", 3], ["Pannónia", 3], ["Époisses", 1.5], ["Limburger", 1.5], ["Cabrales", 1.5], ["Mimolette", 1.5], ["Comté", 1.5], ["Jarlsberg", 1.5], ["Appenzeller", 1.5], ["Oscypek", 1.5], ["Pule", 0.7], ["Vieux Boulogne", 0.7], ["Milbenkäse", 0.7]], "c": "etel"},
  {"p": "Nevezz meg egy pékárut!", "wd": {"d": "bread|pastry|bun|roll|bakery|flatbread|baked"}, "h": "kenyér|péksütemény|pékáru|zsemle|kifli|sütemény|tészta|lepénykenyér", "a": [["Kenyér", 12], ["Kifli", 12], ["Zsemle", 12], ["Pogácsa", 12], ["Kalács", 12], ["Bagett", 12], ["Perec", 12], ["Rozskenyér", 6], ["Fehér kenyér", 6], ["Barna kenyér", 6], ["Magos kenyér", 6], ["Pita", 6], ["Tortilla", 6], ["Naan", 6], ["Croissant", 6], ["Briós", 6], ["Ciabatta", 6], ["Foccacia", 6], ["Kakaós csiga", 3], ["Túrós táska", 3], ["Mákos tekercs", 3], ["Vajas pogácsa", 3], ["Sajtos pogácsa", 3], ["Burgonyás pogácsa", 3], ["Grahamkenyér", 3], ["Kovászos kenyér", 3], ["Kukoricakenyér", 3], ["Bagel", 1.5], ["Lavash", 1.5], ["Chapati", 1.5], ["Paratha", 1.5], ["Pain au chocolat", 1.5], ["Sourdough", 1.5], ["Matzo", 0.7], ["Injera", 0.7], ["Pumpernickel", 0.7]], "c": "etel"},
  {"p": "Nevezz meg egy ázsiai ételt!", "wd": {"d": "dish|food|noodle|soup|rice|curry|dumpling|japanese|chinese|korean|indian|thai|vietnamese"}, "h": "étel|japán|kínai|koreai|indiai|thai|vietnami|leves|tészta|rizs|fogás|ázsiai", "a": [["Sushi", 12], ["Ramen", 12], ["Pad thai", 12], ["Curry", 12], ["Dim sum", 12], ["Tavaszi tekercs", 12], ["Pho", 12], ["Kimchi", 12], ["Bibimbap", 12], ["Tempura", 12], ["Tom yum", 6], ["Szecsuáni csirke", 6], ["Pekingi kacsa", 6], ["Édes-savanyú csirke", 6], ["Biryani", 6], ["Tandoori", 6], ["Butter chicken", 6], ["Szamoza", 6, "samosa"], ["Satay", 6], ["Nasi goreng", 6], ["Gyoza", 6], ["Miso leves", 6], ["Teriyaki", 6], ["Okonomiyaki", 6], ["Takoyaki", 6], ["Laksa", 3], ["Rendang", 3], ["Bulgogi", 3], ["Tteokbokki", 3], ["Mapo tofu", 3], ["Kung pao", 3], ["Dal", 3], ["Palak paneer", 3], ["Masala dosa", 3], ["Pani puri", 3], ["Larb", 3], ["Som tam", 3], ["Khao soi", 3], ["Banh mi", 3], ["Congee", 1.5], ["Soba", 1.5], ["Udon", 1.5], ["Yakitori", 1.5], ["Adobo", 1.5], ["Sinigang", 1.5], ["Hainan csirkerizs", 1.5], ["Char kway teow", 1.5], ["Roti canai", 1.5]], "c": "etel"},
  {"p": "Nevezz meg egy magyar borvidéket!", "wd": {"d": "wine region|winegrowing|wine|region|appellation"}, "h": "borvidék|szőlő|bor|borászat|borkultúra|borvidéke", "a": [["Tokaj", 12], ["Eger", 12], ["Villány", 12], ["Szekszárd", 12], ["Balaton", 12], ["Badacsony", 12], ["Somló", 6], ["Mátra", 6], ["Sopron", 6], ["Mór", 6], ["Etyek-Buda", 6], ["Csongrád", 6], ["Kunság", 6], ["Hajós-Baja", 6], ["Balatonfüred-Csopak", 6], ["Balatonboglár", 6], ["Balaton-felvidék", 6], ["Pannonhalma", 6], ["Tolna", 6], ["Bükk", 3], ["Zala", 3], ["Neszmély", 3], ["Pécs", 3], ["Tokaj-Hegyalja", 3], ["Nagy-Somló", 3], ["Móri", 3], ["Soproni", 3]], "c": "helyek"},
  {"p": "Nevezz meg egy világhírű látnivalót!", "wd": {"d": "landmark|tower|monument|building|bridge|temple|palace|cathedral|church|castle|site|museum|statue|wall|ruins|pyramid|basilica|opera"}, "h": "torony|épület|látnivaló|templom|katedrális|palota|vár|híd|emlékmű|szobor|múzeum|műemlék|romváros|bazilika|operaház|piramis", "a": [["Eiffel-torony", 12, "eiffel"], ["Colosseum", 12, "kolosszeum"], ["Szabadság-szobor", 12], ["Kínai Nagy Fal", 12, "nagy fal"], ["Taj Mahal", 12], ["Gízai piramisok", 12, "piramisok"], ["Big Ben", 12], ["Akropolisz", 12], ["Pisai ferde torony", 12], ["Sagrada Família", 12], ["Buckingham-palota", 6], ["Louvre", 6], ["Szent Péter-bazilika", 6], ["Brandenburgi kapu", 6], ["Notre-Dame", 6], ["Versailles", 6], ["Alhambra", 6], ["Machu Picchu", 6], ["Chichén Itzá", 6], ["Angkor Vat", 6], ["Stonehenge", 6], ["Kreml", 6], ["Vörös tér", 6], ["Sydney-i Operaház", 6], ["Golden Gate híd", 6], ["Empire State Building", 6], ["Burdzs Kalifa", 6], ["Országház", 6, "parlament"], ["Halászbástya", 6], ["Lánchíd", 6], ["Mátyás-templom", 6], ["Hősök tere", 6], ["Szent István-bazilika", 6], ["Petra", 3], ["Meteora", 3], ["Mont-Saint-Michel", 3], ["Neuschwanstein", 3], ["Schönbrunn", 3], ["Prágai vár", 3], ["Károly-híd", 3], ["Park Güell", 3], ["Pantheon", 3], ["Trevi-kút", 3], ["Spanyol lépcső", 3], ["Rialto-híd", 3], ["Kölni dóm", 3], ["Westminster-apátság", 3], ["Tower híd", 3], ["Göbekli Tepe", 1.5], ["Moai szobrok", 1.5], ["Nazca-vonalak", 1.5], ["Hagia Szofia", 1.5], ["Kék mecset", 1.5]], "c": "helyek"},
  {"p": "Nevezz meg egy ókori istent!", "wd": {"d": "god|goddess|deity|mythology|mythological|divine"}, "h": "isten|istennő|istenség|mitológia|mitológiai|ókori", "a": [["Zeusz", 12], ["Héra", 12], ["Poszeidón", 12], ["Apollón", 12], ["Athéné", 12], ["Árész", 12], ["Aphrodité", 12], ["Hermész", 12], ["Hádész", 12], ["Dionüszosz", 12], ["Jupiter", 6], ["Mars", 6], ["Vénusz", 6], ["Merkúr", 6], ["Neptunusz", 6], ["Minerva", 6], ["Diana", 6], ["Artemisz", 6], ["Héphaisztosz", 6], ["Démétér", 6], ["Pán", 6], ["Hesztia", 6], ["Kronosz", 6], ["Gaia", 6], ["Uránosz", 6], ["Júnó", 6], ["Szaturnusz", 6], ["Vulcanus", 6], ["Ceres", 6], ["Bacchus", 6], ["Cupido", 6], ["Ámor", 6], ["Erósz", 6], ["Niké", 3], ["Hekaté", 3], ["Perszephoné", 3], ["Héliosz", 3], ["Szeléné", 3], ["Hüpnosz", 3], ["Thanatosz", 3], ["Nemezisz", 3], ["Íris", 3], ["Aszklépiosz", 3], ["Hébé", 3], ["Ízisz", 3], ["Ozirisz", 3], ["Ré", 3], ["Anubisz", 3], ["Hórusz", 3], ["Széth", 3], ["Amon", 3], ["Ptah", 3], ["Hathor", 3], ["Thot", 3], ["Odin", 1.5], ["Thor", 1.5], ["Loki", 1.5], ["Freya", 1.5], ["Frigg", 1.5], ["Baldr", 1.5], ["Tyr", 1.5], ["Heimdall", 1.5], ["Jánusz", 1.5], ["Fortuna", 1.5], ["Marduk", 0.7], ["Istár", 0.7], ["Enlil", 0.7], ["Enki", 0.7], ["Baál", 0.7], ["Dagón", 0.7]], "c": "emberek"},
  {"p": "Nevezz meg egy mértékegységet!", "wd": {"d": "unit|measurement|SI"}, "h": "mértékegység|egység|SI|mérték", "a": [["Méter", 12], ["Kilogramm", 12], ["Másodperc", 12], ["Liter", 12], ["Gramm", 12], ["Kilométer", 12], ["Óra", 12], ["Perc", 12], ["Centiméter", 6], ["Milliméter", 6], ["Tonna", 6], ["Hektár", 6], ["Watt", 6], ["Volt", 6], ["Newton", 6], ["Joule", 6], ["Kelvin", 6], ["Celsius", 6], ["Mérföld", 6], ["Láb", 6], ["Hüvelyk", 6], ["Font", 6], ["Uncia", 6], ["Kalória", 6], ["Bar", 6], ["Hertz", 6], ["Ohm", 3], ["Ampere", 3], ["Pascal", 3], ["Tesla", 3], ["Gauss", 3], ["Mól", 3], ["Kandela", 3], ["Becquerel", 3], ["Gray", 3], ["Lumen", 3], ["Lux", 3], ["Farad", 3], ["Henry", 3], ["Coulomb", 3], ["Siemens", 3], ["Weber", 3], ["Fényév", 3], ["Parszek", 3], ["Csomó", 3], ["Yard", 3], ["Akó", 3], ["Köbméter", 1.5], ["Négyzetméter", 1.5], ["Hektoliter", 1.5], ["Decibel", 1.5], ["Radián", 1.5], ["Lóerő", 1.5], ["Gallon", 1.5], ["Pint", 1.5], ["Katal", 1.5], ["Sievert", 1.5], ["Dalton", 1.5], ["Angström", 1.5], ["Bit", 1.5], ["Bájt", 1.5], ["Öl", 0.7], ["Rőf", 0.7], ["Hold", 0.7], ["Mérő", 0.7], ["Icce", 0.7]], "c": "tudomany"},
  {"p": "Nevezz meg egy geometriai alakzatot!", "wd": {"d": "shape|polygon|geometric|solid|curve|figure|surface|polyhedron|quadrilateral"}, "h": "alakzat|sokszög|geometriai|test|görbe|felület|háromszög|négyszög|poliéder", "a": [["Kör", 12], ["Négyzet", 12], ["Háromszög", 12], ["Téglalap", 12], ["Kocka", 12], ["Gömb", 12], ["Henger", 12], ["Kúp", 12], ["Trapéz", 12], ["Paralelogramma", 12], ["Rombusz", 12], ["Ellipszis", 6], ["Ötszög", 6], ["Hatszög", 6], ["Nyolcszög", 6], ["Gúla", 6], ["Hasáb", 6], ["Téglatest", 6], ["Deltoid", 6], ["Szakasz", 6], ["Egyenes", 6], ["Parabola", 6], ["Hiperbola", 6], ["Tetraéder", 3], ["Oktaéder", 3], ["Dodekaéder", 3], ["Ikozaéder", 3], ["Tórusz", 3], ["Möbius-szalag", 3], ["Csonkakúp", 3], ["Csonkagúla", 3], ["Körcikk", 3], ["Körszelet", 3], ["Kardioid", 3], ["Spirál", 3], ["Cikloid", 3], ["Klein-palack", 1.5], ["Hiperkocka", 1.5, "tesszerakt"], ["Fraktál", 1.5], ["Mandelbrot-halmaz", 1.5], ["Sierpinski-háromszög", 1.5], ["Koch-görbe", 1.5]], "c": "tudomany"},
  {"p": "Nevezz meg egy lábbelit!", "wd": {"d": "footwear|shoe|boot|sandal|slipper"}, "h": "cipő|lábbeli|csizma|szandál|papucs|bakancs", "a": [["Cipő", 12], ["Csizma", 12], ["Szandál", 12], ["Papucs", 12], ["Edzőcipő", 12], ["Tornacipő", 12], ["Bakancs", 12], ["Magassarkú", 12], ["Balerinacipő", 12], ["Mamusz", 12], ["Sneaker", 6], ["Klumpa", 6], ["Flip-flop", 6], ["Gumicsizma", 6], ["Surranó", 6], ["Félcipő", 6], ["Mokasszin", 6], ["Oxford", 6], ["Bokacsizma", 6], ["Térdcsizma", 6], ["Lovaglócsizma", 6], ["Sícipő", 6], ["Focicsukka", 6], ["Tűsarkú", 6], ["Espadrille", 3], ["Loafer", 3], ["Derby", 3], ["Brogue", 3], ["Chelsea csizma", 3], ["Cowboycsizma", 3], ["Crocs", 3], ["Vászoncipő", 3], ["Platformcipő", 3], ["Géta", 1.5], ["Opánka", 1.5], ["Bocskor", 1.5], ["Kapca", 1.5], ["Kalucsni?", 0.7], ["Valenki", 0.2], ["Mukluk", 0.2]], "c": "targy"},
  {"p": "Nevezz meg egy fejfedőt!", "wd": {"d": "hat|cap|headgear|helmet|headdress|turban|scarf|crown"}, "h": "kalap|sapka|fejfedő|sisak|turbán|süveg|koronát|fejkendő", "a": [["Sapka", 12], ["Kalap", 12], ["Sisak", 12], ["Baseball-sapka", 12], ["Kendő", 12], ["Fejpánt", 12], ["Kucsma", 12], ["Süveg", 12], ["Turbán", 12], ["Csuklya", 12], ["Barett", 6], ["Cilinder", 6], ["Panamakalap", 6], ["Szalmakalap", 6], ["Szombrero", 6, "sombrero"], ["Fedora", 6], ["Karimás kalap", 6], ["Pörgekalap", 6], ["Csákó", 6], ["Főkötő", 6], ["Diadém", 6], ["Korona", 6], ["Tiara", 6], ["Fátyol", 6], ["Hidzsáb", 6], ["Kippa", 6], ["Fez", 3], ["Kefije", 3], ["Ushanka", 3], ["Bukósisak", 3], ["Munkavédelmi sisak", 3], ["Fürdősapka", 3], ["Mitra", 1.5], ["Kokosnik", 1.5], ["Kalpak", 1.5]], "c": "targy"}
];

/* ======== A VILÁG: végtelenül görgethető, rétegzett víz alatti háttér ======== */
function createWorld(wc, fc) {
  var wg = wc.getContext("2d"), fg = fc.getContext("2d");
  var W = 600, H = 800, SUBX = 240, SUBY = 330, SUBY0 = 120, SUBY1 = 200, S = 1.0, MAXD = 7000, LF = [0.5, 0.75, 1];
  var STOPS = [[0, [70, 185, 240]], [150, [30, 140, 205]], [600, [10, 85, 150]], [1500, [6, 52, 100]], [3000, [4, 30, 66]], [5000, [3, 18, 42]], [7200, [2, 9, 22]]];
  function wcol(d) {
    if (d <= 0) return STOPS[0][1];
    for (var i = 1; i < STOPS.length; i++) if (d <= STOPS[i][0]) {
      var a = STOPS[i - 1], b = STOPS[i], t = (d - a[0]) / (b[0] - a[0]);
      return [a[1][0] + (b[1][0] - a[1][0]) * t, a[1][1] + (b[1][1] - a[1][1]) * t, a[1][2] + (b[1][2] - a[1][2]) * t];
    }
    return STOPS[STOPS.length - 1][1];
  }
  function rgb(c, k, a) { k = k || 1; return "rgba(" + Math.round(c[0] * k) + "," + Math.round(c[1] * k) + "," + Math.round(c[2] * k) + "," + (a == null ? 1 : a) + ")"; }
  function hsl(h, s, l, a) { return "hsla(" + Math.round(h) + "," + s + "%," + Math.round(l) + "%," + (a == null ? 1 : a) + ")"; }
  function mb(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function glow(g, x, y, r, c, a) {
    var gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, rgb(c, 1, a)); gr.addColorStop(1, rgb(c, 1, 0));
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill();
  }
  var R0 = mb(20261125), ATT = { kelp: 1, coral: 1, wreck: 1, anchor: 1, chest: 1, bones: 1, vent: 1, crystal: 1, ruins: 1 };
  var objs = [], byL = [[], [], []];
  function zone(a, b, spec) {
    spec.forEach(function (sp) {
      var n = Math.max(1, Math.round(sp[1] * (b - a) / 1000));
      for (var i = 0; i < n; i++) {
        var l = sp[2][Math.floor(R0() * sp[2].length)];
        var o = { k: sp[0], d: a + R0() * (b - a), l: l, x: R0(), s: sp[3] + R0() * (sp[4] - sp[3]), h: R0() * 360, dir: R0() < 0.5 ? -1 : 1, sp: (sp[5] || 0) * (0.6 + R0() * 0.8), ph: R0() * 6.28, side: R0() < 0.5 ? 0 : 1 };
        objs.push(o); byL[l].push(o);
      }
    });
  }
  zone(0, 300, [["school", 8, [0, 1], 0.8, 1.3, 0.05], ["kelp", 8, [1, 2], 0.8, 1.4], ["coral", 7, [1, 2], 0.8, 1.3], ["turtle", 3, [1], 0.9, 1.3, 0.02], ["jelly", 4, [0, 1, 2], 0.6, 1, 0.006], ["ray", 2.5, [0, 1], 0.8, 1.2, 0.025], ["fish", 8, [0, 1, 2], 0.8, 1.4, 0.04]]);
  zone(300, 950, [["school", 6, [0, 1], 0.8, 1.2, 0.05], ["jelly", 5, [0, 1, 2], 0.7, 1.2, 0.006], ["kelp", 4, [1, 2], 1, 1.6], ["coral", 5, [1, 2], 0.9, 1.4], ["wreck", 2, [1, 2], 1.4, 2], ["anchor", 3, [1, 2], 1, 1.4], ["shark", 2.5, [0, 1], 1, 1.5, 0.03], ["ray", 2.5, [0, 1], 1, 1.4, 0.025], ["turtle", 1.5, [1], 1, 1.4, 0.02], ["fish", 5, [0, 1, 2], 0.8, 1.3, 0.04]]);
  zone(950, 2300, [["shark", 2.5, [0, 1], 1.1, 1.7, 0.03], ["whale", 1.4, [0], 1.4, 2.2, 0.015], ["jelly", 5, [0, 1, 2], 0.8, 1.4, 0.006], ["squid", 2.2, [0, 1], 1, 1.6, 0.012], ["wreck", 1.2, [1, 2], 1.6, 2.2], ["school", 3, [0, 1], 0.8, 1.2, 0.04], ["bones", 1.6, [1, 2], 1, 1.4], ["fish", 3, [0, 1, 2], 0.9, 1.3, 0.035]]);
  zone(2300, 4300, [["angler", 2.5, [0, 1], 1, 1.6, 0.008], ["jelly", 6, [0, 1, 2], 0.9, 1.6, 0.006], ["squid", 2, [0, 1], 1.4, 2.4, 0.012], ["vent", 2, [1, 2], 1, 1.6], ["crystal", 3.5, [1, 2], 0.9, 1.5], ["whale", 0.8, [0], 1.6, 2.4, 0.012], ["bones", 2, [1, 2], 1, 1.5], ["school", 3, [0, 1], 0.8, 1.1, 0.035]]);
  zone(4300, 6900, [["angler", 2.5, [0, 1], 1.1, 1.8, 0.008], ["jelly", 5, [0, 1, 2], 1, 1.8, 0.005], ["vent", 3, [1, 2], 1.2, 2], ["crystal", 4.5, [1, 2], 1, 1.8], ["ruins", 1.8, [1, 2], 1.6, 2.4], ["bones", 2, [1, 2], 1.1, 1.7], ["squid", 1.5, [0, 1], 1.6, 2.6, 0.01], ["chest", 1.4, [1, 2], 1, 1.4]]);

  function wallW(l, side, dd) {
    var base = [0.07, 0.1, 0.14][l], a = side ? 2.1 : 0.3;
    return Math.max(0.02, base + 0.035 * Math.sin(dd * 0.012 + a + l) + 0.025 * Math.sin(dd * 0.031 + a * 2) + 0.012 * Math.sin(dd * 0.083 + a * 3));
  }

  /* ---- alakzatok (a (0,0) pont a középpont, vagy a faltól kinyúló objektumok gyökere) ---- */
  var K = {
    fish: function (g, o, t, L) {
      var c = hsl(o.h, 65, L); g.fillStyle = c; g.beginPath(); g.ellipse(0, 0, 14, 7, 0, 0, 6.3); g.fill();
      g.beginPath(); g.moveTo(-11, 0); g.lineTo(-22, -7 + Math.sin(t * 6 + o.ph) * 2); g.lineTo(-22, 7); g.fill();
      g.fillStyle = "#fff"; g.beginPath(); g.arc(8, -2, 1.8, 0, 6.3); g.fill();
    },
    school: function (g, o, t, L) {
      for (var i = 0; i < 9; i++) { g.save(); g.translate(Math.cos(i * 2.1 + o.ph) * 34 + Math.sin(t + i) * 4, Math.sin(i * 1.7) * 20); g.scale(0.6, 0.6); K.fish(g, { h: o.h + i * 3, ph: o.ph + i }, t, L); g.restore(); }
    },
    jelly: function (g, o, t, L, deep) {
      var p = Math.sin(t * 2 + o.ph) * 3, pink = o.h > 180, c = pink ? [255, 95, 162] : [76, 201, 240];
      if (deep > 0.25) glow(g, 0, 0, 46, c, deep * 0.55);
      g.fillStyle = hsl(pink ? 320 : 190, 70, Math.min(72, L + 12), 0.72);
      g.beginPath(); g.arc(0, p, 16, Math.PI, 0); g.quadraticCurveTo(10, p + 8, 0, p + 6); g.quadraticCurveTo(-10, p + 8, -16, p); g.fill();
      g.strokeStyle = hsl(pink ? 320 : 190, 70, Math.min(72, L + 12), 0.6); g.lineWidth = 2;
      for (var i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 6, p + 6); for (var j = 1; j <= 4; j++) g.lineTo(i * 6 + Math.sin(t * 3 + j + i + o.ph) * 4, p + 6 + j * 9); g.stroke(); }
    },
    turtle: function (g, o, t, L) {
      g.fillStyle = hsl(95, 35, Math.max(18, L - 14)); g.beginPath(); g.ellipse(0, 0, 24, 16, 0, 0, 6.3); g.fill();
      g.fillStyle = hsl(90, 30, Math.max(14, L - 22)); g.beginPath(); g.ellipse(2, 0, 14, 9, 0, 0, 6.3); g.fill();
      g.fillStyle = hsl(80, 35, L - 6); g.beginPath(); g.arc(28, 0, 7, 0, 6.3); g.fill();
      var f = Math.sin(t * 3 + o.ph) * 0.4;
      [[8, -1], [8, 1], [-12, -1], [-12, 1]].forEach(function (p) { g.save(); g.translate(p[0], p[1] * 14); g.rotate(p[1] * (0.5 + f)); g.beginPath(); g.ellipse(0, p[1] * 8, 5, 12, 0, 0, 6.3); g.fill(); g.restore(); });
    },
    ray: function (g, o, t, L) {
      var w = Math.sin(t * 2 + o.ph) * 7; g.fillStyle = hsl(210, 25, Math.max(16, L - 12));
      g.beginPath(); g.moveTo(-34, 0); g.quadraticCurveTo(0, -24 + w, 34, 0); g.quadraticCurveTo(0, 24 - w, -34, 0); g.fill();
      g.strokeStyle = g.fillStyle; g.lineWidth = 3; g.beginPath(); g.moveTo(-34, 0); g.quadraticCurveTo(-52, 6, -70, Math.sin(t + o.ph) * 8); g.stroke();
    },
    shark: function (g, o, t, L) {
      var c = hsl(210, 14, Math.max(16, L - 6)); g.fillStyle = c; g.beginPath(); g.ellipse(0, 0, 38, 10, 0, 0, 6.3); g.fill();
      g.beginPath(); g.moveTo(-4, -9); g.lineTo(10, -24); g.lineTo(14, -8); g.fill();
      g.beginPath(); g.moveTo(-34, 0); g.lineTo(-52, -16 + Math.sin(t * 3 + o.ph) * 3); g.lineTo(-46, 0); g.lineTo(-52, 14); g.fill();
      g.fillStyle = hsl(200, 10, L + 18); g.beginPath(); g.ellipse(2, 4, 30, 5, 0, 0, 3.14); g.fill();
      g.fillStyle = "#000"; g.beginPath(); g.arc(26, -2, 1.6, 0, 6.3); g.fill();
    },
    whale: function (g, o, t, L) {
      var c = hsl(215, 22, Math.max(14, L - 14)); g.fillStyle = c; g.beginPath(); g.ellipse(0, 0, 92, 30, 0, 0, 6.3); g.fill();
      var fl = Math.sin(t * 1.2 + o.ph) * 8; g.beginPath(); g.moveTo(-84, 0); g.quadraticCurveTo(-110, -14 + fl, -128, -30 + fl); g.quadraticCurveTo(-112, -2, -128, 26 + fl); g.quadraticCurveTo(-106, 10, -84, 4); g.fill();
      g.fillStyle = hsl(210, 20, L + 8); g.beginPath(); g.ellipse(6, 12, 80, 14, 0, 0, 3.14); g.fill();
      g.fillStyle = c; g.beginPath(); g.ellipse(20, 20, 24, 7, 0.5, 0, 6.3); g.fill();
      g.fillStyle = "#000"; g.beginPath(); g.arc(66, -2, 2.4, 0, 6.3); g.fill();
    },
    squid: function (g, o, t, L) {
      var c = hsl(350, 55, Math.max(18, L - 6)); g.fillStyle = c; g.strokeStyle = c;
      g.beginPath(); g.ellipse(18, 0, 34, 11, 0, 0, 6.3); g.fill();
      g.beginPath(); g.moveTo(52, -6); g.lineTo(72, 0); g.lineTo(52, 6); g.fill();
      g.lineWidth = 3; for (var i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(-14, i * 2.4); for (var j = 1; j <= 5; j++) g.lineTo(-14 - j * 11, i * 3.2 + Math.sin(t * 2.4 + j * 0.9 + i) * 5); g.stroke(); }
      g.fillStyle = "#fff"; g.beginPath(); g.arc(-12, -5, 3.4, 0, 6.3); g.fill(); g.fillStyle = "#000"; g.beginPath(); g.arc(-11, -5, 1.6, 0, 6.3); g.fill();
    },
    angler: function (g, o, t, L) {
      g.fillStyle = hsl(260, 25, Math.max(12, L - 14)); g.beginPath(); g.ellipse(0, 0, 22, 17, 0, 0, 6.3); g.fill();
      g.beginPath(); g.moveTo(-18, 0); g.lineTo(-34, -12); g.lineTo(-34, 12); g.fill();
      g.strokeStyle = g.fillStyle; g.lineWidth = 2; g.beginPath(); g.moveTo(8, -14); g.quadraticCurveTo(26, -36, 40, -22); g.stroke();
      glow(g, 40, -22, 30, [255, 230, 130], 0.8 + Math.sin(t * 3 + o.ph) * 0.15);
      g.fillStyle = "#fff"; g.beginPath(); g.arc(40, -22, 3, 0, 6.3); g.fill();
      for (var i = 0; i < 5; i++) { g.beginPath(); g.moveTo(10 + i * 3, 6); g.lineTo(12 + i * 3, 13); g.lineTo(14 + i * 3, 6); g.fill(); }
      g.fillStyle = "#fff"; g.beginPath(); g.arc(12, -4, 3, 0, 6.3); g.fill();
    },
    kelp: function (g, o, t, L) {
      g.strokeStyle = hsl(125 + (o.h % 25), 55, Math.max(14, L - 12)); g.lineCap = "round";
      for (var j = 0; j < 3; j++) { g.lineWidth = 5 - j; g.beginPath(); g.moveTo(j * 7, 0); var sw = Math.sin(t * 1.3 + o.ph + j) * 14; g.bezierCurveTo(j * 7 + sw, -40, j * 7 - sw, -80, j * 7 + sw * 0.6, -120 - j * 14); g.stroke(); }
    },
    coral: function (g, o, t, L) {
      var c = hsl(o.h, 70, L);
      for (var i = 0; i < 6; i++) { var a = -1.2 + i * 0.48, len = 26 + (i % 3) * 10, x = Math.sin(a) * len, y = -Math.cos(a) * len; g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 0); g.lineTo(x, y); g.stroke(); g.fillStyle = c; g.beginPath(); g.arc(x, y, 5, 0, 6.3); g.fill(); }
    },
    wreck: function (g, o, t, L) {
      g.rotate(-0.3); g.fillStyle = hsl(28, 30, Math.max(14, L - 18)); g.beginPath(); g.moveTo(0, 0); g.lineTo(78, 0); g.lineTo(64, 24); g.lineTo(10, 24); g.closePath(); g.fill();
      g.fillRect(36, -50, 4, 50); g.fillStyle = hsl(40, 20, Math.max(14, L - 10), 0.6); g.beginPath(); g.moveTo(40, -48); g.lineTo(66, -32); g.lineTo(40, -12); g.fill();
      g.fillStyle = hsl(190, 60, Math.min(70, L + 10)); [18, 36, 54].forEach(function (x) { g.beginPath(); g.arc(x, 10, 3.2, 0, 6.3); g.fill(); });
    },
    anchor: function (g, o, t, L) {
      g.strokeStyle = hsl(215, 15, Math.max(14, L - 8)); g.lineWidth = 4; g.lineCap = "round";
      g.beginPath(); g.moveTo(0, -4); g.lineTo(0, -50); g.stroke(); g.beginPath(); g.arc(0, -56, 6, 0, 6.3); g.stroke();
      g.beginPath(); g.moveTo(-12, -38); g.lineTo(12, -38); g.stroke(); g.beginPath(); g.arc(0, -8, 20, 0.1, 3.04); g.stroke();
    },
    chest: function (g, o, t, L) {
      glow(g, 0, -12, 46, [255, 200, 60], 0.55 + Math.sin(t * 2 + o.ph) * 0.1);
      g.fillStyle = hsl(25, 45, Math.max(16, L - 10)); g.fillRect(-18, -22, 36, 22); g.beginPath(); g.arc(0, -22, 18, Math.PI, 0); g.fill();
      g.fillStyle = hsl(46, 85, Math.min(70, L + 14)); g.fillRect(-3, -26, 6, 10); g.fillRect(-18, -12, 36, 3);
    },
    bones: function (g, o, t, L) {
      g.strokeStyle = hsl(40, 15, Math.min(78, L + 15)); g.lineWidth = 3; g.lineCap = "round";
      g.beginPath(); g.moveTo(0, -8); g.lineTo(50, -8); g.stroke();
      for (var i = 0; i < 6; i++) { g.beginPath(); g.moveTo(8 + i * 7, -8); g.lineTo(12 + i * 7, -20); g.moveTo(8 + i * 7, -8); g.lineTo(12 + i * 7, 4); g.stroke(); }
      g.beginPath(); g.arc(56, -8, 6, 0, 6.3); g.stroke();
    },
    vent: function (g, o, t, L) {
      g.fillStyle = hsl(215, 12, Math.max(10, L - 18)); g.beginPath(); g.moveTo(-16, 0); g.lineTo(-8, -46); g.lineTo(8, -46); g.lineTo(16, 0); g.fill();
      glow(g, 0, -48, 36, [255, 120, 40], 0.55);
      for (var i = 0; i < 6; i++) { var m = (t * 30 + i * 18) % 110; g.fillStyle = "rgba(70,60,60," + (0.5 - m / 260) + ")"; g.beginPath(); g.arc(Math.sin(t + i) * 8, -50 - m, 4 + m / 12, 0, 6.3); g.fill(); }
    },
    crystal: function (g, o, t, L) {
      var c = o.h > 180 ? [255, 95, 200] : [80, 230, 255];
      glow(g, 0, -22, 52, c, 0.5 + Math.sin(t * 2 + o.ph) * 0.1);
      g.fillStyle = hsl(o.h > 180 ? 310 : 185, 80, Math.min(75, L + 18), 0.9);
      [[-12, 0, -8, -34, -2, 0], [-2, 0, 6, -52, 14, 0], [10, 0, 16, -30, 22, 0]].forEach(function (p) { g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[2], p[3]); g.lineTo(p[4], p[5]); g.fill(); });
    },
    ruins: function (g, o, t, L) {
      g.fillStyle = hsl(40, 12, Math.max(14, L - 6));
      [[0, 64], [34, 44], [68, 58]].forEach(function (c) { g.fillRect(c[0], -c[1], 12, c[1]); g.fillRect(c[0] - 3, -c[1] - 5, 18, 6); });
      g.strokeStyle = g.fillStyle; g.lineWidth = 8; g.beginPath(); g.arc(23, -62, 24, Math.PI, 4.5); g.stroke();
    }
  };

  function drawShip(g, x, y, t) {
    g.save(); g.translate(x, y + Math.sin(t * 1.1) * 2); g.rotate(Math.sin(t * 0.9) * 0.025);
    g.fillStyle = "#2b3a4f"; g.beginPath(); g.moveTo(-90, -14); g.lineTo(100, -14); g.lineTo(78, 18); g.lineTo(-70, 18); g.fill();
    g.fillStyle = "#c8453a"; g.fillRect(-90, -20, 190, 8); g.fillStyle = "#f2f4f7"; g.fillRect(-30, -52, 70, 32); g.fillRect(-10, -70, 36, 18);
    g.fillStyle = "#35c4ff"; for (var i = 0; i < 4; i++) g.fillRect(-24 + i * 16, -44, 9, 9);
    g.fillStyle = "#c8453a"; g.fillRect(54, -62, 14, 42); g.fillStyle = "#111"; g.fillRect(54, -62, 14, 8);
    g.fillStyle = "rgba(220,225,230,.55)"; for (var j = 0; j < 4; j++) { g.beginPath(); g.arc(61 + j * 12 + Math.sin(t + j) * 4, -74 - j * 16, 8 + j * 3, 0, 6.3); g.fill(); }
    g.restore();
  }
  function surface(g, cur, t) {
    var sy = SUBY - cur * S;
    if (sy < -80) return;
    var sk = g.createLinearGradient(0, sy - 400, 0, sy); sk.addColorStop(0, "#4a9fe0"); sk.addColorStop(1, "#d6f1ff");
    g.fillStyle = sk; g.fillRect(0, 0, W, Math.max(0, sy));
    glow(g, W * 0.76, sy - 210, 150, [255, 240, 170], 0.95);
    g.fillStyle = "#fff8d0"; g.beginPath(); g.arc(W * 0.76, sy - 210, 34, 0, 6.3); g.fill();
    g.fillStyle = "rgba(255,255,255,.85)";
    for (var i = 0; i < 4; i++) { var cx = ((t * 7 + i * (W / 3.2)) % (W + 240)) - 120, cy = sy - 150 - (i % 2) * 70; [[0, 0, 40], [34, 6, 30], [-34, 8, 28], [14, -10, 28]].forEach(function (c) { g.beginPath(); g.arc(cx + c[0], cy + c[1], c[2], 0, 6.3); g.fill(); }); }
    g.strokeStyle = "rgba(40,50,70,.7)"; g.lineWidth = 2;
    for (var b = 0; b < 3; b++) { var bx = ((t * 40 + b * 260) % (W + 200)) - 60, by = sy - 120 - b * 24 + Math.sin(t * 2 + b) * 8; g.beginPath(); g.moveTo(bx - 9, by); g.quadraticCurveTo(bx - 4, by - 7, bx, by); g.quadraticCurveTo(bx + 4, by - 7, bx + 9, by); g.stroke(); }
    drawShip(g, W * 0.72, sy, t);
    g.fillStyle = "rgba(255,255,255,.45)"; g.beginPath(); g.moveTo(0, sy);
    for (var x = 0; x <= W; x += 14) g.lineTo(x, sy + Math.sin(x * 0.03 + t * 1.6) * 3.5);
    g.lineTo(W, sy + 12); g.lineTo(0, sy + 12); g.fill();
  }
  function rays(g, cur, t) {
    var a = Math.max(0, 1 - cur / 1200) * 0.22; if (a < 0.01) return;
    var sy = SUBY - cur * S;
    for (var i = 0; i < 7; i++) {
      var x0 = W * (i / 6.5) + Math.sin(t * 0.4 + i) * 30, w = 40 + (i % 3) * 26, lg = g.createLinearGradient(0, sy, 0, sy + H * 1.1);
      lg.addColorStop(0, "rgba(220,248,255," + a + ")"); lg.addColorStop(1, "rgba(220,248,255,0)");
      g.fillStyle = lg; g.beginPath(); g.moveTo(x0, sy); g.lineTo(x0 + w, sy); g.lineTo(x0 + w * 2.4 - 80, sy + H * 1.1); g.lineTo(x0 - w * 1.2 - 60, sy + H * 1.1); g.fill();
    }
  }
  function walls(g, l, cur) {
    var f = LF[l], k = [0.8, 0.56, 0.36][l], top = wcol(cur - SUBY / (S * f)), bot = wcol(cur + (H - SUBY) / (S * f));
    for (var side = 0; side < 2; side++) {
      var lg = g.createLinearGradient(0, 0, 0, H); lg.addColorStop(0, rgb(top, k)); lg.addColorStop(1, rgb(bot, k));
      g.fillStyle = lg; g.beginPath(); g.moveTo(side ? W : 0, -20);
      for (var y = -20; y <= H + 20; y += 14) { var dd = cur + (y - SUBY) / (S * f), w = wallW(l, side, dd) * W; g.lineTo(side ? W - w : w, y); }
      g.lineTo(side ? W : 0, H + 20); g.closePath(); g.fill();
      g.strokeStyle = "rgba(255,255,255,.07)"; g.lineWidth = 2; g.beginPath();
      for (var y2 = -20; y2 <= H + 20; y2 += 14) { var d2 = cur + (y2 - SUBY) / (S * f), w2 = wallW(l, side, d2) * W; if (y2 === -20) g.moveTo(side ? W - w2 : w2, y2); else g.lineTo(side ? W - w2 : w2, y2); }
      g.stroke();
    }
  }
  function drawObj(g, o, cur, t, dt) {
    var f = LF[o.l], y = SUBY + (o.d - cur) * S * f;
    if (y < -200 || y > H + 200) return;
    var x, dir = o.dir;
    if (ATT[o.k]) { var w = wallW(o.l, o.side, o.d) * W; x = o.side ? W - w : w; dir = o.side ? -1 : 1; }
    else { o.x += o.sp * o.dir * dt; if (o.x > 1.3) o.x = -0.3; if (o.x < -0.3) o.x = 1.3; x = o.x * W; }
    var L = Math.max(20, 62 - (o.d / MAXD) * 40), sc = o.s * (0.6 + 0.5 * f), deep = Math.min(1, o.d / 3500);
    wg.save(); wg.translate(x, y); wg.globalAlpha = [0.55, 0.8, 1][o.l]; wg.scale(dir * sc, sc);
    K[o.k](wg, o, t, L, deep);
    wg.restore();
  }
  function floorLayer(g, cur, t) {
    var fy = SUBY + (MAXD + 170 - cur) * S; if (fy > H + 60) return;
    g.fillStyle = "rgb(30,36,48)"; g.beginPath(); g.moveTo(0, H + 8);
    for (var x = 0; x <= W; x += 20) g.lineTo(x, fy + Math.sin(x * 0.012) * 14 + Math.sin(x * 0.05) * 4);
    g.lineTo(W, H + 8); g.fill();
    [[0.28, "chest"], [0.52, "bones"], [0.74, "vent"], [0.9, "crystal"]].forEach(function (c, i) {
      g.save(); g.translate(c[0] * W, fy - 2 + Math.sin(c[0] * W * 0.012) * 10); g.scale(1.6, 1.6); K[c[1]](g, { h: 200 + i * 60, ph: i }, t, 30, 1); g.restore();
    });
  }

  var snow = [], bub = [], spk = [], rings = [], i0;
  for (i0 = 0; i0 < 80; i0++) snow.push({ x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.9 });

  function foreLayer(g, cur, vel, dt, t, tilt) {
    g.clearRect(0, 0, W, H);
    var deep = Math.min(1, cur / MAXD);
    snow.forEach(function (s) {
      s.y -= (vel * S * s.z * dt + 6 * s.z * dt) / H;
      if (s.y < -0.02) s.y += 1.04; if (s.y > 1.02) s.y -= 1.04;
      var x = s.x * W + Math.sin(t + s.z * 9) * 8, y = s.y * H, len = Math.min(70, Math.abs(vel * S * s.z) * 0.04);
      g.strokeStyle = "rgba(225,247,255," + (0.18 + 0.4 * s.z) + ")"; g.lineWidth = s.z * 1.6;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + (vel > 0 ? len : -len) + 1); g.stroke();
    });
    if (Math.random() < dt * 14) bub.push({ x: SUBX - 54 + Math.random() * 8, y: SUBY + Math.random() * 10 - 5, r: 1.5 + Math.random() * 3.5, vx: (Math.random() - 0.5) * 12 });
    bub = bub.filter(function (b) { return b.y > -10 && b.y < H + 10 && b.x > -10; });
    g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 1;
    bub.forEach(function (b) { b.y -= (36 + b.r * 8) * dt + vel * S * dt; b.x += b.vx * dt - 24 * dt; g.beginPath(); g.arc(b.x, b.y, b.r, 0, 6.3); g.stroke(); });
    var ba = 0.07 + deep * 0.3;
    g.save(); g.globalCompositeOperation = "lighter"; g.translate(SUBX + 44, SUBY + 2); g.rotate(tilt * Math.PI / 180);
    var bm = g.createLinearGradient(0, 0, 380, 0); bm.addColorStop(0, "rgba(255,246,176," + ba + ")"); bm.addColorStop(1, "rgba(255,246,176,0)");
    g.fillStyle = bm; g.beginPath(); g.moveTo(0, -3); g.lineTo(380, -95); g.lineTo(380, 100); g.lineTo(0, 5); g.fill(); g.restore();
    rings = rings.filter(function (r) { return r.a > 0; });
    rings.forEach(function (r) { g.strokeStyle = r.c; g.globalAlpha = Math.max(0, r.a); g.lineWidth = 3; g.beginPath(); g.arc(SUBX, SUBY, r.r, 0, 6.3); g.stroke(); g.globalAlpha = 1; r.r += 220 * dt; r.a -= 1.1 * dt; });
    spk = spk.filter(function (p) { return p.l > 0; });
    spk.forEach(function (p) { p.x += p.vx; p.y += p.vy; p.vx *= 0.97; p.vy *= 0.97; p.l -= 0.016; g.globalAlpha = Math.max(0, p.l); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, 1.5 + p.l * 2.5, 0, 6.3); g.fill(); });
    g.globalAlpha = 1;
  }

  return {
    resize: function (w, h, dpr) {
      W = w; H = h;
      SUBX = w * 0.5; SUBY0 = Math.max(56, Math.min(140, h * 0.17)); SUBY1 = Math.max(100, Math.min(230, h * 0.27)); SUBY = SUBY0;
      wc.width = Math.round(w * dpr); wc.height = Math.round(h * dpr); fc.width = wc.width; fc.height = wc.height;
      wg.setTransform(dpr, 0, 0, dpr, 0, 0); fg.setTransform(dpr, 0, 0, dpr, 0, 0);
    },
    geom: function () { return { x: SUBX, y: SUBY, mid: SUBY1 }; },
    /* p = 0: a hajó a kezdő (magas) helyén; p = 1: lejjebb, kicsit a képernyő közepe felé */
    setProgress: function (p) { SUBY = SUBY0 + (SUBY1 - SUBY0) * p; },
    spark: function (c) { for (var k = 0; k < 40; k++) { var an = Math.random() * 6.28, v = 1 + Math.random() * 4.5; spk.push({ x: SUBX, y: SUBY, vx: Math.cos(an) * v, vy: Math.sin(an) * v, l: 1, c: c }); } },
    ring: function (c) { rings.push({ r: 14, a: 0.9, c: c }); },
    frame: function (now, cur, vel, dt, tilt) {
      try {
        var t = now / 1000, g = wg, top = wcol(cur - SUBY / S), bot = wcol(cur + (H - SUBY) / S);
        var bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, rgb(top)); bg.addColorStop(1, rgb(bot));
        g.fillStyle = bg; g.fillRect(0, 0, W, H);
        surface(g, cur, t); rays(g, cur, t);
        for (var l = 0; l < 3; l++) {
          walls(g, l, cur);
          for (var i = 0; i < byL[l].length; i++) drawObj(g, byL[l][i], cur, t, dt);
          if (l < 2) { g.fillStyle = rgb(wcol(cur), 1, 0.15); g.fillRect(0, 0, W, H); }
        }
        floorLayer(g, cur, t);
        foreLayer(fg, cur, vel, dt, t, tilt);
      } catch (e) { if (!frame.err) { frame.err = 1; if (typeof console !== "undefined") console.error(e); } }
    }
  };
}

/* ======== Rákillió – a teljes játék (egy fájl, a HTML és az App.tsx is ezt használja) ======== */
var TIERS = [
  { min: 10, name: "Gyakori", pts: 5, color: "#7a8ea0", ico: "⚪" }, { min: 5, name: "Ismert", pts: 15, color: "#5aa9e6", ico: "🔵" },
  { min: 2.5, name: "Szokatlan", pts: 30, color: "#3ddc97", ico: "🟢" }, { min: 1.2, name: "Ritka", pts: 50, color: "#f2c94c", ico: "🟡" },
  { min: 0.5, name: "Nagyon ritka", pts: 75, color: "#ff9f43", ico: "🟠" }, { min: 0, name: "Egy a krillióból", pts: 100, color: "#ff5fa2", ico: "💎" }
];
var RTIERS = [
  { min: 10, name: "A leggyakoribb", pts: 100, color: "#35c4ff", ico: "🥇" }, { min: 5, name: "Nagyon gyakori", pts: 75, color: "#5aa9e6", ico: "🥈" },
  { min: 2.5, name: "Gyakori", pts: 50, color: "#3ddc97", ico: "🥉" }, { min: 1.2, name: "Szokatlan", pts: 30, color: "#f2c94c", ico: "🟡" },
  { min: 0.5, name: "Ritka", pts: 15, color: "#ff9f43", ico: "🟠" }, { min: 0, name: "Túl ritka", pts: 5, color: "#7a8ea0", ico: "🫧" }
];
var TIME = 25, MAXD = 7000, START_DAY = "2026-11-25";
/* Ide írd a Cloudflare Worker címét (lásd worker.js), ha szeretnéd, hogy AI döntsön bármilyen válaszról. Üresen hagyva nem használ semmilyen fizetős szolgáltatást. */
var AI_URL = "";

var norm = function (s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, ""); };
var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
var fmt = function (n) { return n.toLocaleString("hu-HU"); };
function tierOf(pct, mode) { var T = mode === "rise" ? RTIERS : TIERS; for (var i = 0; i < T.length; i++) if (pct >= T[i].min) return T[i]; return T[T.length - 1]; }
function namesOf(a) { return [a[0]].concat(a[2] ? a[2].split("|") : []); }
function findAnswer(q, text) {
  var n = norm(text); if (!n) return null;
  for (var i = 0; i < q.a.length; i++) { var ns = namesOf(q.a[i]); for (var k = 0; k < ns.length; k++) if (norm(ns[k]) === n) return q.a[i]; }
  return null;
}
function osa(a, b) {
  var m = [], i, j;
  for (i = 0; i <= a.length; i++) m[i] = [i];
  for (j = 1; j <= b.length; j++) m[0][j] = j;
  for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
    m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) m[i][j] = Math.min(m[i][j], m[i - 2][j - 2] + 1);
  }
  return m[a.length][b.length];
}
/* elgépelés esetén: „Erre gondoltál?” javaslat */
function suggest(q, text) {
  var n = norm(text); if (n.length < 3) return null;
  var thr = n.length <= 4 ? 1 : n.length <= 9 ? 2 : 3, best = null, bd = 99;
  q.a.forEach(function (a) { namesOf(a).forEach(function (nm) { var nn = norm(nm), d = osa(n, nn); if (nn.length >= 4 && nn.indexOf(n) === 0) d = Math.min(d, 1); if (d <= thr && d < bd) { bd = d; best = a; } }); });
  return best;
}
function rarest(q) { return q.a.slice().sort(function (x, y) { return x[1] - y[1]; })[0][0]; }
function mostCommon(q) { return q.a.slice().sort(function (x, y) { return y[1] - x[1]; })[0][0]; }

function keyOf(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
function todayKey() { return keyOf(new Date()); }
function daysList() {
  var out = [], p = START_DAY.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]), end = todayKey();
  for (var i = 0; i < 4000; i++) { var k = keyOf(d); if (k > end) break; out.unshift(k); d.setDate(d.getDate() + 1); }
  return out;
}
var MONTHS = ["jan.", "febr.", "márc.", "ápr.", "máj.", "jún.", "júl.", "aug.", "szept.", "okt.", "nov.", "dec."];
function dayLabel(k) { var p = k.split("-"); return p[0] + ". " + MONTHS[+p[1] - 1] + " " + (+p[2]) + "."; }
function lsGet(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function shuffle(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function dayIndex(day) {
  var a = START_DAY.split("-"), b = day.split("-");
  return Math.round((Date.UTC(+b[0], +b[1] - 1, +b[2]) - Date.UTC(+a[0], +a[1] - 1, +a[2])) / 864e5);
}
var PERM = null;
function perm() {
  if (!PERM) {
    var r = rng(hash("rakillio-perm")), groups = {}, items = [];
    Q.forEach(function (q, i) { var c = q.c || "x"; (groups[c] = groups[c] || []).push(i); });
    Object.keys(groups).sort().forEach(function (c) {
      var gr = shuffle(groups[c], r), n = gr.length;
      gr.forEach(function (idx, j) { items.push({ i: idx, k: (j + 0.5 + (r() - 0.5) * 0.7) / n }); });
    });
    items.sort(function (a, b) { return a.k - b.k; });
    PERM = items.map(function (x) { return x.i; });
  }
  return PERM;
}
/* ne jöjjön egymás után két hasonló témájú kérdés */
function spread(res) {
  var c = function (i) { return Q[i].c || "x"; };
  for (var a = 1; a < res.length; a++) if (c(res[a]) === c(res[a - 1])) for (var b = a + 1; b < res.length; b++) if (c(res[b]) !== c(res[a - 1])) { var t = res[a]; res[a] = res[b]; res[b] = t; break; }
  return res;
}
/* A napi kérdéssor: a kérdések fix, kevert sorrendben követik egymást, naponta 7 újabb jön.
   Az első megnyitáskor eltároljuk, így később is ugyanaz marad. */
function pickOrder(prac, day) {
  if (prac) { var PP = perm(), s0 = Math.floor(Math.random() * PP.length), w0 = []; for (var z = 0; z < 7; z++) w0.push(PP[(s0 + z) % PP.length]); return spread(shuffle(w0, Math.random)); }
  var st = lsGet("melyviz:set:" + day);
  if (st && st.length === 7 && st.every(function (i) { return Q[i]; })) return st;
  var P = perm(), n = P.length, s = (((dayIndex(day) * 7) % n) + n) % n, res = [];
  for (var i = 0; i < 7; i++) res.push(P[(s + i) % n]);
  spread(shuffle(res, rng(hash("o-" + day))));
  lsSet("melyviz:set:" + day, res);
  return res;
}
function getSaved(day) { return lsGet("melyviz:" + day); }
function putSaved(day, v) { lsSet("melyviz:" + day, v); }

/* ---- Ismeretlen válasz ellenőrzése a Wikidata nyílt adatbázisában ---- */
function webCheck(q, text) {
  var wd = q.wd, n = norm(text);
  if (!wd || n.length < 3 || typeof fetch !== "function" || (typeof navigator !== "undefined" && navigator.onLine === false)) return Promise.resolve(null);
  var re = wd.d ? new RegExp(wd.d, "i") : null, rules = !!(wd.p31 || wd.p30 || wd.p17 || wd.pop);
  var ctl = typeof AbortController === "function" ? new AbortController() : null, timer = setTimeout(function () { if (ctl) ctl.abort(); }, 6500);
  var base = "https://www.wikidata.org/w/api.php?format=json&origin=*", opt = ctl ? { signal: ctl.signal } : {};
  var pretty = function (c) { var s = (c.match && c.match.text) || text.trim(); return s.charAt(0).toUpperCase() + s.slice(1); };
  return fetch(base + "&action=wbsearchentities&language=hu&uselang=en&limit=10&search=" + encodeURIComponent(text), opt)
    .then(function (r) { return r.json(); })
    .then(function (s) {
      var c = (s.search || []).filter(function (x) { return x.match && norm(x.match.text || "") === n; }).slice(0, 6);
      if (!c.length) return null;
      if (re && !wd.strict) for (var i = 0; i < c.length; i++) if (re.test(c[i].description || "")) return pretty(c[i]);
      if (!rules) return null;
      return fetch(base + "&action=wbgetentities&props=claims&ids=" + c.map(function (x) { return x.id; }).join("|"), opt).then(function (r) { return r.json(); }).then(function (r) {
        for (var k = 0; k < c.length; k++) {
          var e = (r.entities || {})[c[k].id]; if (!e) continue;
          var cl = e.claims || {};
          var get = function (p) { return (cl[p] || []).map(function (x) { return x.mainsnak && x.mainsnak.datavalue && x.mainsnak.datavalue.value && x.mainsnak.datavalue.value.id; }).filter(Boolean); };
          var has = function (p, list) { return !list || get(p).some(function (x) { return list.indexOf(x) >= 0; }); };
          if (has("P31", wd.p31) && has("P30", wd.p30) && (!wd.p17 || get("P17").indexOf(wd.p17) >= 0) && (!wd.pop || (cl.P1082 && cl.P625))) return pretty(c[k]);
        }
        return null;
      });
    })
    .catch(function () { return null; })
    .then(function (v) { clearTimeout(timer); return v; });
}
function wikiCheck(q, text) {
  var n = norm(text);
  if (!q.h || n.length < 3 || typeof fetch !== "function" || (typeof navigator !== "undefined" && navigator.onLine === false)) return Promise.resolve(null);
  var re = new RegExp(q.h, "i");
  var ctl = typeof AbortController === "function" ? new AbortController() : null, timer = setTimeout(function () { if (ctl) ctl.abort(); }, 6500);
  var url = "https://hu.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=0&gsrlimit=6&gsrsearch=" + encodeURIComponent(text) + "&prop=extracts|pageprops&exintro=1&explaintext=1&exchars=420&exlimit=max";
  return fetch(url, ctl ? { signal: ctl.signal } : {})
    .then(function (r) { return r.json(); })
    .then(function (r) {
      var pages = r.query && r.query.pages ? Object.keys(r.query.pages).map(function (k) { return r.query.pages[k]; }) : [];
      pages.sort(function (a, b) { return (a.index || 0) - (b.index || 0); });
      for (var i = 0; i < pages.length; i++) {
        var p = pages[i], base = (p.title || "").replace(/\s*\(.*\)\s*$/, "");
        if (norm(base) !== n) continue;
        if (p.pageprops && p.pageprops.disambiguation !== undefined) continue;
        if (re.test(p.extract || "")) return base;
      }
      return null;
    })
    .catch(function () { return null; })
    .then(function (v) { clearTimeout(timer); return v; });
}
function streak() {
  var d = new Date(), n = 0;
  if (!getSaved(keyOf(d))) d.setDate(d.getDate() - 1);
  for (var i = 0; i < 4000; i++) { var k = keyOf(d); if (k < START_DAY || !getSaved(k)) break; n++; d.setDate(d.getDate() - 1); }
  return n;
}
function aiCheck(q, text) {
  if (!AI_URL) return Promise.resolve(null);
  var ctl = typeof AbortController === "function" ? new AbortController() : null, timer = setTimeout(function () { if (ctl) ctl.abort(); }, 9000);
  return fetch(AI_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q.p, answer: text.slice(0, 60) }), signal: ctl ? ctl.signal : undefined })
    .then(function (r) { return r.json(); })
    .then(function (j) { return j && j.ok === true && typeof j.label === "string" && j.label.trim() ? j.label.trim().slice(0, 40) : null; })
    .catch(function () { return null; })
    .then(function (v) { clearTimeout(timer); return v; });
}
/* a felismert új válaszokat megjegyezzük, így legközelebb azonnal elfogadja */
function learn(q, label) {
  if (findAnswer(q, label)) return;
  q.a.push([label, 0.4]);
  var L = lsGet("melyviz:learned") || {};
  (L[q.p] = L[q.p] || []).push(label);
  lsSet("melyviz:learned", L);
}
(function mergeLearned() {
  var L = lsGet("melyviz:learned"); if (!L) return;
  Q.forEach(function (q) { (L[q.p] || []).forEach(function (n) { if (!findAnswer(q, n)) q.a.push([n, 0.4]); }); });
})();

var SUBSVG = '<svg viewBox="0 0 96 52" width="96" height="52" aria-hidden="true"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".6" stop-color="#f2c94c"/><stop offset="1" stop-color="#c99a22"/></linearGradient></defs><rect x="50" y="1" width="3" height="8" fill="#b88a1c"/><rect x="50" y="1" width="12" height="3" rx="1.5" fill="#b88a1c"/><rect x="40" y="7" width="24" height="14" rx="5" fill="url(#sg)" stroke="#9c7414" stroke-width="1.5"/><ellipse cx="50" cy="32" rx="38" ry="16" fill="url(#sg)" stroke="#9c7414" stroke-width="1.5"/><path d="M16 32 L4 20 L4 44 Z" fill="#c99a22" stroke="#9c7414" stroke-width="1.5"/><g class="prop"><ellipse cx="3" cy="32" rx="2.5" ry="12" fill="#8a6a15"/></g><circle cx="34" cy="31" r="5" fill="#8ff0ff" stroke="#9c7414" stroke-width="2"/><circle cx="50" cy="31" r="5" fill="#8ff0ff" stroke="#9c7414" stroke-width="2"/><circle cx="66" cy="31" r="5" fill="#8ff0ff" stroke="#9c7414" stroke-width="2"/><path d="M30 25 q8 -4 18 -3" stroke="#ffffffaa" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="86" cy="32" r="3" fill="#fff6b0"/></svg>';


/* ======== SKINEK (a napi sorozattal oldhatók fel) ======== */
function subSvg(u, c, extra) {
  var win = [34, 50, 66].map(function (x) { return '<circle cx="' + x + '" cy="31" r="5" fill="#8ff0ff" stroke="' + c[3] + '" stroke-width="2"/>'; }).join("");
  return '<svg viewBox="0 0 96 52" width="96" height="52" aria-hidden="true"><defs><linearGradient id="g' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".6" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient></defs>' +
    '<rect x="50" y="1" width="3" height="8" fill="' + c[3] + '"/><rect x="50" y="1" width="12" height="3" rx="1.5" fill="' + c[3] + '"/>' +
    '<rect x="40" y="7" width="24" height="14" rx="5" fill="url(#g' + u + ')" stroke="' + c[3] + '" stroke-width="1.5"/><ellipse cx="50" cy="32" rx="38" ry="16" fill="url(#g' + u + ')" stroke="' + c[3] + '" stroke-width="1.5"/>' +
    '<path d="M16 32 L4 20 L4 44 Z" fill="' + c[2] + '" stroke="' + c[3] + '" stroke-width="1.5"/><g class="prop"><ellipse cx="3" cy="32" rx="2.5" ry="12" fill="' + c[3] + '"/></g>' + win +
    '<path d="M30 25 q8 -4 18 -3" stroke="#ffffffaa" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="86" cy="32" r="3" fill="#fff6b0"/>' + (extra || "") + "</svg>";
}
var SKINS = [
  { id: "sarga", name: "Sárga tengeralattjáró", need: 0, svg: function (u) { return subSvg(u, ["#ffe27a", "#f2c94c", "#c99a22", "#9c7414"]); } },
  { id: "korall", name: "Korall", need: 3, svg: function (u) { return subSvg(u, ["#ffb3a8", "#ff7a6b", "#d9483b", "#8f2a22"]); } },
  { id: "tenger", name: "Tengerzöld", need: 7, svg: function (u) { return subSvg(u, ["#9bf0cf", "#4fd1a1", "#2a9c75", "#13694e"], '<rect x="14" y="38" width="72" height="3" rx="1.5" fill="#ffffffaa"/>'); } },
  { id: "gomb", name: "Batiszféra", need: 14, svg: function (u) {
    return '<svg viewBox="0 0 96 52" width="96" height="52" aria-hidden="true"><defs><radialGradient id="g' + u + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#b5e3ff"/><stop offset="1" stop-color="#2b6cb0"/></radialGradient></defs>' +
      '<rect x="46" y="2" width="8" height="9" rx="2" fill="#1d4f86"/><circle cx="50" cy="30" r="22" fill="url(#g' + u + ')" stroke="#1d4f86" stroke-width="2"/><circle cx="57" cy="28" r="9" fill="#d3f4ff" stroke="#1d4f86" stroke-width="2.5"/>' +
      '<path d="M53 24 q4 -3 8 -1" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><g class="prop"><ellipse cx="24" cy="34" rx="3" ry="9" fill="#1d4f86"/></g><circle cx="80" cy="32" r="3" fill="#fff6b0"/></svg>'; } },
  { id: "delfin", name: "Delfin", need: 30, svg: function (u) {
    return '<svg viewBox="0 0 96 52" width="96" height="52" aria-hidden="true"><defs><linearGradient id="g' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa8d8"/><stop offset="1" stop-color="#d9efff"/></linearGradient></defs>' +
      '<g class="prop"><path d="M16 30 Q6 22 3 11 Q11 16 20 23 Q11 31 5 43 Q9 35 16 30Z" fill="#4a86b8"/></g>' +
      '<path d="M14 30 C24 14 52 10 74 20 C84 24 90 28 94 30 C88 33 82 33 76 33 C66 42 40 44 24 38 Z" fill="url(#g' + u + ')" stroke="#3a6f9c" stroke-width="1.5"/>' +
      '<path d="M44 16 Q50 4 58 14Z" fill="#4a86b8"/><path d="M40 37 Q46 47 54 38Z" fill="#4a86b8"/><circle cx="76" cy="25" r="2.4" fill="#10243a"/><path d="M82 30 q4 2 8 0" stroke="#3a6f9c" stroke-width="1.5" fill="none"/></svg>'; } },
  { id: "arany", name: "Arany", need: 60, svg: function (u) { return subSvg(u, ["#fff2a8", "#ffd21e", "#d99a00", "#8f6200"], '<path d="M58 10l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z" fill="#fff"/><rect x="14" y="38" width="72" height="3" rx="1.5" fill="#fff8c4"/>'); } }
];
function bestStreak() { var s = streak(), b = +(lsGet("melyviz:best") || 0); if (s > b) { b = s; lsSet("melyviz:best", b); } return b; }
function getSkin() { var id = lsGet("melyviz:skin") || "sarga", k = SKINS.filter(function (x) { return x.id === id; })[0]; return k && bestStreak() >= k.need ? k : SKINS[0]; }

/* ======== RANGLISTA (közös: Cloudflare Worker, előnézetben: db, egyébként csak ezen az eszközön) ======== */
/* Ide írd a ranglista-szerver (leaderboard-worker.js) címét. Üresen hagyva a ranglista csak ezen az eszközön látszik. */
var LB_URL = "https://rakillio-lb.jakabtomi007.workers.dev";
function cid() { var c = null; try { c = localStorage.getItem("melyviz:cid"); } catch (e) {} if (!c) { c = Math.random().toString(36).slice(2, 12) + Date.now().toString(36); try { localStorage.setItem("melyviz:cid", c); } catch (e) {} } return c; }
function cleanName(s) { return String(s || "").replace(/[^\p{L}\p{N} _.\-]/gu, "").trim().slice(0, 14); }
var lbBackendP = null;
function lbBackend() {
  if (lbBackendP) return lbBackendP;
  lbBackendP = (async function () {
    if (LB_URL) return { kind: "worker" };
    try {
      if (typeof window !== "undefined" && window.claude && window.claude.use) {
        var db = await window.claude.use("db"), user = await window.claude.use("user");
        if (db && user) { var id = await user.id(); if (id) return { kind: "db", db: db, id: id }; }
      }
    } catch (e) {}
    return { kind: "local" };
  })();
  return lbBackendP;
}
function lbTop(day) {
  return lbBackend().then(function (b) {
    if (b.kind === "worker") return fetch(LB_URL.replace(/\/$/, "") + "/top?day=" + day + "&cid=" + encodeURIComponent(cid())).then(function (r) { return r.json(); }).then(function (j) { return { kind: "worker", rows: j.rows || [] }; });
    if (b.kind === "db") return b.db.collection("lb").get().then(function (snap) {
      var rows = []; snap.docs.forEach(function (d) { var x = d.data(), e = x && x.days && x.days[day]; if (e) rows.push({ n: String(x.name || ""), s: +e.s || 0, m: +e.m || 0, e: String(e.e || ""), me: d.id === b.id }); });
      return { kind: "db", rows: rows };
    });
    return { kind: "local", rows: lsGet("melyviz:lb:" + day) || [] };
  }).then(function (r) { r.rows.sort(function (a, b) { return b.s - a.s || b.m - a.m; }); r.rows = r.rows.slice(0, 50); return r; })
    .catch(function () { return { kind: "error", rows: [] }; });
}
function lbSubmit(day, name, s, m, e) {
  return lbBackend().then(function (b) {
    if (b.kind === "worker") return fetch(LB_URL.replace(/\/$/, "") + "/score", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ day: day, cid: cid(), n: name, s: s, m: m, e: e }) }).then(function (r) { return r.json(); }).then(function (j) { return { ok: !!(j && j.ok), kind: "worker" }; });
    if (b.kind === "db") {
      var ref = b.db.doc("lb/" + b.id);
      return ref.get().then(function (sn) {
        var x = (sn.exists && sn.data()) || {}, days = Object.assign({}, x.days || {});
        days[day] = { s: s, m: m, e: e };
        Object.keys(days).sort().slice(0, -14).forEach(function (k) { delete days[k]; });
        return ref.set({ name: name, days: days });
      }).then(function () { return { ok: true, kind: "db" }; });
    }
    var L = (lsGet("melyviz:lb:" + day) || []).filter(function (x) { return !x.me; });
    L.push({ n: name, s: s, m: m, e: e, me: true }); lsSet("melyviz:lb:" + day, L);
    return { ok: true, kind: "local" };
  }).catch(function () { return { ok: false, kind: "error" }; });
}

var CSS = `
.rk{position:fixed;left:0;top:0;width:100%;height:100vh;height:100dvh;overflow:hidden;touch-action:manipulation;overscroll-behavior:none;background:#020d1c;color:#eaf6ff;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-tap-highlight-color:transparent}
.rk *{box-sizing:border-box}
.rk canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
.rk #fc{pointer-events:none}
.rk .sub{position:absolute;line-height:0;will-change:transform;filter:drop-shadow(0 6px 10px #0009);pointer-events:none}
.rk .sub .prop{transform-box:fill-box;transform-origin:center;animation:rkprop .16s linear infinite}
@keyframes rkprop{50%{transform:scaleY(.25)}}
.rk .hud{position:absolute;inset:0;pointer-events:none}
.rk .hud button,.rk .hud input,.rk .hud .sheet,.rk .hud .tbl{pointer-events:auto}
.rk .gauge{position:absolute;right:16px;top:64px;bottom:22px;width:30px;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none;text-shadow:0 1px 6px #000}
.rk .gauge small{font-size:.7rem;color:#d2ecff;writing-mode:vertical-rl}
.rk .track{flex:1;width:8px;border-radius:8px;background:#ffffff2e;position:relative}
.rk .fill{position:absolute;left:0;right:0;top:0;height:0;border-radius:8px;background:linear-gradient(#7fe3ff,#35c4ff)}
.rk .mk{position:absolute;left:-5px;width:18px;height:18px;margin-top:-9px;border-radius:50%;background:#ffe27a;border:2px solid #9c7414;top:0}
.rk .back{position:absolute;right:14px;top:calc(10px + env(safe-area-inset-top,0px));z-index:5;padding:7px 14px;font-size:.85rem}
.rk .btn{background:#35c4ff;color:#03233a;border:0;border-radius:14px;padding:12px 20px;font-weight:700;font-size:1rem;cursor:pointer;transition:transform .12s,filter .12s,box-shadow .12s;font-family:inherit}
.rk .btn:hover{transform:translateY(-1px);box-shadow:0 6px 18px #35c4ff44}
.rk .btn:active{transform:translateY(1px)}
.rk .btn.ghost{background:rgba(12,53,86,.82);color:#eaf6ff;font-weight:500;border:1px solid #2a6fa3}
.rk .btn.sm{padding:7px 13px;font-size:.85rem}
.rk input{flex:1;min-width:0;font-size:1.1rem;padding:14px 16px;border-radius:14px;border:1px solid #2a6fa3;background:rgba(3,20,37,.8);color:#fff;font-family:inherit}
.rk input:focus{outline:2px solid #35c4ff}
.rk .shake{animation:rkshk .35s;border-color:#ff6b6b}
@keyframes rkshk{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.rk .meta{display:flex;justify-content:space-between;font-size:.92rem;color:#d9f0ff}
.rk .timer{height:8px;border-radius:8px;background:#ffffff33;margin-top:8px;overflow:hidden}
.rk .timer i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#7fe3ff,#35c4ff)}
.rk .timer i.low{background:#ff6b6b}
.rk .q{font-size:clamp(1.5rem,4.6vw,2.7rem);line-height:1.15;margin-top:12px;font-weight:800}
.rk .qh{margin-top:6px;color:#bfe6ff;font-size:.95rem}
.rk .row{display:flex;gap:8px}
.rk .badmsg{min-height:1.5em;margin-top:8px;color:#ff8a8a;font-size:.95rem;text-shadow:0 1px 8px #000}
.rk .sug{display:none}
.rk .sug.on{display:block;margin:0 0 10px;padding:10px 12px;border:1px solid #35c4ff;border-radius:14px;background:rgba(10,58,92,.85);animation:rkpop .3s ease}
@keyframes rkpop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.rk .badge{display:inline-block;padding:5px 16px;border-radius:999px;font-weight:700;color:#04141f}
.rk .big{font-size:clamp(2rem,7vw,3.2rem);font-weight:800;margin:6px 0}
.rk .res p{margin:6px 0 16px;color:#e3f4ff;line-height:1.45}
.rk .logo{font-size:clamp(2.6rem,9vw,4.6rem);letter-spacing:-.03em;margin:0}
.rk .logo em{font-style:normal;background:linear-gradient(90deg,#7fe3ff,#fff,#35c4ff,#7fe3ff);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rkshim 6s linear infinite}
@keyframes rkshim{to{background-position:300% 0}}
.rk .tag{color:#9fd3f2;margin:4px 0 18px}
.rk .lead{color:#b9dcf0;line-height:1.6}
.rk .tiers{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0}
.rk .tier{font-size:.74rem;padding:3px 10px;border-radius:999px;background:#0c3556;color:#9fd3f2}
.rk .btns{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}
.rk h3{font-size:1.15rem;margin:22px 0 4px}
.rk .hint{color:#8fb4cc;font-size:.82rem}
.rk .archive{max-height:340px;overflow:auto;display:grid;gap:6px;padding-right:4px;margin-top:8px}
.rk .arow{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;background:#031425b3;border:1px solid #1f5278;border-radius:12px;padding:8px 12px;font-size:.88rem}
.rk .arow em{font-style:normal;font-size:.7rem;background:#35c4ff;color:#03233a;border-radius:999px;padding:1px 7px;margin-left:4px}
.rk .arow .btn{padding:6px 12px;font-size:.82rem}
.rk .center{text-align:center}
.rk .score{font-size:clamp(3.4rem,14vw,6rem);font-weight:800;line-height:1;color:#fff}
.rk .pts{color:#35c4ff;margin:6px 0;letter-spacing:.05em}
.rk .perf{margin:16px 0;padding:14px;border:1px solid #1f5278;border-radius:14px;background:#03142599}
.rk .perf h3{margin:0 0 4px}
.rk table{width:100%;border-collapse:collapse;font-size:.88rem;margin:14px 0}
.rk td,.rk th{padding:7px 4px;border-bottom:1px solid #1f527855;text-align:left}
.rk th{color:#8fb4cc;font-weight:500;font-size:.75rem}
.rk .flash{position:absolute;inset:0;pointer-events:none;z-index:6;animation:rkfl 1s ease-out forwards}
@keyframes rkfl{from{opacity:1}to{opacity:0}}
.rk .bigm{font-size:clamp(2.4rem,8vw,4.6rem);font-weight:800;letter-spacing:-.02em;line-height:1.05;margin-bottom:8px;text-shadow:0 4px 24px #000a}
.rk .res{animation:rkpop .4s ease}
.rk .col{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;justify-content:safe center;text-align:center;padding:calc(var(--suby,100px) + 46px) 60px calc(18px + env(safe-area-inset-bottom,0px)) 60px;overflow:auto;text-shadow:0 2px 14px #000c,0 0 3px #0008;background:radial-gradient(ellipse 85% 75% at 50% 62%,rgba(2,13,28,.55),rgba(2,13,28,0) 100%);pointer-events:auto}
.rk .col>*{width:min(100%,640px);flex:none}
.rk .col .row{text-align:left}
.rk .sheet{position:absolute;inset:0;overflow:auto;background:linear-gradient(180deg,rgba(6,48,79,.82),rgba(2,13,28,.94));padding:calc(46px + env(safe-area-inset-top,0px)) 56px 60px 20px}
.rk .in{max-width:680px;margin:0 auto}
@media(max-width:619px){.rk .col{padding-left:14px;padding-right:54px}.rk .q{font-size:clamp(1.25rem,6vw,1.7rem)}.rk .bigm{font-size:2.4rem;margin-bottom:2px}.rk .sheet{padding:calc(46px + env(safe-area-inset-top,0px)) 54px 60px 16px}.rk .back{padding:6px 11px}}
@media(max-height:480px){.rk .col{padding-top:calc(var(--suby,60px) + 30px)}.rk .q{font-size:1.3rem;margin-top:6px}.rk .bigm{font-size:2rem}.rk .res p{margin:4px 0 10px}}
.rk .mgrid{display:grid;grid-template-columns:minmax(230px,300px) minmax(0,620px) minmax(230px,290px);gap:26px;justify-content:center;align-items:start;max-width:1260px;margin:0 auto}
.rk .side{background:rgba(3,20,37,.72);border:1px solid #1f5278;border-radius:16px;padding:14px}
.rk .side h3{margin:0 0 4px}
.rk .lbl{list-style:none;margin:8px 0;padding:0;display:grid;gap:4px;max-height:340px;overflow:auto}
.rk .lbr{display:grid;grid-template-columns:34px 1fr auto;gap:8px;align-items:center;padding:6px 8px;border-radius:10px;background:#0a2a45aa;font-size:.88rem}
.rk .lbr.me{outline:1px solid #35c4ff;background:#0e3a5c}
.rk .lbr .sc{font-weight:700;color:#7fe3ff}
.rk .skins{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px}
.rk .skin{background:#0a2a45aa;border:1px solid #1f5278;border-radius:12px;color:#eaf6ff;padding:8px;text-align:center;cursor:pointer;font-family:inherit;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:.82rem}
.rk .skin.on{outline:2px solid #35c4ff;background:#0e3a5c}
.rk .skin.lock{opacity:.55;cursor:not-allowed}
.rk .skin .th{line-height:0}.rk .skin .th svg{width:84px;height:auto}
@media(max-width:1099px){.rk .mgrid{grid-template-columns:minmax(0,680px)}.rk .mgrid .mid{order:1}.rk .mgrid .lbp{order:2}.rk .mgrid .skp{order:3}}
@media(prefers-reduced-motion:reduce){.rk .sub .prop,.rk .logo em{animation:none}}
`;

export function startGame(root) {
  var alive = true, cleanups = [], tm = 0, raf = 0;
  root.className = (root.className ? root.className + " " : "") + "rk";
  root.innerHTML = '<style>' + CSS + '</style><canvas id="wc"></canvas><div class="sub" id="sub"></div><canvas id="fc"></canvas><div class="hud" id="hud"></div><div class="gauge"><small id="gl">0 m</small><div class="track"><div class="fill" id="gf"></div><div class="mk" id="gk"></div></div><small>7000 m</small></div><button class="btn ghost back" id="back" style="display:none">← Vissza a menübe</button>';
  var $ = function (id) { return root.querySelector("#" + id); };
  function on(t, ev, fn) { t.addEventListener(ev, fn); cleanups.push(function () { t.removeEventListener(ev, fn); }); }
  $("sub").innerHTML = getSkin().svg("m");
  var world = createWorld($("wc"), $("fc"));
  function resize() {
    var w = root.clientWidth || window.innerWidth, h = root.clientHeight || window.innerHeight;
    world.resize(w, h, Math.min(window.devicePixelRatio || 1, 2));
    var g = world.geom(); $("sub").style.left = g.x + "px"; $("sub").style.top = g.y + "px"; root.style.setProperty("--suby", g.mid + "px");
  }
  resize(); on(window, "resize", resize);

  var hud = $("hud"), bigEl = null, appeals = 0;
  var screen = "menu", mode = "dive", practice = true, curDay = null, saveIt = false, order = [], round = 0, rounds = [];
  var cur = 0, vel = 0, tilt = 0, anim = null, left = 0, last = performance.now();

  function loop(now) {
    if (!alive) return;
    var dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
    if (anim) {
      var k = Math.min(1, (now - anim.t0) / anim.dur), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, nc = anim.from + (anim.to - anim.from) * e;
      vel += ((nc - cur) / dt - vel) * 0.35; cur = nc;
      if (k >= 1) { cur = anim.to; vel = 0; var cb = anim.done; anim = null; if (cb) cb(); }
    } else vel *= 0.85;
    tilt += (Math.max(-24, Math.min(30, vel * 0.065)) - tilt) * Math.min(1, dt * 8);
    var pr = Math.min(1, (mode === "rise" ? MAXD - cur : cur) / 500); pr = pr * pr * (3 - 2 * pr);
    world.setProgress(pr);
    world.frame(now, cur, vel, dt, tilt);
    $("sub").style.top = world.geom().y + "px";
    $("sub").style.transform = "translate(-50%,-50%) translateY(" + (Math.sin(now / 600) * 5).toFixed(1) + "px) rotate(" + (tilt + Math.sin(now / 900) * 1.5).toFixed(2) + "deg)";
    var f = Math.max(0, Math.min(1, cur / MAXD)) * 100;
    $("gf").style.height = f + "%"; $("gk").style.top = f + "%"; $("gl").textContent = fmt(Math.round(cur)) + " m";
    if (bigEl) bigEl.textContent = fmt(Math.round(cur)) + " m";
    raf = requestAnimationFrame(loop);
  }

  function setHud(cls, html) { hud.className = "hud " + cls; hud.innerHTML = html; bigEl = null; $("back").style.display = cls === "menu" ? "none" : ""; }
  function flash(color) { var f = document.createElement("div"); f.className = "flash"; f.style.background = "radial-gradient(circle," + color + "99,transparent 62%)"; root.appendChild(f); setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 1100); }
  var modeName = function () { return mode === "rise" ? "Felszállás" : "Merülés"; };

  /* ---------------- ranglista és skinek a menüben ---------------- */
  function lbShareHtml(note) {
    var nm = ""; try { nm = localStorage.getItem("melyviz:name") || ""; } catch (e) {}
    return '<div class="perf" id="lbbox" style="text-align:left"><h3>🏆 Oszd meg a pontszámod!</h3><p class="hint">' + (note || "Írd be a neved, és megjelenik a mai ranglistán.") + ' A pontszámot a saját géped küldi be, ezért a lista nem csalásbiztos.</p><div class="row"><input id="lbname" maxlength="14" placeholder="Neved" value="' + esc(nm) + '"><button class="btn" id="lbgo">Megosztás</button></div><div class="hint" id="lbmsg"></div></div>';
  }
  function fillLb(r, day) {
    var ol = $("lbl"), h = $("lbh"); if (!ol || !h) return;
    ol.innerHTML = "";
    h.textContent = r.kind === "error" ? "A ranglista most nem érhető el." : r.kind === "local" ? "Most csak ezen az eszközön látszik (a közös ranglistához be kell állítani a szervert)." : dayLabel(day) + " · " + r.rows.length + " játékos";
    r.rows.slice(0, 20).forEach(function (x, i) {
      var li = document.createElement("li"), a = document.createElement("span"), b = document.createElement("span"), c = document.createElement("span");
      li.className = "lbr" + (x.me ? " me" : ""); a.textContent = i < 3 ? ["🥇", "🥈", "🥉"][i] : (i + 1) + ".";
      b.textContent = x.n + (x.me ? " (te)" : ""); c.className = "sc"; c.textContent = x.s + " pont"; c.title = fmt(x.m) + " m";
      li.appendChild(a); li.appendChild(b); li.appendChild(c); ol.appendChild(li);
    });
    if (!r.rows.length && r.kind !== "error") { var e = document.createElement("li"); e.className = "hint"; e.textContent = "Ma még senki nem osztotta meg az eredményét."; ol.appendChild(e); }
  }
  function wireShare(day, entry) {
    var go = $("lbgo"), nm = $("lbname"), msg = $("lbmsg"); if (!go) return;
    go.onclick = function () {
      var n = cleanName(nm.value);
      if (n.length < 2) { msg.textContent = "Adj meg legalább 2 karakteres nevet."; return; }
      go.disabled = true; msg.textContent = "Küldés…"; try { localStorage.setItem("melyviz:name", n); } catch (e) {}
      lbSubmit(day, n, entry.s, entry.m, entry.e).then(function (r) {
        if (r.ok) { lsSet("melyviz:lbdone:" + day, { n: n }); msg.textContent = "Megosztva! ✓ Megjelent a ranglistán."; lbTop(day).then(function (t) { fillLb(t, day); }); }
        else { go.disabled = false; msg.textContent = r.kind === "db" ? "Nem sikerült: az előnézetben csak Közreműködő (vagy magasabb) jogosultsággal lehet megosztani." : "Nem sikerült elküldeni. Próbáld újra később."; }
      });
    };
  }
  function skinsHtml() {
    var best = bestStreak(), cur = getSkin().id;
    return '<h3>🎨 Skinek</h3><div class="hint">Napi sorozattal oldhatók fel (a legjobb sorozatod számít). Ez a hajó, delfin vagy gömb megy le és fel.</div><div class="hint" style="margin:6px 0 10px">Sorozat: <b>' + streak() + "</b> nap · legjobb: <b>" + best + '</b> nap</div><div class="skins">' +
      SKINS.map(function (k) {
        var ok = best >= k.need;
        return '<button class="skin' + (k.id === cur ? " on" : "") + (ok ? "" : " lock") + '" data-skin="' + k.id + '"' + (ok ? "" : " disabled") + '><span class="th">' + k.svg("t" + k.id) + "</span><b>" + esc(k.name) + '</b><span class="hint">' + (ok ? (k.id === cur ? "Használatban" : "Kiválasztás") : "🔒 " + k.need + " nap sorozat (még " + (k.need - best) + ")") + "</span></button>";
      }).join("") + "</div>";
  }

  /* ---------------- főmenü ---------------- */
  function showMenu() {
    clearInterval(tm); anim = null; cur = 0; vel = 0; mode = "dive"; screen = "menu";
    var t = todayKey(), s = getSaved(t);
    var tiers = TIERS.map(function (x) { return '<span class="tier">' + x.ico + " " + x.name + " · " + x.pts + " pt</span>"; }).join("");
    var rows = daysList().map(function (k) {
      var sv = getSaved(k);
      return '<div class="arow"><span>' + dayLabel(k) + (k === t ? " <em>ma</em>" : "") + '</span><span>' + (sv ? esc(sv.emoji) + " <b>" + fmt(sv.depth) + " m</b>" : '<span style="color:#8fb4cc">még nem játszottad</span>') + '</span><button class="btn' + (sv ? " ghost" : "") + '" data-day="' + k + '">' + (sv ? "Újra (nem számít)" : "Játék") + "</button></div>";
    }).join("");
    var unshared = !!s && !lsGet("melyviz:lbdone:" + t);
    setHud("menu", '<div class="sheet"><div class="mgrid"><div class="side lbp"><h3>🏆 Mai ranglista</h3><div class="hint" id="lbh">Betöltés…</div><ol class="lbl" id="lbl"></ol><button class="btn ghost sm" id="lbr">Frissítés</button>' + (unshared ? lbShareHtml("Ma már játszottál, oszd meg az eredményed!") : "") + '</div><div class="mid"><h1 class="logo">Rá<em>killió</em></h1><p class="tag">Minél ritkább a helyes válaszod, annál mélyebbre jutsz.</p>' +
      '<p class="lead">7 kérdést kapsz, mindegyikre ' + TIME + ' másodperced van. Sok válasz helyes, de az a kérdés, mennyien gondoltak rá: minél ritkább a jó válaszod, annál több pontot (és métert) kapsz. Ha elgépelsz valamit, megkérdezem, erre gondoltál-e. A „gyakoriság” a játék saját, beépített becslése, nem valódi játékosok adata.</p><div class="tiers">' + tiers + '</div>' +
      (s ? '<p style="margin:14px 0">A mai merülésed már megvan: <b>' + fmt(s.depth) + " m</b> " + esc(s.emoji) + '<br><span class="hint">Holnap új kérdéssor jön, a régieket lent találod.</span></p>' : "") +
      (streak() ? '<p class="hint" style="font-size:.95rem">🔥 Napi sorozat: <b>' + streak() + " nap</b></p>" : "") + '<div class="btns">' + (s ? "" : '<button class="btn" id="go">🌊 Mai napi merülés</button>') + '<button class="btn ghost" id="prac">Gyakorlás (véletlen kérdések)</button><button class="btn ghost" id="rise">⬆ Felszállás: a leggyakoribb válasz</button></div>' +
      '<p class="hint">Felszállás mód: a mélyből indulsz, és minél gyakoribb választ írsz, annál feljebb úszol a felszín felé.</p>' +
      '<h3>📅 Napi merülések archívuma</h3><div class="hint">2026. nov. 25-től minden napi kérdéssor el van tárolva, bármikor visszamehetsz rájuk.</div><div class="archive">' + rows + '</div></div><div class="side skp">' + skinsHtml() + "</div></div></div>");
    var go = $("go"); if (go) go.onclick = function () { startRun("dive", t, false); };
    $("prac").onclick = function () { startRun("dive", null, true); };
    $("rise").onclick = function () { startRun("rise", null, true); };
    var ds = hud.querySelectorAll("[data-day]");
    for (var i = 0; i < ds.length; i++) ds[i].onclick = (function (b) { return function () { startRun("dive", b.getAttribute("data-day"), false); }; })(ds[i]);
    lbTop(t).then(function (r) { fillLb(r, t); });
    $("lbr").onclick = function () { lbTop(t).then(function (r) { fillLb(r, t); }); };
    if (unshared) wireShare(t, { s: Math.round(s.depth / 10), m: s.depth, e: s.emoji });
    var sk = hud.querySelectorAll("[data-skin]");
    for (var j = 0; j < sk.length; j++) sk[j].onclick = (function (btn) { return function () {
      var sc = hud.querySelector(".sheet"), y0 = sc ? sc.scrollTop : 0;
      lsSet("melyviz:skin", btn.getAttribute("data-skin")); $("sub").innerHTML = getSkin().svg("m"); showMenu();
      var sc2 = hud.querySelector(".sheet"); if (sc2) sc2.scrollTop = y0;
    }; })(sk[j]);
  }
  function startRun(m, day, prac) {
    mode = m; practice = prac; curDay = day; saveIt = !prac && !!day && !getSaved(day);
    order = pickOrder(prac, day || ""); appeals = 0; round = 0; rounds = []; anim = null; vel = 0; cur = m === "rise" ? MAXD : 0;
    ask();
  }

  /* ---------------- kérdés ---------------- */
  function ask() {
    screen = "play"; clearInterval(tm);
    var q = Q[order[round]]; left = TIME * 10;
    setHud("play", '<div class="col"><div class="meta"><span>' + modeName() + " · " + (round + 1) + " / " + order.length + '. kérdés</span><span id="tt">' + TIME + ' mp</span></div><div class="timer"><i id="tb"></i></div><h2 class="q" style="margin-bottom:0"></h2>' + (mode === "rise" ? '<div class="qh">Írd be a LEGGYAKORIBB választ!</div>' : "") +
      '<div style="height:14px"></div><div class="sug" id="sug"></div><div class="row"><input id="in" autocomplete="off" autocapitalize="off" placeholder="Írd be a válaszod…"><button class="btn" id="ok">Küldés</button></div><div class="badmsg" id="bad"></div><button class="btn ghost sm" id="skip">Kihagyás</button></div>');
    hud.querySelector(".q").textContent = q.p;
    var inp = $("in"), bad = $("bad"), sug = $("sug"), done = false, pending = null, pendingText = "", checking = false;
    inp.focus();
    function finish(text) { if (done) return; done = true; clearInterval(tm); reveal(q, text); }
    function clearSug() { pending = null; sug.innerHTML = ""; sug.className = "sug"; }
    function badAnswer(v) {
      bad.style.color = ""; bad.textContent = "„" + v.trim() + "” nem jó, vagy nincs a listámban. Próbálj egy másikat!";
      if (appeals < 2 && v.trim().length >= 3) {
        var ab = document.createElement("button"); ab.className = "btn ghost sm"; ab.style.marginLeft = "8px"; ab.textContent = "Szerintem jó! (" + (2 - appeals) + " maradt)";
        ab.onclick = function () { if (done) return; appeals++; done = true; clearInterval(tm); var nm = v.trim(); reveal(q, nm, [nm.charAt(0).toUpperCase() + nm.slice(1), mode === "dive" ? 3 : 0.4], true); };
        bad.appendChild(ab);
      }
      inp.value = ""; inp.focus(); inp.classList.remove("shake"); void inp.offsetWidth; inp.classList.add("shake");
    }
    function online(v) {
      if (checking) return;
      if (!q.wd && !q.h && !AI_URL) { badAnswer(v); return; }
      checking = true; bad.style.color = "#bfe6ff"; bad.textContent = "Ellenőrzöm…";
      (q.wd ? webCheck(q, v) : Promise.resolve(null)).then(function (l) { return l || wikiCheck(q, v); }).then(function (l) { return l || aiCheck(q, v); }).then(function (label) {
        checking = false;
        if (done) return;
        if (label) { learn(q, label); bad.textContent = ""; finish(label); } else badAnswer(v);
      });
    }
    function submit() {
      var v = inp.value;
      if (checking) return;
      if (!v.trim()) { bad.textContent = "Írj be egy választ!"; return; }
      if (pending && norm(v) === pendingText) { finish(pending[0]); return; }
      if (findAnswer(q, v)) { finish(v); return; }
      var s = suggest(q, v);
      if (s) {
        pending = s; pendingText = norm(v); bad.textContent = "";
        sug.className = "sug on";
        sug.innerHTML = 'Erre gondoltál: <b></b>? <button class="btn sm" id="sy">Igen</button> <button class="btn ghost sm" id="sn">Nem</button>';
        sug.querySelector("b").textContent = s[0];
        $("sy").onclick = function () { finish(s[0]); };
        $("sn").onclick = function () { clearSug(); if (q.wd || q.h || AI_URL) online(v); else { inp.value = ""; inp.focus(); } };
        return;
      }
      online(v);
    }
    $("ok").onclick = submit;
    $("skip").onclick = function () { finish(""); };
    inp.onkeydown = function (e) { if (e.key === "Enter") submit(); };
    inp.oninput = function () { if (pending && norm(inp.value) !== pendingText) clearSug(); };
    tm = setInterval(function () {
      left--;
      var tb = $("tb"), tt = $("tt");
      if (tb) { tb.style.width = Math.max(0, left / (TIME * 10) * 100) + "%"; tb.className = left < 80 ? "low" : ""; }
      if (tt) tt.textContent = Math.max(0, Math.ceil(left / 10)) + " mp";
      if (left <= 0) finish(inp.value);
    }, 100);
  }

  /* ---------------- eredmény egy kérdésre ---------------- */
  function reveal(q, text, forced, appeal) {
    screen = "reveal";
    var hit = forced || findAnswer(q, text), tier = hit ? tierOf(hit[1], mode) : null, pts = tier ? tier.pts : 0;
    rounds.push({ q: q, text: text.trim(), hit: hit, tier: tier, pts: pts, appeal: !!appeal });
    var lastQ = round >= order.length - 1, rise = mode === "rise", inner;
    if (hit && tier) {
      inner = '<span class="badge" style="background:' + tier.color + '">' + tier.ico + " " + tier.name + '</span><div class="big">+' + pts + ' pont</div><p>„' + esc(hit[0]) + '”: a játékosok kb. ' + String(hit[1]).replace(".", ",") + "%-a írta ezt. " + (rise ? "Feljebb úsztál " : "Lejjebb süllyedtél ") + pts * 10 + " métert.</p>" + (appeal ? '<p style="margin-top:-8px"><em>Saját felfedezés: ezt nem tudtam ellenőrizni, ezért kisebb pontot kap.</em></p>' : "");
    } else {
      inner = '<span class="badge" style="background:#8aa0b4">🫧 Nem találtam</span><div class="big">+0 pont</div><p>' + (text.trim() ? "A(z) „" + esc(text.trim()) + "” nincs a listámban, vagy nem illik a kérdéshez." : "Nem érkezett válasz.") + (rise ? " A leggyakoribb válasz: " + esc(mostCommon(q)) + "." : " Egy nagyon ritka megoldás lett volna: " + esc(rarest(q)) + ".") + "</p>";
    }
    setHud("reveal", '<div class="col"><div class="bigm" id="bigm"></div><div class="res" id="resbox" style="visibility:hidden">' + inner + '<button class="btn" id="next">' + (lastQ ? "Eredmény" : "Következő") + "</button></div></div>");
    bigEl = $("bigm");
    $("next").onclick = function () { if (lastQ) showEnd(); else { round++; ask(); } };
    anim = {
      from: cur, to: rise ? cur - pts * 10 : cur + pts * 10, t0: performance.now(), dur: pts ? 1100 + pts * 28 : 700,
      done: function () {
        var rb = $("resbox"); if (rb) rb.style.visibility = "visible";
        var nx = $("next"); if (nx) nx.focus();
        if (pts && tier) { world.ring(tier.color); if (pts >= 50) world.spark(tier.color); if (pts >= 75) flash(tier.color); }
      }
    };
  }

  /* ---------------- végeredmény ---------------- */
  function cdf(z) { var t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; }
  function report(total) {
    var mean = 0, vr = 0;
    rounds.forEach(function (r) { var s = 0, s2 = 0, w = 0; r.q.a.forEach(function (x) { var p = tierOf(x[1], mode).pts; s += x[1] * p; s2 += x[1] * p * p; w += x[1]; }); var m = s / w; mean += m; vr += s2 / w - m * m; });
    var sd = Math.sqrt(Math.max(1, vr)), pct = Math.round(cdf((total - mean) / sd) * 100);
    var W = 600, base = 150, top = 16, pl = 14, pr = 14;
    var X = function (v) { return pl + (W - pl - pr) * v / 700; }, Y = function (v) { return base - (base - top) * Math.exp(-0.5 * Math.pow((v - mean) / sd, 2)); };
    var pts = [], v, t;
    for (v = 0; v <= 700; v += 7) pts.push(X(v).toFixed(1) + "," + Y(v).toFixed(1));
    var line = "M" + pts.join(" L"), area = line + " L" + X(700) + "," + base + " L" + X(0) + "," + base + " Z", tv = Math.min(700, Math.max(0, total)), tx = X(tv), ticks = "";
    for (t = 0; t <= 700; t += 100) ticks += '<line x1="' + X(t) + '" x2="' + X(t) + '" y1="' + base + '" y2="' + (base + 5) + '" stroke="#8fb4cc"/><text x="' + X(t) + '" y="' + (base + 18) + '" text-anchor="middle" font-size="11" fill="#8fb4cc">' + t + "</text>";
    var curve = '<svg viewBox="0 0 600 190" width="100%" role="img" aria-label="Pontszámod a többi játékoséhoz képest"><path d="' + area + '" fill="#35c4ff33"/><path d="' + line + '" fill="none" stroke="#35c4ff" stroke-width="2.5"/><line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + base + '" y2="' + base + '" stroke="#8fb4cc"/>' + ticks + '<line x1="' + tx + '" x2="' + tx + '" y1="' + Y(tv) + '" y2="' + base + '" stroke="#ff5fa2" stroke-width="2.5"/><circle cx="' + tx + '" cy="' + Y(tv) + '" r="6" fill="#ff5fa2"/><text x="' + tx + '" y="' + (base + 36) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#ff5fa2">TE · ' + total + "</text></svg>";
    var n = rounds.length, LW = 600, LH = 280, ltop = 36, lbot = 236, LY = function (m) { return ltop + (lbot - ltop) * m / 1000; }, lx = function (i) { return 76 + i * (LW - 106) / Math.max(1, n - 1); };
    var lg = '<rect x="0" y="' + ltop + '" width="' + LW + '" height="' + (LH - ltop) + '" fill="#02101f99" rx="10"/>';
    [0, 250, 500, 750, 1000].forEach(function (m) { lg += '<line x1="46" x2="' + LW + '" y1="' + LY(m) + '" y2="' + LY(m) + '" stroke="#ffffff22" stroke-dasharray="4 5"/><text x="40" y="' + (LY(m) + 4) + '" text-anchor="end" font-size="10" fill="#8fb4cc">' + m + " m</text>"; });
    rounds.forEach(function (r, i) { var y = LY(r.pts * 10), c = r.tier ? r.tier.color : "#5d7388"; lg += '<line x1="' + lx(i) + '" x2="' + lx(i) + '" y1="' + ltop + '" y2="' + y + '" stroke="' + c + '" stroke-width="2" opacity=".8"/><text x="' + lx(i) + '" y="' + (y + 8) + '" text-anchor="middle" font-size="22">' + (r.tier ? r.tier.ico : "🫧") + '</text><text x="' + lx(i) + '" y="' + (LH - 12) + '" text-anchor="middle" font-size="13" fill="#cfe6f5">' + (i + 1) + "</text>"; });
    return '<div class="perf"><h3>Hol állsz a többiekhez képest?</h3><p><b>Jobb vagy, mint a mai játékosok kb. ' + pct + '%-a.</b></p>' + curve + '<div class="hint">A görbe a játék becsült gyakorisági adataiból számolt várható pontszám-eloszlás, nem valódi játékosoké.</div></div><div class="perf"><h3>' + (mode === "rise" ? "Emelkedési napló" : "Merülési napló") + '</h3><div class="hint">' + (mode === "rise" ? "Minél mélyebb, annál ritkább volt a válaszod." : "Minél mélyebb, annál ritkább volt a válaszod.") + '</div><svg viewBox="0 0 ' + LW + " " + LH + '" width="100%" role="img" aria-label="Napló kérdésenként">' + lg + "</svg></div>";
  }
  function showEnd() {
    screen = "end"; clearInterval(tm);
    var total = rounds.reduce(function (s, r) { return s + r.pts; }, 0), dive = mode === "dive", meters = dive ? Math.round(cur) : Math.round(MAXD - cur);
    var emoji = rounds.map(function (r) { return r.tier ? r.tier.ico : "🫧"; }).join("");
    if (dive && !practice && saveIt && curDay) putSaved(curDay, { depth: meters, emoji: emoji });
    bestStreak();
    var canShare = dive && !practice && curDay === todayKey() && !lsGet("melyviz:lbdone:" + curDay);
    var verdict = meters >= 5000 ? "Mélytengeri legenda! 🐙" : meters >= 3000 ? "Remek teljesítmény, a sötétségig jutottál. 🔦" : meters >= 1500 ? "Szép munka, a kék zónát elérted. 🐠" : "Még a felszín közelében jársz, próbálkozz újra! 🌊";
    var rows = rounds.map(function (r) { return "<tr><td>" + (r.tier ? r.tier.ico : "🫧") + "</td><td>" + (r.hit ? esc(r.hit[0]) + (r.appeal ? " (saját)" : "") : r.text ? "—" : "kihagyva") + "</td><td>" + (r.tier ? r.tier.name : "") + "</td><td>" + r.pts + "</td><td>" + esc(mode === "rise" ? mostCommon(r.q) : rarest(r.q)) + "</td></tr>"; }).join("");
    var share = "Rákillió 🌊 " + (practice ? (dive ? "gyakorlás" : "felszállás") : curDay) + " · " + fmt(meters) + " m\n" + emoji;
    setHud("end", '<div class="sheet"><div class="in center"><div class="hint">' + modeName() + (practice ? " · gyakorlás" : " · " + dayLabel(curDay) + (saveIt ? "" : " · újrajátszás")) + ' · vége</div><div class="score">' + total + '</div><div class="pts">PONT · ' + fmt(meters) + (dive ? " m mélység" : " m emelkedés") + '</div><p class="lead">' + verdict + '</p><div style="text-align:left">' + report(total) + '<table><tr><th></th><th>Válaszod</th><th>Szint</th><th>Pont</th><th>' + (mode === "rise" ? "Leggyakoribb" : "Ritka példa") + '</th></tr>' + rows + '</table></div>' + (canShare ? lbShareHtml() : "") + '<div class="btns" style="justify-content:center"><button class="btn" id="menu">Vissza a menübe</button><button class="btn ghost" id="share">Eredmény másolása</button></div><div class="hint" id="msg"></div></div></div>');
    $("menu").onclick = showMenu;
    if (canShare) wireShare(curDay, { s: total, m: meters, e: emoji });
    $("share").onclick = function () {
      var msg = $("msg");
      try { navigator.clipboard.writeText(share).then(function () { msg.textContent = "Kimásolva!"; }, function () { msg.textContent = share; }); } catch (e) { msg.textContent = share; }
    };
  }

  $("back").onclick = function () { showMenu(); };
  showMenu();
  raf = requestAnimationFrame(loop);
  return function destroy() {
    alive = false; cancelAnimationFrame(raf); clearInterval(tm);
    cleanups.forEach(function (fn) { fn(); }); root.innerHTML = "";
  };
}