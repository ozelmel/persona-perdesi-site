# Persona Perdesi tanıtım sitesi

Derleme adımı olmayan statik site. Vercel `main` dalını şifreli kapının (`middleware.ts`) arkasından yayınlar; günlük sınırı dolarsa geride kalabilir. GitHub Pages herkese açık olduğu için orada yalnız `kapali.html` görünür (`_config.yml`). Kök klasöre yeni dosya eklenirse `_config.yml` içindeki listeye de yazılmalı, `.nojekyll` geri konmamalı.

- `index.html`: metinler ve bölümler
- `style.css`: görünüm
- `cast.js`: karakterler ve kukla çizimleri
- `demo.js`: uygulama simülasyonu; mobil uygulamanın ekranlarını taklit eder, ekranlar değişirse elle güncellenir
- `app.js`: prompt metni ve sayfa davranışı

Karakterler ve prompt metni uygulamadan alındı. Uygulamada değişirse burada da elle güncellenmeli.

Yerelde görmek için: `python3 -m http.server`
