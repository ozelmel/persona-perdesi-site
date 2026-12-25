/* Uygulama simülasyonu: ekranlar mobil uygulamadaki metin ve düzeni izler. Hiçbir şey kaydedilmez ya da gönderilmez. */
{
const $=i=>document.getElementById(i);
const KADIR={ad:'Kurye Kadir',alt:'Kapı zilinin virtüözü · Kargo takip',selam:'Paket bende, bug nerede? Tarif et geliyorum.',g:{sapka:'kasket',yuz:'biyik',esya:'megafon',renk:'turuncu'}};
const BEKIR={ad:'Berber Bekir',alt:'Mahallenin berberi · Randevu defteri',selam:'Koltuk boş ustam, kodun ucundan mı alıyoruz?',g:{sapka:'topuz',yuz:'sakal',esya:'kitap',renk:'mavi',gozluk:true}};
const BEKIR2={...BEKIR,g:{sapka:'fotr',yuz:'palabiyik',esya:'cay',renk:'yesil'}};
const ZEYNEP={ad:'Zeynep',alt:'WhatsApp üslubu · Bu proje',selam:'valla geldim, ne yapıyoruz?',g:{sapka:'baret',yuz:'yok',esya:'laptop',renk:'mavi'}};

/* Ekran parçaları. "hedef" parmağın dokunacağı yer, "yaz" harf harf dolan alan. */
const dg=(t,ana,h)=>`<span class="dg${ana?' ana':''}"${h?' data-hedef':''}>${t}</span>`;
const cip=(et,l,on,h)=>`<div class="et">${et}</div><div class="sira">${l.map(x=>`<span class="cp${on.includes(x)?' on':''}"${x===h?' data-hedef':''}>${x}</span>`).join('')}</div>`;
const alan=(et,t,yaz,n=1)=>`<div class="et">${et}</div><div class="al" style="min-height:${n>1?n*22+22:46}px"${yaz?' data-yaz':''}>${t}</div>`;
const perde=(p,boy=210)=>`<div class="pd"><div class="bz" style="height:${boy}px">${puppet(p.g)}</div>${`<p class="rp">${p.selam}</p>`}<b>${p.ad}</b><small>${p.alt}</small></div>`;
const IK={Projeden:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5','Kendin kur':'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4',WhatsApp:'M4 20l1.5-4A8 8 0 1 1 9 19zM9 10h6M9 13h4',Kadro:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M2.500 20a6.500 6.500 0 0 1 13 0M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500a6.500 6.500 0 0 1 3.500 5.500'};
const app=(sek,ic)=>`<div class="ub">Persona Perdesi</div><div class="ic">${ic}</div><div class="sk">${Object.keys(IK).map(k=>`<span class="${k===sek?'on':''}"><svg viewBox="0 0 24 24"><path d="${IK[k]}"/></svg>${k}</span>`).join('')}</div>`;
const sahne=(p,doz,o={})=>`<div class="ub"><i></i>Sahne</div><div class="ic">${perde(p)}${cip('Mizah dozu',['Bir tutam','Kıvamında','Bol kepçe'],[doz],o.doz)}${cip('Standart kurallar',['Kalite','Güvenlik'],['Kalite','Güvenlik'])}${cip('Cevap dili',['Türkçe','İngilizce','Ben hangi dilde yazarsam'],['Türkçe'])}${cip('Prompt boyu',['Tam','Kısa','Mini'],['Tam'])}<h4>Projeye yapıştırılacak prompt</h4><div class="sira">${dg('Promptu kopyala',1,o.kop)}${dg('Paylaş')}${dg('Kadroya kaydet')}${dg('Persona kartı',0,o.kart)}</div><p class="bl">Sahne hazır: eksik ya da çelişen bir ayar görünmüyor.</p>${o.kart?'':'<p class="bl" data-sonra hidden>Prompt kopyalandı. Projenin talimatlarına yapıştır.</p>'}${alan('Prompt','# Persona: '+p.ad+'<br><br>Bu projede benimle sohbet ederken aşağıdaki karakterin sesini kullan. Karakter yalnızca üslubunu etkiler; işin kalitesini etkilemez.',0,7)}</div>`;
const kart=p=>`<div class="ic" style="padding-top:40px">${perde(p,230)}<p>Kartı paylaşmak için ekran görüntüsü al. Kartta yalnızca kukla, ad, unvan ve açılış cümlesi var; prompt görünmez.</p><div class="sira">${dg('Sahneye dön')}</div></div>`;
const sohbet=(ad,l)=>`<div class="ub gri">${ad}</div><div class="ic sh">${l.map(([k,t])=>`<div class="${k}">${t}</div>`).join('')}</div>`;
const cevap=(a,t,z)=>`<p class="fn">${a}</p><p>${t}</p>${z?`<p class="fn">${z}</p>`:''}`;
const JS='{"proje":"Kargo takip",<br>"ad":"Kurye Kadir",<br>"unvan":"Kapı zilinin virtüözü",<br>"selam":"Paket bende, bug nerede? Tarif et geliyorum.", …}';

const proje=(o)=>app('Projeden',`<h4>Projene persona sor</h4><p>Soruyu kopyala ve persona istediğin projenin sohbetine yapıştır.</p><div class="sira">${dg('Soruyu kopyala',1,o.sor)}</div>${o.sor?'<p class="bl" data-sonra hidden>Kopyalandı. Şimdi projenin sohbetine yapıştır.</p>':''}<h4>Gelen cevabı buraya bırak</h4>${alan('Projeden gelen cevap',o.cevap||'<em>Cevabın tamamını yapıştır ya da dosya seç</em>',0,6)}<div class="sira">${dg('Personayı sahneye al',1,o.al)}${dg('Dosya seç')}</div>`);
const MZ=['Sevecen','Huysuz','Heyecanlı','Sakin','Ukala','Hazırcevap'],MT=['Kuru ve ciddi','Abartı','Kelime oyunu','Gözlem'];
const wa=(o)=>app('WhatsApp',`<h4>Tanıdığın biri gibi konuşsun</h4><p>WhatsApp’ta sohbeti medya olmadan dışa aktar, sonra dosyayı buradan seç.</p><div class="sira">${dg('Sohbet dosyasını seç',!o.k,!o.k)}</div>${o.k?`<p class="bl">2 kişi bulundu.</p>${cip('Kimin gibi konuşsun',['Zeynep (412)','Ali (380)'],[o.k],o.sec)}`:'<p class="bl" data-sonra hidden>Döküm okunuyor…</p>'}${o.ust?`${alan('Personada görünecek ad','Zeynep')}<p>Kısa kısa yazar; mesaj başına ortalama 4 kelime; cümleye küçük harfle başlar; sık güler; ağzından düşmeyenler: valla, hadi; sevdiği emojiler: 😂.</p><div class="sira">${dg('Bu üslupla persona kur',1,1)}</div>`:''}`);

const OYUN={
proje:[
 ['Uygulama, projene soracağın soruyu hazırlar.',()=>proje({sor:1})],
 ['Soruyu projenin sohbetine yapıştırırsın. Yapay zekâ projeye özel bir karakter tasarlar.',()=>sohbet('Kargo takip projesi',[['sn','Bu projeyi düşünerek projeye özel, komik bir sohbet personası tasarla…'],['yz gec',`<code>${JS}</code>`]]),2600],
 ['Gelen cevabı uygulamaya bırakırsın.',()=>proje({cevap:`<code>${JS}</code>`,al:1})],
 ['Karakter sahneye çıkar. Mizah dozunu ayarlarsın.',()=>sahne(KADIR,'Kıvamında',{doz:'Bol kepçe'}),0,'giris'],
 ['Hazır promptu kopyalar, projenin talimatlarına eklersin.',()=>sahne(KADIR,'Bol kepçe',{kop:1})],
 ['İstersen persona kartını açarsın.',()=>sahne(KADIR,'Bol kepçe',{kart:1})],
 ['Kart karakteri tek karede gösterir. Ekran görüntüsüyle paylaşırsın.',()=>kart(KADIR),2600,'giris'],
 ['Sohbet artık onunla geçer. Teknik cevap yine düz ve nettir.',()=>sohbet('Kargo takip projesi',[['sn','Teslimat saati neden üç saat geri görünüyor?'],['yz gec',cevap(KADIR.selam,'Saat sunucudan UTC olarak geliyor ve çevrilmeden gösteriliyor. Ekrana yazmadan önce <code>Europe/Istanbul</code> saatine çevir.','İmzanı aldım, teslimat tamam.')]]),3600]],
kur:[
 ['Karakterin adını ve mesleğini yazarsın.',()=>app('Kendin kur',alan('Adı','Berber Bekir',1)+alan('Mesleği ya da unvanı','Mahallenin berberi',1)+alan('Hangi proje için','Randevu defteri',1)+alan('Sana nasıl seslensin','ustam',1)),700],
 ['Mizacını ve mizah türünü seçersin.',()=>app('Kendin kur',cip('Mizacı',MZ,['Hazırcevap','Sevecen'])+cip('Mizah türü',MT,['Gözlem'],'Kelime oyunu')+cip('Hitap dili',['Fark etmez','Sen','Siz'],['Sen']))],
 ['Açılış cümlesini kendin yazabilir ya da boşlukları Claude’a doldurtabilirsin.',()=>app('Kendin kur',alan('Açılış cümlesi',BEKIR.selam,1,3)+alan('Kapanış cümlesi','Sıhhatler olsun.',1,2)),700],
 ['Görünümü karıştırırsın. Kukla hemen kılık değiştirir.',()=>app('Kendin kur',`<h4>Karakterini kur</h4>${perde(BEKIR,190)}<div class="sira">${dg('Görünümü karıştır',0,1)}</div>`),0,'karistir'],
 ['Berber Bekir ilk soruyu bekliyor.',()=>sohbet('Randevu defteri projesi',[['sn','Bu fonksiyon çok uzadı, ne yapayım?'],['yz gec',cevap(BEKIR.selam,'Doğrulama, hesaplama ve kaydetmeyi üç ayrı fonksiyona böl. Bölmeden önce mevcut davranışı bir testle sabitle.','Sıhhatler olsun.')]]),3600]],
wa:[
 ['WhatsApp’tan dışa aktardığın sohbet dosyasını seçersin.',()=>wa({})],
 ['Kimin gibi konuşacağını belirlersin.',()=>wa({k:'Ali (380)',sec:'Zeynep (412)'})],
 ['Yazma tarzı telefonunda ölçülür. Sohbet telefondan çıkmaz ve kaydedilmez.',()=>wa({k:'Zeynep (412)',ust:1}),900],
 ['O üslupla konuşan bir karakter sahneye çıkar.',()=>sahne(ZEYNEP,'Kıvamında'),1500,'giris'],
 ['Sorulursa yapay zekâ olduğunu söyler, o kişiymiş gibi davranmaz.',()=>sohbet('Proje sohbeti',[['sn','Testler geçti mi?'],['yz gec',cevap('valla bi baktım 😂','42 testten 41’i geçti. Kalan test eski tarih biçimini bekliyor.','hadi onu da halledelim')],['sn gec2','Sen gerçekten Zeynep misin?'],['yz gec3','<p>Hayır, onun yazma tarzını kullanan bir yapay zekâyım.</p>']]),4600]]};

const ekran=$('ekran'),parmak=$('parmak'),liste=$('adimlar'),oynatD=$('oynat'),az=matchMedia('(prefers-reduced-motion:reduce)');
let oyun='proje',n=0,tur=0,oynuyor=false,gordu=false;
const bekle=(ms,t)=>new Promise((ok,no)=>setTimeout(()=>t===tur?ok():no(0),ms));
const dugme=()=>{oynatD.textContent=oynuyor?'Duraklat':n===OYUN[oyun].length-1?'Baştan oynat':'Oynat';$('ileri').disabled=n===OYUN[oyun].length-1};
const basildi=(ek)=>{ // dokunuştan sonraki hâl
 const h=ekran.querySelector('[data-hedef]');if(!h)return;
 if(h.classList.contains('cp')){h.parentNode.querySelectorAll('.on').forEach(x=>{if(h.textContent!=='Kelime oyunu')x.classList.remove('on')});h.classList.add('on')}
 const s=ekran.querySelector('[data-sonra]');if(s)s.hidden=false;
 if(ek==='karistir'){const b=ekran.querySelector('.bz');b.innerHTML=puppet(BEKIR2.g);b.classList.add('don')}};
const goster=async(canli)=>{
 const t=++tur,[,ciz,sure=0,ek]=OYUN[oyun][n];
 liste.querySelectorAll('li').forEach((l,i)=>{l.classList.toggle('on',i===n);i===n?l.firstChild.setAttribute("aria-current","step"):l.firstChild.removeAttribute("aria-current")});
 dugme();parmak.className='';
 ekran.innerHTML=ciz();ekran.classList.toggle('canli',canli);
 if(ek==='giris'&&canli)ekran.querySelector('.bz').classList.add('gir');
 const ic=ekran.querySelector('.ic'),h=ekran.querySelector('[data-hedef]');
 const kay=()=>h?Math.max(0,Math.min(ic.scrollHeight-ic.clientHeight,h.offsetTop-ic.clientHeight*.62)):0;
 if(!canli){ic.scrollTop=kay();basildi(ek);return}
 try{
  for(const y of ekran.querySelectorAll('[data-yaz]'))y.dataset.t=y.textContent,y.textContent='';
  await bekle(ek==='giris'?1500:700,t);
  for(const y of ekran.querySelectorAll('[data-yaz]')){y.classList.add('odak');for(let i=1;i<=y.dataset.t.length;i++){y.textContent=y.dataset.t.slice(0,i);await bekle(42,t)}y.classList.remove('odak');await bekle(180,t)}
  if(h){
   if(kay()>4){ic.scrollTo({top:kay(),behavior:'smooth'});await bekle(650,t)}
   if(sure)await bekle(sure,t);
   const a=h.getBoundingClientRect(),b=ekran.getBoundingClientRect();
   parmak.style.left=a.left-b.left+a.width*.6+'px';parmak.style.top=a.top-b.top+a.height*.6+'px';parmak.className='var';
   await bekle(750,t);parmak.className='var bas';h.classList.add('bas');await bekle(200,t);basildi(ek);h.classList.remove('bas');parmak.className='var';await bekle(1300,t);
  }else await bekle(sure||1500,t);
  if(n<OYUN[oyun].length-1){n++;goster(true)}else{oynuyor=false;dugme()}
 }catch(e){if(e)throw e}};
const basla=(i,canli=!az.matches)=>{n=i;oynuyor=canli;gordu=true;goster(canli)};
const sec=(k,canli)=>{oyun=k;n=0;liste.innerHTML=OYUN[k].map(a=>`<li><button type="button">${a[0]}</button></li>`).join('');
 [...liste.children].forEach((l,i)=>l.firstChild.onclick=()=>basla(i));canli?basla(0):goster(false)};
document.querySelectorAll('[name=oyun]').forEach(r=>r.onchange=()=>{gordu=true;sec(r.value,!az.matches)});
oynatD.onclick=()=>{if(oynuyor){oynuyor=false;goster(false)}else basla(n===OYUN[oyun].length-1?0:n,true)};
$('ileri').onclick=()=>{if(n<OYUN[oyun].length-1)basla(n+1,oynuyor)};
ekran.parentNode.onclick=()=>{if(n<OYUN[oyun].length-1)basla(n+1,oynuyor)};
sec('proje',false);
new IntersectionObserver((e)=>{const g=e[0].isIntersecting;
 if(g&&!gordu&&!az.matches)basla(0);else if(!g&&oynuyor){oynuyor=false;goster(false)}},{threshold:.45}).observe(ekran);
}
