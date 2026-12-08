const ALL_CARDS = [

{
    id:"gandalf",
    name:"Gandalf",
    tags:["protiskretum", "lumos"],
    image:"gandalf.png",
    attack:40,
    defense:60,
    mana:6,
    rarity:"vzacna",
    abilityText:`
Náš oblíbený čaroděj. Mega OP. Expert na magii ohně. Nikdy nechodí pozdě.

Vyber jeden z následujících:

Meč Glamdring - modře světélkuje, jsou-li nablízku skřeti. Je-li protivníkem skřet, obdrží Gandalf +3 k útoku.

Gandalf Bílý - pokud je při souboji poražen, hráč nezahazuje kartu do odkládacího balíčku, ale vyloží ji na stůl. V dalších kolech ji může opět použít.

`
},

{
    id:"thorin_paveza",
    name:"Thorin Pavéza",
    tags:["trpaslik", "protiskretum"],
    image:"thorin.png",
    attack:44,
    defense:52,
    mana:5,
    rarity:"vzacna",
    abilityText:`
Syn Thráina, syna Throrova. Král pod horou. Ekšually nejvíc cool trpaslík, kterého kdy potkáš.

Meč Orkrist elfské výroby modře světélkuje, pokud jsou nablízku skřeti. Je-li protivníkem skřet, obdrží Thorin +3 k útoku.

Ať už brnění z mithrilu nebo dubová větev jako štít, tady přestává sranda kámo.
`
},

{
    id:"bilbo_pytlik",
    name:"Bilbo Pytlík",
    tags:["protiskretum"],
    image:"bilbo.png",
    attack:6,
    defense:14,
    mana:1,
    rarity:"bezna",
    abilityText:`
Vážený hobit ze Dna Pytle. Obzvláště vyniká v házení kaštanů.

Elfský mečík Žihadlo. Modře světélkuje, jsou-li nablízku skřeti. Je-li protivníkem skřet, obdrží Bilbo +3 k útoku.

Prsten - pokud je rozdíl mezi protivníkovým útokem a Bilbovou obranou vyšší než 20, navlékne si Bilbo prsten a zmizí. Boj tak končí remízou.
`
},

{
    id:"ron_weasley",
    name:"Ron Weasley",
    tags:["nebelvir", "fenix", "lumos"],
    image:"ron.png",
    attack:21,
    defense:16,
    mana:2,
    rarity:"bezna",
    abilityText:`
Věrný přítel, odvážný nebelvír a nekorunovaný šachový velmistr. Na obrázku vypadá trochu lame, protože ho hraje Kuba.

Zlomená hůlka - Při útoku si hráč hodí mincí. Pokud padne panna, kouzlo se odrazí zpět a Ron si odečte -5 z útoku. Pokud padne orel, dojde k nekontrolovanému výbuchu, který přidá k útoku +8.

Protego - snižuje útok protivníka na polovinu.
`
},

{
    id:"harry_potter",
    name:"Harry Potter",
    tags:["nebelvir", "fenix", "lumos"],
    image:"harrypotter.png",
    attack:35,
    defense:30,
    mana:4,
    rarity:"vzacna",
    abilityText:`
Chlapec, který zůstal naživu. Sedm let ve škole a nesčetné souboje s nejobávanějšími černokněžníky kouzelnického světa jej naučily používat celkem přesně jedno zaklínadlo.

Expeliarmus! Harryho univerzální nástroj při útoku. Odzbrojí protivníka bez ohledu na to, zda drží hůlku, meč, kyj nebo svačinu. Kouzlo zruší veškeré protivníkovy bonusy, dále se počítá pouze základní útočné a obranné číslo.

Neviditelný plášť. Harryho karta se otočí a zamíchá se dvěmi dalšími kartami. Soupeř má jeden pokus hádat, kde Harry je. Pokud uhádne, útok proběhne normálně. Pokud neuhádne, útok zcela mine.
`
},


{
    id:"jachym_a_breta",
    name:"Jáchym a Břéťa",
    image:"jachymabreta.png",
    attack:6,
    defense:11,
    mana:1,
    rarity:"bezna",
    abilityText:`
Pat a Mat Středozemě. Levá a levá ruka Starosty jezerního města a jeho nejoddanější pomocníci. Když dají hlavy dohromady, skoro z toho vznikne myšlenka. Skoro.

ÚTOK A OBRANA

Karta v útoku musí být zahrána společně s kartou starosty Jezerního města, protože sami od sebe by tito dva šéfové maximálně zakopli o vlastní nohy. Hodnoty se spolu s kartou starosty Jezerního města násobí.
`
},


{
    id:"student_bradavic",
    name:"Student Bradavic",
    tags:["lumos"],
    image:"student bradavic.png",
    attack:5,
    defense:4,
    mana:1,
    rarity:"bezna",
},

{
    id:"lesni_elf",
    name:"Paní Bc. Lesní elf",
    tags:["elf"],
    image:"bclesnielf.png",
    attack:19,
    defense:13,
    mana:2,
    rarity:"bezna",
    abilityText:`
Elfí bojovník z Lesní říše krále Thranduila. Jako každý lesní elf nemá v lásce trpaslíky, má ale velmi rád víno a slavnosti na lesních mýtinách.

Používá dlouhý luk a v případě nutnosti meč.

Při zahrání této karty musíš protihráče oslovit „fufínku“ nebo „koťátko“.
`
},

{
    id:"potulny_rytir",
    name:"Potulný rytíř",
    image:"potulnyrytir.png",
    attack:15,
    defense:20,
    mana:2,
    rarity:"bezna",
    abilityText:`
Podle erbu na štítě můžeme pouze hádat, zda tento záhadný bojovník do Středozemě zabloudil z Letovic, od Pánů z Lipé, anebo z Raiffeisenbank.

ÚTOK A OBRANA

Víme, že základní pravidlo přírody zní: nezahrávej si s ničím, co má na sobě křiklavé oranžové a žluté barvy. Je vhodné ale doplnit ještě jedno další: nikdy nepodceňuj nikoho, kdo má uvázaný šátek kolem hlavy, obzvlášť je-li vínový.
`
},

{
    id:"skreti_gringott",
    name:"Skřeti z Gringottovy banky",
    tags:["skret"],
    image:"gringottovi.png",
    attack:21,
    defense:16,
    mana:2,
    rarity:"bezna",
    abilityText:`
Místo seker a mečů bojují účetními knihami, úrokovými sazbami a neúprosnou byrokracií. Hlídají nejhlubší trezory v Londýně. Ty si hlídej, co podepisuješ.

Velmi rychle poznají, že se je protivník snaží ošidit, a prohlédnou každý jeho manévr.

Protivníkovy speciální schopnosti tudíž nefungují - počítá se pouze základní útočné a obranné číslo.
`
},

{
    id:"voldemort",
    name:"Voldemort",
    tags:["smrtijed"],
    image:"voldemort.png",
    attack:82,
    defense:50,
    mana:8,
    rarity:"legendarni",
    abilityText:`
Obávaný černokněžník posedlý mocí a nesmrtelností. Ovládá zakázaná kouzla, využívá strach svých nepřátel a nezná slitování.

PS: Nemá u sebe karamelku.

Nikdy se nebál použít ty nejhorší prokleté papkoule a zakázané kletby, proti nimž neexistuje efektivní obrana.

Viteály - pokud máš na ruce kartu s jedním z viteálů, je jeho obranné číslo 100.
`
},

{
    id:"sir_tadeus",
    name:"Sir Tadeus z Brodku a jeho věrný oř",
    image:"sirtadeus.png",
    attack:15,
    defense:10,
    mana:1,
    rarity:"bezna",
    abilityText:`
Jejich síla je nezměrná, jejich tempo je vražedné. Jedou k nehybnoucí slávě a jejich jména jednou budou zapsána v každé kronice od Chornice až po Ptení! Vpřed, zběsilí jezdci!

ÚTOK A OBRANA

Každý protivník zásadně dostane do nosu berlí.

Síla spočívá ve spojenectví. Tato karta může být zahrána společně s kartou Louise von Konitz. Hodnoty karet se sčítají.
`
},

{
    id:"starosta_jezerniho_mesta",
    name:"Starosta Jezerního města",
    image:"starosta.png",
    attack:8,
    defense:5,
    mana:1,
    rarity:"bezna",
    abilityText:`
Nedisponuje odvahou ani autoritou bojovníka, ale jeho zbraní je slovo a úplatky. Při prvním náznaku skutečného nebezpečí utíká a nezapomene s sebou vzít cokoli, co má nějakou cenu.

ÚTOK A OBRANA

Karta v útoku musí být zahrána společně s kartou Jáchyma a Břéti, protože sám by ani nehnul prsten. Hodnoty se spolu s kartou Jáchyma a Břéti násobí. Při vyhraném útoku je poražený soupeř povinen vychválit starostovu sílu.
`
},

{
    id:"zlobr_berta",
    name:"Zlobr Berta",
    tags:["nocni"],
    image:"zlobrberta.png",
    attack:50,
    defense:45,
    mana:3,
    rarity:"bezna",
    abilityText:`
ZLOBR VELKÝ. ZLOBR MÍT KYJ. ZLOBR VAŘIT DOBRÝ (?) GULÁŠ Z TRPASLÍKŮ.

ÚTOK

Zlobr mít kyj. Zlobr kyjem bít nepřátele.

OBRANA

Zlobr mít kyj. Zlobr kyjem bít nepřátele.

Zlobr nesnášet světlo. Pokud je proti němu veden útok pomocí světla, zlobr automaticky prohrává.
`
},

{
    id:"sir_louis",
    name:"Sir Louis von Konitz a jeho věrný oř",
    image:"sirlouis.png",
    attack:15,
    defense:10,
    mana:1,
    rarity:"bezna",
    abilityText:`
Jejich síla je nezměrná, jejich tempo je vražedné. Jedou k nehybnoucí slávě a jejich jména jednou budou zapsána v každé kronice od Chornice až po Ptení! Vpřed, zběsilí jezdci!

ÚTOK A OBRANA

Každý protivník zásadně dostane do nosu berlí.

Síla spočívá ve spojenectví. Tato karta může být zahrána společně s kartou Tadeuše z Brodku. Hodnoty karet se sčítají.
`
},

{
    id:"pomona_prytova",
    name:"Pomona Prýtová",
    image:"pomona.png",
    attack:23,
    defense:26,
    mana:2,
    rarity:"bezna",
    abilityText:`
Profesorka bylinkářství v Bradavicích a kolejní ředitelka Mrzimoru. Její skleníky ukrývají ty nejnebezpečnější i nejléčivější magické rostliny.

Ďáblovo osidlo - šlahouny osidla začnou protivníka škrtit. Čím více se protivník brání, tím silnější osidlo je. Má tedy vždy sílu protivníkova obranného čísla (bez speciálních schopností).

Neplatí na postavy, ovládající světelný či ohnivý útok.
`
},

{
    id:"skret1",
    name:"Skřet",
    tags:["skret", "nocni"],
    image:"skret1.png",
    attack:4,
    defense:3,
    mana:1,
    rarity:"bezna",
    abilityText:` 
GRRRR! VRRR! Má rezavý meč a ostré zuby.

ÚTOK:
Ukousne ti nohu.

Při útoku lze zahrát všechny tvé skřetí postavy najednou.
Útočná čísla se sčítají.

OBRANA:
Ukousne ti ruku.

Je noční tvor.
Světelný útok snižuje obranu Skřeta o -4.
`
},

{
    id:"skret2",
    name:"Skřet",
    tags:["skret", "nocni"],
    image:"skret2.png",
    attack:14,
    defense:11,
    mana:2,
    rarity:"bezna",
    abilityText:` 
GRRRR! VRRR! Má rezavý meč a ostré zuby.

ÚTOK:
Ukousne ti nohu.

Při útoku lze zahrát všechny tvé skřetí postavy najednou.
Útočná čísla se sčítají.

OBRANA:
Ukousne ti ruku.

Je noční tvor.
Světelný útok snižuje obranu Skřeta o -4.
`

},

{
    id:"skret3",
    name:"Skřet",
    tags:["skret", "nocni"],
    image:"skret3.png",
    attack:8,
    defense:10,
    mana:1,
    rarity:"bezna",
    abilityText:` 
GRRRR! VRRR! Má rezavý meč a ostré zuby.

ÚTOK:
Ukousne ti nohu.

Při útoku lze zahrát všechny tvé skřetí postavy najednou.
Útočná čísla se sčítají.

OBRANA:
Ukousne ti ruku.

Je noční tvor.
Světelný útok snižuje obranu Skřeta o -4.
`

},

{
    id:"skret4",
    name:"Skřet",
    tags:["skret", "nocni"],
    image:"skret4.png",
    attack:9,
    defense:12,
    mana:2,
    rarity:"bezna",
    abilityText:` 
GRRRR! VRRR! Má rezavý meč a ostré zuby.

ÚTOK:
Ukousne ti nohu.

Při útoku lze zahrát všechny tvé skřetí postavy najednou.
Útočná čísla se sčítají.

OBRANA:
Ukousne ti ruku.

Je noční tvor.
Světelný útok snižuje obranu Skřeta o -4.
`

},

{
    id:"skret5",
    name:"Skřet",
    tags:["skret", "nocni"],
    
    image:"skret5.png",
    attack:13,
    defense:8,
    mana:2,
    rarity:"bezna",
    abilityText:` 
GRRRR! VRRR! Má rezavý meč a ostré zuby.

ÚTOK:
Ukousne ti nohu.

Při útoku lze zahrát všechny tvé skřetí postavy najednou.
Útočná čísla se sčítají.

OBRANA:
Ukousne ti ruku.

Je noční tvor.
Světelný útok snižuje obranu Skřeta o -4.
`

},

{
    id:"thranduil",
    name:"Thranduil",
    tags:["elf"],
    image:"thranduil.png",
    attack:52,
    defense:42,
    mana:6,
    rarity:"vzacna",
    abilityText:`
Král lesních elfů v Temném hvozdu. Jeho nelibost vůči trpaslíkům předčí snad jen jeho vlastní mínění o sobě samém.

Pokud vlastníš kartu dalšího elfa, smí ji přivolat na pomoc. Hodnoty těchto karet se sčítají.

Pokud je tvým protivníkem trpaslík, tvá obrana se zvyšuje o +5.
`
},

{
    id:"albus_brumbral",
    name:"Albus Brumbál",
    tags:["fenix","lumos"],
    image:"brumbal.png",
    attack:67,
    defense:62,
    mana:8,
    rarity:"legendarni",
    abilityText:`
Ředitel školy čar a kouzel v Bradavicích. Proslul svým vítězstvím nad Grindelwaldem, objevem dvanácti způsobů využití dračí krve a svými pracemi o alchymii.

Důmyslná prozíravost - při svém tahu se smíš podívat na dvě karty v ruce protihráče.

500 bodů pro Nebelvír - pokud máš Brumbála na ruce, každá tvá postava z Nebelvíru získává +3 k útoku i obraně.

Lumos Maxima - působí na protivníky citlivé na světlo.
`
},

{
    id:"drak_smak",
    name:"Drak Šmak",
    image:"draksmak.png",
    attack:85,
    defense:75,
    mana:10,
    rarity:"legendarni",
    abilityText:`
„Můj pancíř je jako deset štítů na sobě, moje zuby jsou meče, moje drápy oštěpy, úder mého ocasu hrom, moje křídla uragány a můj dech smrt!“

Libovolný způsob dle výčtu výše. I mean... chrlí oheň, co víc dodat.

Šupiny jako pancíř. Až na jedno malé lysé místečko na hrudi. Pokud ovšem protivník tvé postavě velkolepě a hlasitě zalichotí, obrana se snižuje o -10.
`
},

{
    id:"azog",
    name:"Azog",
    tags:["skret", "nocni"],
    
    image:"azog.png",
    attack:45,
    defense:46,
    mana:5,
    rarity:"vzacna",
    abilityText:`
Přezdívaný také Bílý skřet. V originální knížce neexistuje, ale teď se řítí na tebe a je velmi, velmi reálný.

Pyšní se velkým palcátem a ještě větší nenávistí k trpaslíkům.

Při útoku lze zahrát všechny tvé skřetí postavy najednou. Útočná čísla se sčítají.

Je noční tvor. Jakýkoliv světelný útok snižuje jeho obranu o -4.
`
},

{
    id:"dolores_umbridgeova",
    name:"Dolores Umbridgeová",
    image:"umbridgeova.png",
    attack:30,
    defense:15,
    mana:3,
    rarity:"vzacna",
    abilityText:`
Má ráda koťátka, růžové svetříky a zdobený porcelán. A taky je to ta nejkrutější bestie, kterou ve světové literatuře a kinematografii potkáte.

Zákaz shromažďování (Vzdělávací výnos č. 134) - v souboji s ní nelze použít žádná týmová spojenectví (např. skřeti či smrtijedi).

Fobie nadpřirozených tvorů - pokud na tuto postavu útočí jakákoliv postava, která není člověk, její obrana klesá o -5.
`
},

{
    id:"severus_snape",
    name:"Severus Snape",
    image:"snape.png",
    attack:32,
    defense:48,
    mana:4,

    rarity:"bezna",

    tags:[
        "clovek",
        "carodej",
        "smrtijed",
        "lumos"
    ],

    abilityText:`
Učitel lektvarů a ředitel zmijozelské koleje v Bradavicích.

Fénixův řád - je-li protivníkem smrtijed, smí si přivolat na pomoc jednoho dalšího člena Fénixova řádu. Hodnoty se sčítají.

Znamení zla - je-li protivníkem člen Fénixova řádu, smí si přivolat na pomoc jednoho dalšího smrtijeda.

Lumos! Světelný útok proti protivníkům citlivým na světlo.
`
},

{
    id:"mana_bomba",
    name:"Mana bomba",
    image:"manabomba.png",
    mana:0,
    attack:0,
    defense:0,
    rarity:"bezna",
    tags:["udalost","mana3"],

    abilityText:`
    Místo souboje ukonči svůj tah.
    Získej +3 many navíc.
    `
},

{
    id:"life_saver",
    name:"Lifesaver",
    image:"lifesaver.png",
    mana:0,
    attack:0,
    defense:0,
    rarity:"bezna",
    tags:["udalost","life2"],

    abilityText:`
Místo souboje ukonči svůj tah.
Získej +2 životy navíc.
`
}

];