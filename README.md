# Kronika Bińcza

Strona w języku polskim o Bińczu, gm. Czarne, pow. człuchowski. Obejmuje sześć rozdziałów, mapę schematyczną, kalendarium, indeks osób, streszczenie niemieckie, 30 materiałów w czytelni, listę tropów do sprawdzenia i bibliografię ze 125 pozycjami. Działa bez instalowania pakietów. Do czytania lokalnego otwórz plik `index.html` w przeglądarce. Połączenie z internetem jest potrzebne tylko do otwierania zewnętrznych źródeł.

## Publikacja na GitHub Pages

1. Rozpakuj archiwum. Utwórz na GitHubie repozytorium o nazwie np. `bincze`. Jeżeli korzystasz z bezpłatnego konta GitHub Free, wybierz publiczne repozytorium.
2. Prześlij zawartość rozpakowanego katalogu do głównego katalogu repozytorium. Obok siebie powinny się znaleźć `index.html`, `script.js`, `style.css` i katalog `assets`. Zatwierdź pliki w gałęzi `main`.
3. Otwórz **Settings → Pages**. W sekcji **Build and deployment** wybierz **Source → Deploy from a branch**. Ustaw **main** i **/ (root)**, po czym kliknij **Save**.
4. Adres opublikowanej strony znajdziesz w zakładce Pages po zakończeniu wdrożenia. Sprawdź, czy widać ilustrację i czy otwierają się skany.

[Instrukcja GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Rozbudowa kroniki

- Główna treść i przypisy znajdują się w `index.html`. Każdy rozdział ma własny element `article` z identyfikatorem. Zachowuj identyfikatory źródeł przy korektach. Odesłania w tekście mają atrybut `data-ref`.
- Wyszukiwarka, mapa i przeglądarka skanów działają w `script.js`. Wygląd na telefonach, komputerach i wydrukach reguluje `style.css`.
- Dołączono kopię tekstu w pliku `Kronika.md` oraz spis źródeł w `Zrodla.csv` z separatorem średnikowym i kodowaniem UTF-8. Oba pliki powstają z `index.html`: po każdej zmianie strony uruchom w katalogu głównym `python3 narzedzia/eksport.py`. Nie poprawiaj ich ręcznie.
- Każda pozycja bibliografii ma znacznik sprawdzenia (`span.chk`). Zielony mówi, jak źródło odczytano: na obrazie strony, ze strony internetowej albo z tekstu rozpoznanego maszynowo. Pomarańczowy oznacza, że źródła nie udało się otworzyć albo że znamy tylko jego opis. Numery pozycji 1–50 pochodzą z pierwszego wydania i nie powinny się zmieniać. Nowe źródła dopisuj na końcu.
- Zasady redakcyjne: każde twierdzenie ma przypis, wniosek własny jest nazwany wnioskiem, rozbieżności między źródłami pokazujemy w tekście, a nazwisk żyjących osób prywatnych nie podajemy.
- Rok 1342 znamy wyłącznie z późniejszych relacji. Dokument z 1376 roku, zachowany w późniejszym odpisie, wymienia Byntsche. Nadanie z 1397 roku dotyczy Hoginwalde i 74 włók. Przy przeredagowywaniu tekstu warto zachować rozróżnienie między tymi datami.
- Przy pozycjach oznaczonych „AKTA” sprawdzono opisy katalogowe. Wskazane teczki i zespół archiwalny to materiał do dalszych badań.
- Podstronę o Biernatce przywołano w bibliografii oraz na mapie. Nie trzeba zmieniać ustawień obecnej strony. Aby odesłać z niej do kroniki Bińcza, po publikacji osobnego repozytorium `bincze` można dodać w jej nawigacji odnośnik `<a href="../bincze/">Kronika Bińcza</a>`.
- Ilustracja z kościołem jest współczesną wizją wykonaną z użyciem AI. Mapa jest schematem. Pod każdym skanem umieszczono odesłanie do publikacji źródłowej. Zachowaj te podpisy przy dalszej redakcji.
- Pliki krojów Cormorant Garamond, Lora i DM Sans są dostarczane z odpowiednimi licencjami OFL w katalogu `assets`.
- `opowiesc.html` to narracyjna wersja kroniki do czytania ciągiem. Powtarza fakty z `index.html` i odsyła do jego przypisów (`index.html#ref-…`) i skanów (`index.html#doc-…`). Po każdej poprawce merytorycznej w kronice sprawdź, czy nie trzeba poprawić także opowieści.

Wydanie drugie, grudzień 2026 r.
