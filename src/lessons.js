import { Mail, KeyRound, MapPin, ExternalLink, MessageSquare } from 'lucide-react'

// U každého řádku je vedle názvu správný index a vysvětlení všech tří možností.
export const lessons = [
  {
    title: 'Ředitel tu zprávu neposlal', icon: Mail, file: 'send.js',
    story: '„Ve školní poště vidím zprávu od ředitele. Chce po nás nové přihlášení kvůli rozvrhu. Ředitel ale říká, že nic neposlal.“ - Klára, 8. B',
    problem: 'Student může odeslat zprávu jménem ředitele. Portál totiž z formuláře přečte nejen text a příjemce, ale i jméno autora. Údajům z prohlížeče přitom nemůže bez ověření věřit.',
    impact: 'Spolužáci vidí jako odesílatele ředitele, takže podezřelému odkazu spíš uvěří. Ředitel přitom o zprávě vůbec neví.',
    steps: [
      'Nejdřív na serveru ověř, že je uživatel přihlášený. Pokud není, zprávu neukládej.',
      'Zjisti číslo jeho účtu z relace. To je záznam, podle kterého server po přihlášení pozná uživatele.',
      'Při ukládání použij jako autora právě tento účet. Z formuláře převezmi jen příjemce a text zprávy.',
    ],
    task: 'Oprav odesílání zpráv. Bez platného přihlášení se nesmí nic uložit. Autorem musí být přihlášený uživatel a příjemcem adresát z formuláře. Funkce save očekává autora, příjemce a text v tomto pořadí.',
    check: 'Přihlášený žák 42 píše spolužákovi 18. I kdyby formulář uváděl autora 7, spolužák musí vidět odesílatele 42.',
    hint: 'Který údaj si pamatuje server a který mu právě poslal prohlížeč?',
    signature: 'sendMessage(session, form)',
    lines: [
      ['Kontrola přihlášení', 1, {
        'if (!form.text) return': 'Zastaví jen prázdný text. Neověří, zda má pisatel platné přihlášení.',
        'if (!isSignedIn(session)) return': 'Ukončí funkci před uložením, pokud server nepotvrdí platnou relaci.',
        'if (isSignedIn(session)) return': 'Odmítne právě přihlášené uživatele. Podmínka je obráceně.',
      }],
      ['Totožnost autora', 2, {
        'const sender = form.authorId': 'Autor se stále přebírá z formuláře. Zpráva může znovu vypadat jako ředitelova.',
        'const sender = form.recipientId': 'Příjemce uvidí jako autora sám sebe.',
        'const sender = session.userId': 'Přečte ID autora z ověřené relace. Číslo autora ve formuláři nemá vliv.',
      }],
      ['Uložení zprávy', 0, {
        'save(sender, form.recipientId, form.text)': 'Uloží ověřeného autora, vybraného příjemce a původní text do správných polí.',
        'save(form.authorId, form.recipientId, form.text)': 'Zahodí ověřenou hodnotu sender a vrátí do zprávy neověřeného autora.',
        'save(form.recipientId, sender, form.text)': 'Prohodí autora s příjemcem. Zpráva se vrátí pisateli.',
      }],
    ],
    recap: 'Student teď může psát pouze pod vlastním účtem. Podvržené číslo odesílatele server ignoruje.',
  },
  {
    title: 'Odkaz na obnovu hesla pořád funguje', icon: KeyRound, file: 'reset.js',
    story: '„Heslo jsem si změnila v 8:02. V 8:05 jsem omylem otevřela stejný odkaz a mohla ho změnit podruhé.“ - Klára',
    problem: 'Když Klára zapomene heslo, škola jí pošle odkaz s jedinečným tajným kódem. Říká se mu token. Server kontroluje, zda token existuje, ale po změně hesla ho nechává platný.',
    impact: 'Kdo později získá kopii e-mailu, může Kláře heslo znovu změnit. Samotné časové omezení nestačí. Oba pokusy se mohou vejít do stejné minuty.',
    steps: [
      'Při vydání odkazu zaznamenej, kdy vyprší. Škola povoluje 15 minut od vydání.',
      'Při ukládání nového hesla odmítni chybějící, prošlý nebo už použitý token. Pouhé otevření formuláře ještě token nespotřebuje.',
      'Poslední kontrolu, změnu hesla a zneplatnění tokenu proveď v jedné databázové operaci. I při dvou žádostech ve stejný okamžik tak uspěje jen jedna.',
    ],
    task: 'Doplň dokončení obnovy hesla. Časy jsou v milisekundách. Školní funkce resetOnce znovu ověří token, uloží nové heslo a označí token jako použitý v jednom kroku.',
    check: 'Odkaz vydaný v 8:00 smí uspět jen jednou. Od 8:15 už nesmí fungovat ani nepoužitý odkaz.',
    hint: 'Rozliš čas vydání a čas použití. Minuta má 60 sekund a sekunda 1 000 milisekund.',
    signature: 'finishReset(token, newPassword)',
    lines: [
      ['Dostupnost tokenu', 2, {
        'if (!token) return reject()': 'Chybějící token zastavíš, ale použitý necháš projít až k další kontrole.',
        'if (token && token.used) return reject()': 'Už použitý token odmítneš, ale při chybějícím tokenu by další řádek četl čas z neexistujícího záznamu.',
        'if (!token || token.used) return reject()': 'Zastaví pokus, pokud token neexistuje nebo už byl použitý.',
      }],
      ['Konec platnosti', 0, {
        'const end = token.createdAt + 15 * 60 * 1000': 'Přičte k času vydání 900 000 milisekund, tedy 15 minut.',
        'const end = Date.now() + 15 * 60 * 1000': 'Při každém pokusu posune konec o dalších 15 minut od současnosti.',
        'const end = token.createdAt + 15 * 1000': 'Odkaz by vypršel po 15 sekundách místo 15 minut.',
      }],
      ['Kontrola času', 1, {
        'if (Date.now() < end) return reject()': 'Odmítneš odkaz v době, kdy ještě má platit.',
        'if (Date.now() >= end) return reject()': 'Odmítne odkaz přesně v okamžiku vypršení i kdykoli později.',
        'if (Date.now() === end) return reject()': 'Kontrola zachytí jen jedinou milisekundu. Pozdější pokus jí projde.',
      }],
      ['Uložení hesla', 2, {
        'return savePassword(token.userId, newPassword)': 'Heslo se uloží, ale token zůstane použitelný.',
        'return markUsed(token)': 'Odkaz spotřebuješ, ale Kláře zůstane staré heslo.',
        'return resetOnce(token, newPassword, end)': 'Server v jedné operaci ověří platnost, změní heslo a spotřebuje token. Druhá žádost neuspěje.',
      }],
    ],
    recap: 'Po první úspěšné změně hesla už kopie stejného odkazu nefunguje.',
  },
  {
    title: 'Z Česka do USA za pět minut', icon: MapPin, file: 'location.js',
    story: '„V 9:00 jsem se přihlásil ve škole v Brně. V 9:05 portál zaznamenal další přihlášení z New Yorku. Já jsem pořád ve třídě.“ - David',
    problem: 'Server ověří heslo a hned otevře účet. Přitom už má čas a přibližnou polohu posledního ověřeného přihlášení. S novým pokusem je ale neporovnává.',
    impact: 'Pokud někdo získal Davidovo heslo, portál ho může pustit dovnitř. Poloha podle sítě ale může být nepřesná třeba kvůli VPN. Neobvyklý přesun je důvod k dalšímu ověření, sám o sobě krádež účtu nedokazuje.',
    steps: [
      'Porovnej nový pokus s posledním úspěšně ověřeným přihlášením stejného účtu. Z rozdílu časů zjisti, kolik minut uplynulo.',
      'Spočítej vzdálenost mezi oběma místy. Pro tuto školní simulaci považuj za podezřelý přesun přes 1 000 km za nejvýše 5 minut.',
      'Když platí obě podmínky, zastav běžné přihlášení a vyžádej další ověření. Dokud neuspěje, účet neotevři.',
    ],
    task: 'Doplň kontrolu po ověření hesla. Obě polohy i předchozí přihlášení jsou dostupné. Časy jsou v milisekundách. Více než 1 000 km za 5 minut nebo méně vyžaduje další ověření.',
    check: 'Brno a New York s odstupem přesně pěti minut vyvolají ověření. Dvě přihlášení ve stejné škole během pěti minut projdou.',
    hint: 'Časté přihlášení v jedné učebně je běžné. Které dvě okolnosti jsou podezřelé až společně?',
    signature: 'checkLogin(previous, current)',
    lines: [
      ['Uplynulé minuty', 1, {
        'const minutes = current.time - previous.time': 'Rozdíl je stále v milisekundách. Pět minut by se porovnávalo jako 300 000.',
        'const minutes = (current.time - previous.time) / 60000': 'Převede rozdíl časů na minuty. Z 300 000 milisekund dostaneš 5.',
        'const minutes = (previous.time - current.time) / 60000': 'Pořadí je obrácené. I cesta trvající několik dní vyjde jako záporný počet minut.',
      }],
      ['Vzdálenost míst', 2, {
        'const km = distanceKm(current.city, current.city)': 'Měříš vzdálenost současného místa od sebe samého. Výsledek je vždy nula.',
        'const km = distanceKm(school.city, current.city)': 'Měříš vzdálenost od školy. Žák přihlášený dvakrát ze stejného místa v zahraničí by vyvolal poplach.',
        'const km = distanceKm(previous.city, current.city)': 'Spočítá vzdálenost v kilometrech mezi minulým a současným přihlášením žáka.',
      }],
      ['Podezřelý přesun', 0, {
        'const risk = km > 1000 && minutes <= 5': 'Vyžaduje velkou vzdálenost i krátký čas zároveň. Zahrnuje přesně pět minut.',
        'const risk = km > 1000 || minutes <= 5': 'Stačí jediná podmínka. Poplach by vyvolalo i druhé přihlášení ve stejné třídě.',
        'const risk = km > 1000 && minutes < 5': 'Při přesně pěti minutách by případ Brno-New York kontrolou prošel.',
      }],
      ['Reakce na riziko', 1, {
        'if (risk) logEvent(current)': 'Událost pouze zaznamenáš a další řádek účet otevře.',
        'if (risk) return requireSecondFactor()': 'Přeruší běžné přihlášení. Před otevřením účtu musí žák potvrdit svou totožnost dalším způsobem.',
        'if (!risk) return requireSecondFactor()': 'Další ověření vyžádáš jen u běžných přihlášení. Podezřelá projdou.',
      }],
      'return openSession()',
    ],
    recap: 'Přihlášení z New Yorku čeká na ověření. Davidův účet se automaticky nezamkl.',
  },
  {
    title: 'Nebezpečné přesměrování', icon: ExternalLink, file: 'redirect.js',
    story: '„Odkaz začínal adresou školy. Po přihlášení mě ale portál poslal na úplně jiný web.“ - Eliška',
    problem: 'Když žák otevře rozvrh bez přihlášení, portál si zapamatuje cílovou adresu. Po přihlášení ho tam automaticky vrátí. Chyba je v tom, že server přijímá i cíle mimo školní portál.',
    impact: 'Žák důvěřuje první adrese. Pokud ho školní server automaticky pošle na cizí stránku, může si myslet, že je pořád ve školním systému. Této chybě se říká otevřené přesměrování.',
    steps: [
      'Nech adresu rozebrat knihovnou pro práci s webovými adresami. Pokud ji nelze přečíst, vrať žáka na školní domovskou stránku.',
      'Porovnej přesný původ cíle s adresou školy. Původ zahrnuje protokol, doménu a případný nestandardní port. Cesta k rozvrhu se může lišit.',
      'Automaticky přesměruj jen na schválenou adresu, kterou jsi právě zkontroloval. Při neshodě použij bezpečnou domovskou stránku.',
    ],
    task: 'Po přihlášení povol automatický návrat jen na https://school.test. Funkce parseUrl vrátí objekt adresy nebo null. Funkce home otevře školní úvodní stránku.',
    check: 'Školní rozvrh se otevře. Cizí web, nezabezpečené HTTP i nečitelná adresa skončí na domovské stránce školy.',
    hint: 'Doména sama nezahrnuje protokol. Celá adresa zase obsahuje i cestu ke konkrétní stránce.',
    signature: 'afterLogin(target)',
    lines: [
      'const url = parseUrl(target)',
      ['Neplatná adresa', 2, {
        'if (url) return home()': 'Platné odkazy pošleš domů a neplatnou adresu necháš projít k další kontrole.',
        'if (!url) logError()': 'Chybu zaznamenáš, ale další řádek bude číst vlastnost neexistující adresy.',
        'if (!url) return home()': 'Ukončí zpracování nečitelné adresy bezpečným návratem na úvodní stránku.',
      }],
      ['Porovnávaná část adresy', 0, {
        'const source = url.origin': 'Získá protokol, doménu a případný nestandardní port bez cesty ke stránce.',
        'const source = url.hostname': 'Získáš jen doménu. Při porovnání s adresou včetně HTTPS neprojde ani školní rozvrh.',
        'const source = url.pathname': 'Získáš pouze cestu ke stránce. Ta neříká, na kterém webu se stránka nachází.',
      }],
      ['Povolený cíl', 1, {
        'if (source.includes("school")) return redirect(url)': 'Slovo school se může objevit také v názvu cizího webu.',
        'if (source === "https://school.test") return redirect(url)': 'Otevře zkontrolovaný cíl pouze při přesné shodě se školním webem.',
        'if (source.startsWith("https:")) return redirect(url)': 'HTTPS nabízí i cizí weby. Samotné šifrování spojení nepotvrzuje příslušnost ke škole.',
      }],
      'return home()',
    ],
    recap: 'Automatický návrat po přihlášení zůstane na školním webu. Co ale s odkazy, které si žáci posílají dobrovolně?',
  },
  {
    title: 'Nebezpečné odkazy v chatu', icon: MessageSquare, file: 'chat.js',
    story: '„Spolužák poslal do chatu odkaz s názvem Domácí úkol. Až po kliknutí jsem zjistil, že mě vede mimo školu.“ - Adam',
    problem: 'V chatu může autor pojmenovat odkaz podle sebe. Popisek může znít důvěryhodně, i když cíl patří úplně jinému webu. Portál teď otevírá všechny odkazy bez upozornění.',
    impact: 'Úplný zákaz cizích stránek by znemožnil sdílet třeba materiály z knihovny. Žáci ale potřebují před odchodem ze školy vidět skutečný cíl a mít možnost zůstat v chatu.',
    steps: [
      'Zjisti skutečnou adresu odkazu. Popisek zprávy při rozhodování ignoruj. Nečitelnou adresu nebo odkaz bez HTTPS zablokuj.',
      'Pokud odkaz vede přesně na školní web, otevři ho rovnou. U ostatních webů ukaž skutečný původ adresy v upozornění.',
      'Počkej na rozhodnutí žáka. Když odchod odmítne, zůstane v chatu. Po souhlasu otevři stejnou adresu, kterou jsi kontroloval.',
    ],
    task: 'Doplň otevření odkazu v chatu. parseUrl vrací adresu nebo null. Povol jen HTTPS. Školní web https://school.test otevři přímo, cizí web až po souhlasu v dialogu confirmExit.',
    check: 'Odkaz do školního rozvrhu se otevře rovnou. U knihovny žák uvidí skutečný web. Po zrušení dialogu se nikam nepřesune.',
    hint: 'Představ si, že autor změnil popisek odkazu, ale cíl zůstal stejný. Mělo by se změnit varování?',
    signature: 'openChatLink(link)',
    lines: [
      ['Zdroj adresy', 1, {
        'const url = parseUrl(link.label)': 'Použiješ popisek zprávy. Ten může být pouhý text nebo označovat jiný web.',
        'const url = parseUrl(link.href)': 'Načte skutečný cíl odkazu bez ohledu na název, který autor napsal.',
        'const url = parseUrl(chat.address)': 'Zkontroluješ adresu aktuálního chatu místo cíle odkazu.',
      }],
      ['Kontrola protokolu', 0, {
        'if (!url || url.protocol !== "https:") return block()': 'Zastaví nečitelnou adresu i všechny odkazy bez HTTPS ještě před otevřením.',
        'if (!url) return block()': 'Nečitelný odkaz zastavíš, ale nevyžaduješ zabezpečené spojení.',
        'if (!url || url.protocol === "https:") return block()': 'Obrácená podmínka zamítne i bezpečný odkaz na školní rozvrh.',
      }],
      ['Otevření bez upozornění', 2, {
        'if (url.protocol === "https:") return openPage(url)': 'Každý zbývající odkaz už používá HTTPS. Ani u cizího webu se varování nezobrazí.',
        'if (link.label === "School") return openPage(url)': 'O tom, zda se ukáže varování, by rozhodoval autor popisku.',
        'if (url.origin === "https://school.test") return openPage(url)': 'Přeskočí dialog pouze u přesné adresy školního webu a ukončí funkci.',
      }],
      ['Odchod na cizí web', 1, {
        'if (confirmExit(link.label)) openPage(url)': 'Dialog ukáže název zvolený autorem. Žák stále neví, kam odchází.',
        'if (confirmExit(url.origin)) openPage(url)': 'Ukáže skutečný původ cíle. Odkaz se otevře pouze po potvrzení, jinak žák zůstane v chatu.',
        'confirmExit(url.origin); openPage(url)': 'Ukáže dialog, ale ignoruje odpověď. Stránka se otevře i po zrušení.',
      }],
    ],
    recap: 'Adam teď před odchodem vidí skutečný cíl. Odkazy do knihovny může dál používat a podezřelý odkaz může odmítnout.',
  },
]
