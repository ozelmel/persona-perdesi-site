# Persona Perdesi tanıtım sitesi

Derleme adımı olmayan statik site. Asıl adresi https://ozelmel.github.io/persona-perdesi-site/ ve GitHub Pages, `main` dalına gelen her değişikliği yayınlar. Vercel de aynı daldan yayınlar, günlük sınırı dolarsa geride kalabilir.

- `index.html`: metinler ve bölümler
- `style.css`: görünüm
- `cast.js`: karakterler ve kukla çizimleri
- `demo.js`: uygulama simülasyonu; mobil uygulamanın ekranlarını taklit eder, ekranlar değişirse elle güncellenir
- `app.js`: prompt metni ve sayfa davranışı

Karakterler ve prompt metni uygulamadan alındı. Uygulamada değişirse burada da elle güncellenmeli.

Yerelde görmek için: `python3 -m http.server`
