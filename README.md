# Mein Häkelbuch

A small German web app for following crochet patterns step by step: tick off each round, open a plain-words explanation of a step, count multi-round steps, and keep photos of the finished piece, notes, and photos/PDFs of the original pattern.

- Everything the user enters (ticks, notes, photos, own patterns) stays **in the browser on her phone** (localStorage + IndexedDB). Nothing is sent anywhere.
- **Sicherung** (backup) saves one JSON file with everything; **Sicherung laden** merges it back in (also on a new phone).
- Works offline once opened (service worker) and can be added to the home screen.

## Adding a pattern

Each pattern is one file in `patterns/`, added with a `<script>` line in `index.html` (and to `FILES` in `sw.js`). The file pushes one object onto `window.MUSTER`:

```js
window.MUSTER=window.MUSTER||[];window.MUSTER.push({
 id:'kleiner-hase',            // a-z, 0-9, -; never change it later (progress is keyed by it)
 title:'Kleiner Hase', sub:'Amigurumi · Anfänger', icon:'garn',   // icon: 'garn' or 'kuh'
 info:['<b>Garn</b>: …'],      // material list (HTML)
 parts:[{id:'head',nm:'Kopf',col:'Weiß',c:1,note:'',   // c = how many pieces (2 → Stück 1/2)
  s:[{id:'h1',r:'Rd 1',t:'6 fM in einen Magic Ring',n:6,d:'<ul><li>…</li></ul>'},   // d = explanation (HTML)
     {id:'h4',r:'Rd 4–9',t:'18 fM · 6 Runden',n:18,d:'…',rounds:6,a:4}]}]          // rounds: counter, a: first round
});
```

Step ids must stay the same when a pattern is corrected, so existing ticks are kept. The original (English) pattern text is not published here, only German step lines and explanations.

Fonts: Fredoka and Nunito (SIL Open Font License), served from `fonts/`.
