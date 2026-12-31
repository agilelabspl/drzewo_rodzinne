# Drzewo rodzinne Lewińskich i Przytockich

Prywatne drzewo genealogiczne. Strona: https://agilelabspl.github.io/drzewo_rodzinne/ (noindex, nie dla wyszukiwarek).

## Struktura

| Plik | Co to jest |
|------|------------|
| `index.html` | Całe drzewo: dane osób (`const D`), mapa, oś czasu. |
| `zrodla/` | Jeden katalog na wszystkie skany i zdjęcia. Nazwa: `ID_opis_rok.jpg`, np. `I8_chrzest_1819.jpg`. |
| `zrodla/opisy.js` | Opisy obrazów: tytuł, odczyt aktu polskiego albo polskie tłumaczenie aktu obcojęzycznego. Klucz = ID osoby. |
| `zrodla/galeria.js`, `galeria.css` | Miniatury w panelu osoby i powiększenie z opisem. |
| `zrodla/dodaj.sh` | Zmniejsza obraz do 2000 px i zapisuje pod właściwą nazwą. |

## Dodanie skanu

```bash
zrodla/dodaj.sh ~/Downloads/skan.png I8 chrzest_1819
```

Potem dopisz wpis w `zrodla/opisy.js` (skrypt wypisze gotowy wzór), commit i push.

## Nowa wersja index.html (np. z claude.ai)

Nowy plik musi zachować dwa haczyki, inaczej zdjęcia znikną:

1. W `<head>`:
   ```html
   <meta name="robots" content="noindex, nofollow, noarchive, noimageindex">
   <link rel="stylesheet" href="zrodla/galeria.css"><script src="zrodla/opisy.js"></script><script src="zrodla/galeria.js"></script>
   ```
2. Na końcu funkcji `show` (panel osoby), przed zamykającym `};`:
   ```js
   if(window.pokazZrodla)pokazZrodla(i,box)
   ```
