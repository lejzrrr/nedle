# Neděle ve Varech ♥

Hravý pixel-art dotazník na rande pro Veroniku.

## Co projekt obsahuje

- `index.html` – stránka webu
- `style.css` – pixel-art vzhled a animace
- `script.js` – otázky, odpovědi a sdílení výsledků
- `assets/pixel-bus.png` – úvodní grafika autobusu

Web je čistě statický a nepotřebuje instalaci ani sestavení.

## Lokální spuštění

Ve složce projektu spusť:

```bash
python3 -m http.server 5173
```

Potom otevři [http://localhost:5173](http://localhost:5173).

## Nahrání přes VS Code

1. Otevři panel **Source Control**.
2. Klikni na **Publish to GitHub**.
3. Vyber název a viditelnost repozitáře.
4. Po nahrání otevři repozitář na GitHubu.
5. V **Settings → Pages** nastav **Deploy from a branch**.
6. Vyber větev `main`, složku `/ (root)` a ulož.

Po krátké chvíli GitHub zobrazí veřejnou adresu webu.

## Odpovědi

Odpovědi se neukládají do databáze. Na konci Veronika klikne na **Poslat výsledky**, vybere aplikaci a odešle připravenou zprávu. Když zařízení sdílení nepodporuje, výsledky se zkopírují do schránky.
