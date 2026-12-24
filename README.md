# Bińcze. Dawniej Bärenwalde

Kronika miejscowości w gminie Czarne, powiat człuchowski. Wydanie trzecie z 20 grudnia 2026 roku.

- [Kronika](index.html) zawiera sześć części, kalendarium, indeks osób i nazw, wskazówki do poszukiwań rodzinnych, mapy, czytelnię z 39 materiałami, niemieckie streszczenie i 324 źródeł.
- [Opowieść](opowiesc.html) ma prolog, 16 rozdziałów i epilog. Około 6800 słów tekstu głównego daje 31–34 minuty przy tempie 200–220 słów na minutę. Odsyłacze prowadzą do dokumentów w kronice. Opowieści można też posłuchać: odtwarzacz na stronie czyta nagrania z katalogu `audio/` (18 plików, ok. 60 minut); po zmianie tekstu rozdziału jego nagranie trzeba wykonać ponownie.
- [Kronika.md](Kronika.md) i [Zrodla.csv](Zrodla.csv) to kopie redakcyjne tworzone na podstawie strony głównej. CSV jest zapisany w UTF-8 z separatorem średnikowym.

Strona jest statyczna. Do lokalnego czytania wystarczy otworzyć plik `index.html`. Połączenia z internetem wymagają zewnętrzne źródła i sąsiednie kroniki. Do testów w przeglądarce można uruchomić `python3 -m http.server 8000` z katalogu strony i otworzyć [podgląd lokalny](http://localhost:8000/).

## Aktualizacja przez Claude Code

Paczka zawiera pełną stronę. Kopiuj zawartość katalogu do głównego katalogu istniejącego repozytorium [adamzorib/bincze](https://github.com/adamzorib/bincze). Nie twórz dodatkowego poziomu katalogów pod adresem witryny. Zachowaj katalog Git i pliki występujące wyłącznie w repozytorium.

Do przygotowania tej wersji posłużył publiczny stan repozytorium z rewizji `5941ebed01340a147fa1e8bda7f531400f65bf86`. W archiwum ZIP zachowano też pliki techniczne `.gitignore` i `.nojekyll`.

### Polecenie do wklejenia po rozpakowaniu

> Pracuj w istniejącym repozytorium adamzorib/bincze. Porównaj stan roboczy i najnowszą gałąź publikowaną z zawartością rozpakowanej aktualizacji Bincze-Kronika-2026-12-20. Zachowaj inne zmiany, ustawienia Pages, katalog .git i dodatkowe pliki. Scal zmienione pliki w katalogu głównym, skopiuj pięć nowych skanów do assets i zaktualizuj narzedzia. Uruchom python3 narzedzia/eksport.py i python3 narzedzia/sprawdz.py. Skontroluj git diff oraz git status, uwzględnij nowe obrazy. Opublikuj tylko tę aktualizację w repozytorium Bińcza. Po wdrożeniu otwórz stronę i sprawdź mapę, skany szkoły, rozdział „Szkoła bez liczydła” i przypisy. Nie zmieniaj pozostałych stron o sąsiednich wsiach.

Po publikacji warto sprawdzić [dawny arkusz](https://adamzorib.github.io/bincze/#trakt), [spis szkolny](https://adamzorib.github.io/bincze/#klasy), [dwie strony planu z 2009 roku](https://adamzorib.github.io/bincze/#plan-szkola) oraz [opowieść o szkole](https://adamzorib.github.io/bincze/opowiesc.html#liczydlo). Adresy wskazują na wersję publiczną i pokażą nowe fragmenty dopiero po wdrożeniu.

## Co się zmieniło

- 22 grudnia 2026: pozycje 199–209. Nowy podrozdział o transportach akcji „Wisła” na stacji w maju 1947 roku. Dodano spis telefonów z 1954 roku, gromadzką radę, przewozy PKS, opis wsi z 1835 roku, ogłoszenie z 1815 roku i liczby ludności ze spisów z 1988, 2002 i 2011 roku.
- 22 grudnia 2026: pozycje 162–170. Nowy podrozdział o rejestrze poborowym z 1570 roku, z ryciną. Rozdzielono dwa pożary lasu z maja 1900 roku, dodano wypadek na szosie z 1893 roku, sprawę zaginionego robotnika z 1889 roku, sikawkę z 1896 roku i ogłoszenia o dobrach z 1872 i 1875 roku.
- 22 grudnia 2026: pozycja 161. Nowy podrozdział o transformatorze na planie sieci elektrycznej z 1907 roku. Poprawiono numer wiersza w podpisie ryciny z zapisem Byntsche i opis wiadomości o sprzedaży dóbr z 1899 roku.
- 22 grudnia 2026: pozycja 160. Nowy podrozdział o urodzonych w Bińczu na listach strat z lat 1914–1919, z tabelą poległych i ryciną.
- 22 grudnia 2026: pozycje 155–159. Właściciel dóbr w 1906 roku, polowanie z 1899 roku, licytacja z 1898 roku, odznaczenie z 1918 roku i rozkład jazdy z 1944 roku z ryciną. W opowieści jedno sprostowanie bez nagrania.
- 22 grudnia 2026: pozycje 144–154. Nowe podrozdziały o kamieniu ze znakami z 1826 roku i o mleczarni w ogłoszeniach z lat 1924–1929, z rycinami. Dopisano rozbieżność w sprawie punktu poboru myta z 1863 roku.
- Pozycje 126–143 uzupełniają bibliografię. Zachowano dawne identyfikatory źródeł i numerację 1–125. Powtórnie sprawdzono wybrane wcześniejsze ustalenia. Oznaczenia weryfikacji przy pozostałych pozycjach pochodzą z poprzedniego wydania. Rosyjskojęzyczne studium z pozycji 111 ma teraz własny filtr językowy.
- Wykazy badaczy z 1886 roku i szkół z 1887 oraz 1927 roku uzupełniają dzieje Paula Priebego i nauczania dzieci z Bińcza i Biernatki. Daty przejścia nauczyciela na emeryturę oraz tożsamość osoby odznaczonej w 1914 roku wymagają dalszych badań.
- Sprostowano stanowiska Rudolpha von Kocha. Zestawiono odmienne wiadomości o dworze, ostrożniej opisano młyn, początek huty i związek nazwy Bińcze z zapisem Byntsche.
- Relacje z lat 1983–2001 opisują warsztat, Wiśniową Aleję, dożynki, Skrę, szlaban, znalezisko przy szkole i jej dalsze losy. Uzupełniono rok 2020 oraz plan funduszu sołeckiego po zmianach z grudnia 2026 roku.
- W dwóch fragmentach planu z 2009 roku różnią się liczby dzieci, pracowników pedagogicznych i oddziałów. Oba odczyty udokumentowano osobnymi wycinkami. Nie da się na tej podstawie przypisać różnicy konkretnemu rocznikowi.
- Dodano mapę z czterema punktami na dawnym arkuszu, skróty tematyczne i przeszukiwanie bibliografii. Na skanie z 1927 roku można przełączać widok między nazwą wsi a liczbami w tym samym wierszu. W opowieści spis rozdziałów pozostaje dostępny także na telefonach.

## Źródła i zasady redakcyjne

1. Trzy nowe reprodukcje pochodzą z druków historycznych. Plik `priebe-1886.jpg` przedstawia fragment strony 66 Richtera (poz. 126), `szkola-1887.jpg` fragment strony 123 schematyzmu szkolnego (127), a `szkola-1927.jpg` całą stronę 70 spisu szkół (128). Podgląd tej ostatniej łączy wycinki strony w przeglądarce. Oryginał zachowano w całości.
2. Pliki `plan-s15.jpg` i `plan-s16.jpg` zawierają fragmenty stron 15 i 16 urzędowego załącznika do uchwały Rady Miejskiej w Czarnem nr XXX/201/09 z 9 czerwca 2009 roku (poz. 122). W numeracji czytnika PDF są to strony 16 i 17.
3. Fotografie prasowe z 1988 i 2001 roku można obejrzeć w źródłowych numerach gazet. Odesłania 130–139 prowadzą do Bałtyckiej Biblioteki Cyfrowej. Przy przygotowywaniu wydania odczytano teksty, lecz bezpośredni dostęp do plików PDF okresowo zwracał błąd HTTP 503. W razie przerwy szukaj w [katalogu biblioteki](https://bibliotekacyfrowa.eu/) według tytułu, daty i strony podanej w bibliografii.
4. Zdjęcie kościoła jest autorstwa Dawida Ożana. Pejzaż otwierający kronikę jest ilustracją powstałą z pomocą AI. Rozmieszczenie zabudowy jest wyobrażone. Mapa schematyczna przedstawia położenie wsi. Arkusz Ruthenberg z lat 1934–1935 jest mapą historyczną, a ponumerowane punkty dodano redakcyjnie.
5. Pliki krojów Cormorant Garamond, Lora i DM Sans mają dołączone licencje OFL w katalogu `assets`. Zachowaj podpisy zdjęć, odsyłacze do źródeł i licencje.

## Dalsza praca

Zachowuj identyfikatory używane w odsyłaczach. Nowe pozycje dopisuj na końcu bibliografii. Oddzielaj ustalenia od hipotez. Przy aktach archiwalnych podawaj, czy znasz treść teczki czy tylko opis. Nie publikuj nazwisk żyjących osób prywatnych. Pamiętaj, że rok 1342 znamy z późniejszych relacji, dokument z 1376 roku wspomina Byntsche na granicy Olszanowa, a nadanie z 1397 roku dotyczy Hoginwalde.

Po zmianach w kronice uzgodnij treść i przypisy w opowieści. Wykonaj oba poniższe polecenia w katalogu głównym strony. Wystarczy Python 3 z biblioteką standardową.

```sh
python3 narzedzia/eksport.py
python3 narzedzia/sprawdz.py
```

Skrypt kontrolny sprawdza strukturę stron, kompletność lokalnych ścieżek, przypisy, porządek galerii, spis rozdziałów oraz zgodność kopii redakcyjnych. Dostępność zewnętrznych bibliotek i prawidłowość interpretacji historycznych wymagają osobnego sprawdzenia.
