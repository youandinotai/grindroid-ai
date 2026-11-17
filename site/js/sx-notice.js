// Secrets notice: shown to signed-in FREE users when the server gate says so (selira-sx-gate).
// Same popup as on /pricing. Continue link carries FirstPromoter fpr=bnx and a sub-id per placement.
(function () {
// ---- UI strings for the Secrets popup and the Secrets companion modal (page language = <html lang>) ----
// Machine-written translations, not reviewed by a native speaker. {name} and She are placeholders.
const SX_I18N = {
  en: { titleA: 'Exclusive discount for', titleB: 'Selira members', leadA: 'Selira has a partnership with Secrets and', leadB: 'our members are moving over.', leadC: 'Upgrade on Secrets instead.', perMonth: '/mo', b1: 'Live voice and video calls', b2: 'Custom companions and group chats', b3: 'Memory that remembers you', b4: 'Photos, videos and texts from your companion', cta: 'Continue to Secrets →', later: 'Not now', stay: 'Stay on Selira', fine: 'Billed as S LABS INC. on your statement. Cancel anytime.', off: '50% OFF', titleChat: 'Chat with {name} on Secrets', titleGen: 'Generate with {name} on Secrets', intro: '{name} is a companion on Secrets, our partner.', partChat: 'To chat with her, continue on Secrets.', partGen: 'To generate images and videos with her, continue on Secrets.', btnChat: 'Chat with {name}', btnGen: 'Generate', note: '{name} is a Secrets companion, our partner.', messages: 'She messages' },
  de: { titleA: 'Exklusiver Rabatt für', titleB: 'Selira-Mitglieder', leadA: 'Selira hat eine Partnerschaft mit Secrets und', leadB: 'unsere Mitglieder ziehen um.', leadC: 'Wechsle stattdessen zu Secrets.', perMonth: '/Monat', b1: 'Live-Sprach- und Videoanrufe', b2: 'Eigene Begleiterinnen und Gruppenchats', b3: 'Ein Gedächtnis, das sich an dich erinnert', b4: 'Fotos, Videos und Nachrichten von deiner Begleiterin', cta: 'Weiter zu Secrets →', later: 'Nicht jetzt', stay: 'Bei Selira bleiben', fine: 'Abrechnung als S LABS INC. auf deinem Kontoauszug. Jederzeit kündbar.', off: '50 % RABATT', titleChat: 'Chatte mit {name} auf Secrets', titleGen: 'Generiere mit {name} auf Secrets', intro: '{name} ist eine Begleiterin auf Secrets, unserem Partner.', partChat: 'Um mit ihr zu chatten, mach auf Secrets weiter.', partGen: 'Um Bilder und Videos mit ihr zu erstellen, mach auf Secrets weiter.', btnChat: 'Chatte mit {name}', btnGen: 'Generieren', note: '{name} ist eine Begleiterin von Secrets, unserem Partner.', messages: 'She Nachrichten' },
  nl: { titleA: 'Exclusieve korting voor', titleB: 'Selira-leden', leadA: 'Selira werkt samen met Secrets en', leadB: 'onze leden verhuizen mee.', leadC: 'Stap in plaats daarvan over naar Secrets.', perMonth: '/maand', b1: 'Live spraak- en videogesprekken', b2: 'Eigen companions en groepschats', b3: 'Een geheugen dat jou onthoudt', b4: "Foto's, video's en berichten van je companion", cta: 'Ga verder naar Secrets →', later: 'Niet nu', stay: 'Blijf op Selira', fine: 'Op je afschrift verschijnt S LABS INC. Altijd opzegbaar.', off: '50% KORTING', titleChat: 'Chat met {name} op Secrets', titleGen: 'Genereer met {name} op Secrets', intro: '{name} is een companion op Secrets, onze partner.', partChat: 'Om met haar te chatten ga je verder op Secrets.', partGen: "Om beelden en video's met haar te maken ga je verder op Secrets.", btnChat: 'Chat met {name}', btnGen: 'Genereren', note: '{name} is een Secrets-companion, onze partner.', messages: 'She berichten' },
  fr: { titleA: 'Réduction exclusive pour les', titleB: 'membres Selira', leadA: "Selira s'associe à Secrets et", leadB: 'nos membres passent chez Secrets.', leadC: 'Passe plutôt sur Secrets.', perMonth: '/mois', b1: 'Appels vocaux et vidéo en direct', b2: 'Compagnes sur mesure et chats de groupe', b3: 'Une mémoire qui se souvient de toi', b4: 'Photos, vidéos et messages de ta compagne', cta: 'Continuer vers Secrets →', later: 'Pas maintenant', stay: 'Rester sur Selira', fine: 'Facturé sous le nom S LABS INC. sur ton relevé. Résiliable à tout moment.', off: '-50 %', titleChat: 'Discute avec {name} sur Secrets', titleGen: 'Génère avec {name} sur Secrets', intro: '{name} est une compagne sur Secrets, notre partenaire.', partChat: 'Pour discuter avec elle, continue sur Secrets.', partGen: 'Pour générer des images et des vidéos avec elle, continue sur Secrets.', btnChat: 'Discuter avec {name}', btnGen: 'Générer', note: '{name} est une compagne de Secrets, notre partenaire.', messages: 'She messages' },
  es: { titleA: 'Descuento exclusivo para', titleB: 'miembros de Selira', leadA: 'Selira se ha asociado con Secrets y', leadB: 'nuestros miembros se están mudando.', leadC: 'Pásate a Secrets.', perMonth: '/mes', b1: 'Llamadas de voz y vídeo en directo', b2: 'Compañeras a medida y chats grupales', b3: 'Una memoria que te recuerda', b4: 'Fotos, vídeos y mensajes de tu compañera', cta: 'Continuar a Secrets →', later: 'Ahora no', stay: 'Quedarme en Selira', fine: 'Se factura como S LABS INC. en tu extracto. Cancela cuando quieras.', off: '50 % DTO.', titleChat: 'Chatea con {name} en Secrets', titleGen: 'Genera con {name} en Secrets', intro: '{name} es una compañera en Secrets, nuestro socio.', partChat: 'Para chatear con ella, continúa en Secrets.', partGen: 'Para generar imágenes y vídeos con ella, continúa en Secrets.', btnChat: 'Chatear con {name}', btnGen: 'Generar', note: '{name} es una compañera de Secrets, nuestro socio.', messages: 'She mensajes' },
  pt: { titleA: 'Desconto exclusivo para', titleB: 'membros da Selira', leadA: 'A Selira tem uma parceria com a Secrets e', leadB: 'nossos membros estão migrando.', leadC: 'Mude para a Secrets.', perMonth: '/mês', b1: 'Chamadas de voz e vídeo ao vivo', b2: 'Companheiras personalizadas e chats em grupo', b3: 'Uma memória que lembra de você', b4: 'Fotos, vídeos e mensagens da sua companheira', cta: 'Continuar para a Secrets →', later: 'Agora não', stay: 'Ficar na Selira', fine: 'Cobrança como S LABS INC. na sua fatura. Cancele quando quiser.', off: '50% OFF', titleChat: 'Converse com {name} na Secrets', titleGen: 'Gere com {name} na Secrets', intro: '{name} é uma companheira na Secrets, nossa parceira.', partChat: 'Para conversar com ela, continue na Secrets.', partGen: 'Para gerar imagens e vídeos com ela, continue na Secrets.', btnChat: 'Conversar com {name}', btnGen: 'Gerar', note: '{name} é uma companheira da Secrets, nossa parceira.', messages: 'She mensagens' },
  pl: { titleA: 'Ekskluzywna zniżka dla', titleB: 'członków Selira', leadA: 'Selira współpracuje z Secrets i', leadB: 'nasi członkowie się przenoszą.', leadC: 'Przejdź na Secrets.', perMonth: '/mies.', b1: 'Rozmowy głosowe i wideo na żywo', b2: 'Własne towarzyszki i czaty grupowe', b3: 'Pamięć, która cię pamięta', b4: 'Zdjęcia, filmy i wiadomości od twojej towarzyszki', cta: 'Przejdź do Secrets →', later: 'Nie teraz', stay: 'Zostań w Selira', fine: 'Na wyciągu pojawi się S LABS INC. Możesz zrezygnować w każdej chwili.', off: '-50%', titleChat: 'Czatuj z {name} w Secrets', titleGen: 'Generuj z {name} w Secrets', intro: '{name} jest towarzyszką w Secrets, naszym partnerze.', partChat: 'Aby z nią czatować, przejdź do Secrets.', partGen: 'Aby tworzyć z nią zdjęcia i filmy, przejdź do Secrets.', btnChat: 'Czatuj z {name}', btnGen: 'Generuj', note: '{name} jest towarzyszką Secrets, naszego partnera.', messages: 'She wiadomości' },
  th: { titleA: 'ส่วนลดพิเศษสำหรับ', titleB: 'สมาชิก Selira', leadA: 'Selira เป็นพันธมิตรกับ Secrets และ', leadB: 'สมาชิกของเรากำลังย้ายไป Secrets', leadC: 'อัปเกรดที่ Secrets แทน', perMonth: '/เดือน', b1: 'โทรด้วยเสียงและวิดีโอสด', b2: 'สร้างคู่หูของคุณเองและแชทกลุ่ม', b3: 'ความจำที่จดจำคุณได้', b4: 'รูปภาพ วิดีโอ และข้อความจากคู่หูของคุณ', cta: 'ไปต่อที่ Secrets →', later: 'ไว้ทีหลัง', stay: 'อยู่กับ Selira', fine: 'ในใบแจ้งยอดจะแสดงเป็น S LABS INC. ยกเลิกได้ทุกเมื่อ', off: 'ลด 50%', titleChat: 'แชทกับ {name} บน Secrets', titleGen: 'สร้างภาพกับ {name} บน Secrets', intro: '{name} เป็นคู่หูบน Secrets พันธมิตรของเรา', partChat: 'หากต้องการแชทกับเธอ ให้ไปต่อที่ Secrets', partGen: 'หากต้องการสร้างภาพและวิดีโอกับเธอ ให้ไปต่อที่ Secrets', btnChat: 'แชทกับ {name}', btnGen: 'สร้างภาพ', note: '{name} เป็นคู่หูของ Secrets พันธมิตรของเรา', messages: 'She ข้อความ' },
  ja: { titleA: 'Selira会員限定の', titleB: '特別割引', leadA: 'SeliraはSecretsと提携しており、', leadB: '会員の皆さまはSecretsへ移行中です。', leadC: 'アップグレードはSecretsで。', perMonth: '/月', b1: 'リアルタイムの音声・ビデオ通話', b2: 'オリジナルのコンパニオンとグループチャット', b3: 'あなたを覚えているメモリー機能', b4: 'コンパニオンからの写真・動画・メッセージ', cta: 'Secretsに進む →', later: '今はしない', stay: 'Seliraに残る', fine: '明細にはS LABS INC.と表示されます。いつでも解約できます。', off: '50%オフ', titleChat: 'Secretsで{name}とチャット', titleGen: 'Secretsで{name}と生成', intro: '{name}は、提携先Secretsのコンパニオンです。', partChat: '彼女とチャットするには、Secretsで続けてください。', partGen: '彼女と画像や動画を生成するには、Secretsで続けてください。', btnChat: '{name}とチャット', btnGen: '生成', note: '{name}は提携先Secretsのコンパニオンです。', messages: 'She件のメッセージ' },
  it: { titleA: 'Sconto esclusivo per i', titleB: 'membri Selira', leadA: 'Selira collabora con Secrets e', leadB: 'i nostri membri stanno passando a Secrets.', leadC: 'Passa a Secrets.', perMonth: '/mese', b1: 'Chiamate vocali e video in diretta', b2: 'Compagne su misura e chat di gruppo', b3: 'Una memoria che si ricorda di te', b4: 'Foto, video e messaggi dalla tua compagna', cta: 'Continua su Secrets →', later: 'Non ora', stay: 'Resta su Selira', fine: 'Addebito come S LABS INC. sul tuo estratto conto. Disdici quando vuoi.', off: '-50%', titleChat: 'Chatta con {name} su Secrets', titleGen: 'Genera con {name} su Secrets', intro: '{name} è una compagna su Secrets, il nostro partner.', partChat: 'Per chattare con lei, continua su Secrets.', partGen: 'Per generare immagini e video con lei, continua su Secrets.', btnChat: 'Chatta con {name}', btnGen: 'Genera', note: '{name} è una compagna di Secrets, il nostro partner.', messages: 'She messaggi' },
  sv: { titleA: 'Exklusiv rabatt för', titleB: 'Selira-medlemmar', leadA: 'Selira samarbetar med Secrets och', leadB: 'våra medlemmar flyttar över.', leadC: 'Uppgradera hos Secrets i stället.', perMonth: '/mån', b1: 'Röst- och videosamtal live', b2: 'Egna companions och gruppchattar', b3: 'Ett minne som minns dig', b4: 'Foton, videor och meddelanden från din companion', cta: 'Fortsätt till Secrets →', later: 'Inte nu', stay: 'Stanna på Selira', fine: 'Dras som S LABS INC. på ditt kontoutdrag. Avsluta när du vill.', off: '50 % RABATT', titleChat: 'Chatta med {name} på Secrets', titleGen: 'Generera med {name} på Secrets', intro: '{name} är en companion på Secrets, vår partner.', partChat: 'Fortsätt på Secrets för att chatta med henne.', partGen: 'Fortsätt på Secrets för att generera bilder och videor med henne.', btnChat: 'Chatta med {name}', btnGen: 'Generera', note: '{name} är en Secrets-companion, vår partner.', messages: 'She meddelanden' },
  ko: { titleA: 'Selira 회원을 위한', titleB: '독점 할인', leadA: 'Selira는 Secrets와 파트너십을 맺었으며', leadB: '회원 여러분은 Secrets로 이동하고 있습니다.', leadC: '업그레이드는 Secrets에서 하세요.', perMonth: '/월', b1: '실시간 음성·영상 통화', b2: '나만의 컴패니언과 그룹 채팅', b3: '당신을 기억하는 메모리', b4: '컴패니언이 보내는 사진, 영상, 메시지', cta: 'Secrets로 계속하기 →', later: '나중에', stay: 'Selira에 머물기', fine: '명세서에는 S LABS INC.로 표시됩니다. 언제든 해지할 수 있습니다.', off: '50% 할인', titleChat: 'Secrets에서 {name}와 채팅', titleGen: 'Secrets에서 {name}와 생성', intro: '{name}은(는) 파트너 Secrets의 컴패니언입니다.', partChat: '그녀와 채팅하려면 Secrets에서 계속하세요.', partGen: '그녀와 이미지와 영상을 만들려면 Secrets에서 계속하세요.', btnChat: '{name}와 채팅', btnGen: '생성', note: '{name}은(는) 파트너 Secrets의 컴패니언입니다.', messages: '메시지 She개' },
  tr: { titleA: 'Selira üyelerine özel', titleB: 'indirim', leadA: 'Selira, Secrets ile ortaklık kurdu ve', leadB: "üyelerimiz Secrets'e geçiyor.", leadC: "Bunun yerine Secrets'te yükselt.", perMonth: '/ay', b1: 'Canlı sesli ve görüntülü aramalar', b2: 'Kendi eşlikçilerin ve grup sohbetleri', b3: 'Seni hatırlayan bir hafıza', b4: 'Eşlikçinden fotoğraflar, videolar ve mesajlar', cta: "Secrets'e devam et →", later: 'Şimdi değil', stay: "Selira'da kal", fine: "Ekstrende S LABS INC. olarak görünür. İstediğin zaman iptal et.", off: '%50 İNDİRİM', titleChat: "{name} ile Secrets'te sohbet et", titleGen: "{name} ile Secrets'te üret", intro: "{name}, ortağımız Secrets'te bir eşlikçidir.", partChat: "Onunla sohbet etmek için Secrets'te devam et.", partGen: "Onunla görsel ve video üretmek için Secrets'te devam et.", btnChat: '{name} ile sohbet et', btnGen: 'Üret', note: "{name}, ortağımız Secrets'in bir eşlikçisidir.", messages: 'She mesaj' },
  id: { titleA: 'Diskon eksklusif untuk', titleB: 'member Selira', leadA: 'Selira bermitra dengan Secrets dan', leadB: 'member kami sedang pindah.', leadC: 'Upgrade di Secrets saja.', perMonth: '/bln', b1: 'Panggilan suara dan video langsung', b2: 'Pendamping buatanmu sendiri dan obrolan grup', b3: 'Memori yang mengingatmu', b4: 'Foto, video, dan pesan dari pendampingmu', cta: 'Lanjut ke Secrets →', later: 'Nanti saja', stay: 'Tetap di Selira', fine: 'Tertagih sebagai S LABS INC. di rekeningmu. Batalkan kapan saja.', off: 'DISKON 50%', titleChat: 'Ngobrol dengan {name} di Secrets', titleGen: 'Buat gambar dengan {name} di Secrets', intro: '{name} adalah pendamping di Secrets, mitra kami.', partChat: 'Untuk ngobrol dengannya, lanjutkan di Secrets.', partGen: 'Untuk membuat gambar dan video bersamanya, lanjutkan di Secrets.', btnChat: 'Ngobrol dengan {name}', btnGen: 'Buat', note: '{name} adalah pendamping Secrets, mitra kami.', messages: 'She pesan' },
};
function sxText(key, vars) {
  const lang = String(document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
  let s = (SX_I18N[lang] && SX_I18N[lang][key]) || SX_I18N.en[key] || key;
  if (vars) Object.keys(vars).forEach((k) => { s = s.split('{' + k + '}').join(vars[k]); });
  return s;
}
window.sxText = sxText;

function sxShowSecretsNotice(sub, opts) {
  opts = opts || {};
  const escA = (x) => String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  let o = document.getElementById('sxSecretsNotice');
  if (o && opts.custom) { o.remove(); o = null; }
  if (!o) {
    const st = document.createElement('style');
    st.id = 'sxSecretsNoticeCss';
    st.textContent = `
      #sxSecretsNotice { position:fixed; inset:0; z-index:2147483000; background:rgba(5,4,10,.78); display:flex; align-items:center; justify-content:center; padding:16px; font-family:Montserrat,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif; }
      #sxSecretsNotice .sxn-card { position:relative; width:100%; max-width:760px; max-height:92vh; overflow:hidden; display:grid; grid-template-columns:1fr 1fr; background:#0b0a12; border:1px solid rgba(155,66,245,.45); border-radius:22px; box-shadow:0 30px 80px rgba(155,66,245,.25); color:#f6f1ff; }
      #sxSecretsNotice .sxn-info { padding:28px 26px 22px; display:flex; flex-direction:column; min-width:0; }
      #sxSecretsNotice .sxn-media { position:relative; min-height:100%; background:#0b0a12; overflow:hidden; }
      #sxSecretsNotice .sxn-media img, #sxSecretsNotice .sxn-media video { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; display:block; }
      #sxSecretsNotice .sxn-media:after { content:''; position:absolute; inset:0; pointer-events:none; background:linear-gradient(90deg,rgba(11,10,18,.55) 0%,rgba(11,10,18,0) 35%); }
      #sxSecretsNotice .sxn-badge { align-self:flex-start; padding:6px 12px; border-radius:999px; background:linear-gradient(90deg,#9c42f5,#ff00aa); font-size:11px; font-weight:800; letter-spacing:.08em; text-transform:uppercase; color:#fff; margin-bottom:14px; }
      #sxSecretsNotice .sxn-x { position:absolute; top:12px; right:12px; z-index:3; width:34px; height:34px; border-radius:50%; border:0; background:rgba(11,10,18,.7); color:#fff; font-size:20px; line-height:1; cursor:pointer; }
      #sxSecretsNotice .sxn-logo { height:60px; width:auto; display:block; margin:0 0 14px; filter:drop-shadow(0 2px 10px rgba(255,0,170,.35)); }
      #sxSecretsNotice h2 { margin:0 0 10px; font-size:24px; font-weight:800; line-height:1.15; color:#fff; }
      #sxSecretsNotice h2 span { background:linear-gradient(90deg,#b98aff,#ff00aa); -webkit-background-clip:text; background-clip:text; color:transparent; }
      #sxSecretsNotice .sxn-lead { margin:0 0 16px; font-size:14px; line-height:1.55; color:#cfcadd; }
      #sxSecretsNotice .sxn-price { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:14px 14px; min-width:0; border-radius:16px; background:#181028; border:1px solid rgba(185,138,255,.3); margin-bottom:16px; }
      #sxSecretsNotice .sxn-price-name { font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:.06em; color:#d9c6ff; }
      #sxSecretsNotice .sxn-price-main { font-size:24px; font-weight:800; color:#fff; line-height:1.1; }
      #sxSecretsNotice .sxn-price-main s { font-size:15px; font-weight:600; color:#a8a3b4; margin-right:6px; }
      #sxSecretsNotice .sxn-off { flex-shrink:0; padding:10px 16px; border-radius:14px; background:#ff00aa; color:#fff; font-size:18px; font-weight:800; box-shadow:0 8px 22px rgba(255,0,170,.35); }
      #sxSecretsNotice .sxn-price-tag { flex-shrink:0; padding:8px 12px; border-radius:12px; background:#ff00aa; color:#fff; font-size:12px; font-weight:800; text-align:center; line-height:1.3; }
      #sxSecretsNotice ul { list-style:none; margin:0 0 18px; padding:0; display:grid; gap:9px; }
      #sxSecretsNotice li { display:flex; gap:8px; font-size:13px; line-height:1.35; color:#f6f1ff; }
      #sxSecretsNotice li:before { content:'✓'; flex-shrink:0; width:20px; height:20px; border-radius:50%; background:rgba(255,0,170,.18); color:#ff00aa; font-weight:800; font-size:12px; display:flex; align-items:center; justify-content:center; }
      #sxSecretsNotice .sxn-cta { display:block; width:100%; padding:15px 18px; border-radius:14px; background:linear-gradient(90deg,#9c42f5,#ff00aa); color:#fff; font-size:16px; font-weight:800; text-align:center; text-decoration:none; box-shadow:0 12px 30px rgba(255,0,170,.35); }
      #sxSecretsNotice .sxn-later { display:block; width:100%; margin-top:6px; padding:10px; border:0; background:none; color:#a8a3b4; font-size:14px; font-weight:600; cursor:pointer; }
      #sxSecretsNotice .sxn-fine { margin:auto 0 0; padding-top:10px; font-size:11px; line-height:1.5; color:#8f8aa0; text-align:center; }
      @media (max-width:640px) {
        #sxSecretsNotice { align-items:flex-end; padding:0; }
        #sxSecretsNotice .sxn-card { grid-template-columns:1fr; max-width:100%; max-height:94vh; border-radius:22px 22px 0 0; overflow:auto; }
        #sxSecretsNotice .sxn-media { order:-1; height:200px; min-height:0; }
        #sxSecretsNotice .sxn-media:after { background:linear-gradient(180deg,rgba(11,10,18,0) 60%,#0b0a12 100%); }
        #sxSecretsNotice .sxn-info { padding:18px 18px 20px; }
        #sxSecretsNotice h2 { font-size:19px; }
        #sxSecretsNotice .sxn-price-main { font-size:24px; }
        #sxSecretsNotice .sxn-logo { height:48px; }
      }`;
    if (!document.getElementById('sxSecretsNoticeCss')) document.head.appendChild(st);
    o = document.createElement('div');
    o.id = 'sxSecretsNotice';
    o.setAttribute('role', 'dialog');
    o.setAttribute('aria-modal', 'true');
    o.setAttribute('aria-labelledby', 'sxnTitle');
    o.innerHTML =
      '<div class="sxn-card">' +
        '<button type="button" class="sxn-x" data-sxn-close aria-label="Close">×</button>' +
        '<div class="sxn-info">' +
          
          '<img class="sxn-logo" src="/images/secrets/selira-by-secrets-logo.svg" alt="Selira by Secrets">' +
          (opts.titleHtml ? '<h2 id="sxnTitle">' + opts.titleHtml + '</h2>' : '<h2 id="sxnTitle">' + sxText('titleA') + ' <span>' + sxText('titleB') + '</span></h2>') +
          (opts.leadHtml ? '<p class="sxn-lead">' + opts.leadHtml + '</p>' : '<p class="sxn-lead">' + sxText('leadA') + ' <strong style="color:#ff00aa;font-weight:800;font-size:15px;">' + sxText('leadB') + '</strong> ' + sxText('leadC') + '</p>') +
          (opts.noPrice ? '' : ('<div class="sxn-price">' +
            '<div><div class="sxn-price-name">Secrets Premium</div><div class="sxn-price-main"><s>$39.99</s>$19.99<span style="font-size:14px;font-weight:600;color:#cfcadd;">' + sxText('perMonth') + '</span></div></div>' +
            '<span class="sxn-off">' + sxText('off') + '</span>' +
            
          '</div>')) +
          '<ul>' +
            '<li>' + sxText('b1') + '</li>' +
            '<li>' + sxText('b2') + '</li>' +
            '<li>' + sxText('b3') + '</li>' +
            '<li>' + sxText('b4') + '</li>' +
          '</ul>' +
          '<a class="sxn-cta" href="' + (opts.href ? escA(opts.href) : 'https://www.secrets.ai/?fpr=bnx&amp;fp_sid=' + encodeURIComponent(sub || 'gate')) + '" rel="sponsored noopener"' + (opts.href ? '' : ' target="_blank"') + '>' + sxText('cta') + '</a>' +
          (opts.countdown ? '<p class="sxn-count" data-sxn-count style="margin:8px 0 0;font-size:12px;color:#a8a3b4;text-align:center;"></p>' : '') +
          '<button type="button" class="sxn-later" data-sxn-close>' + (opts.laterLabel || sxText('later')) + '</button>' +
          '<p class="sxn-fine">' + sxText('fine') + '</p>' +
        '</div>' +
        '<div class="sxn-media">' + (opts.video ? '<video src="' + escA(opts.video) + '" poster="' + escA(opts.poster || '') + '" autoplay muted loop playsinline preload="auto"></video>' : '<img src="/secrets-media/0efa2743-3fb0-4026-894e-bc54f27aeb59/card.webp" alt="Bella, a Secrets companion" loading="eager" decoding="async">') + '</div>' +
      '</div>';
    document.body.appendChild(o);
    let timer = null;
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
    o.addEventListener('click', (e) => { if (e.target === o || e.target.closest('[data-sxn-close]')) { stop(); if (opts.custom) o.remove(); else o.style.display = 'none'; if (typeof opts.onClose === 'function') opts.onClose(); } });
    if (opts.countdown && opts.href) {
      let secs = opts.countdown; const cnt = o.querySelector('[data-sxn-count]');
      const tick = () => { if (cnt) cnt.textContent = 'Taking you to Secrets in ' + secs + '…'; if (secs <= 0) { stop(); window.location.href = opts.href; return; } secs--; };
      tick(); timer = setInterval(tick, 1000);
    }
  }
  o.style.display = 'flex';
}

  window.sxShowSecretsNotice = sxShowSecretsNotice;
  window.sxBlockPurchase = function (sub) {
    if (!(localStorage.getItem('user') || localStorage.getItem('user_email'))) return false;
    sxShowSecretsNotice(sub || 'purchase-block');
    return true;
  };

  // Ask the server; show the notice once per session (sessionStorage) so it never nags twice.
  window.sxGateCheck = async function (email, placement) {
    try {
      const sa = window.seliraAuth;
      const sess = sa && sa.supabase ? (await sa.supabase.auth.getSession()).data.session : null;
      const token = sess && sess.access_token;
      if (!email || !token || sessionStorage.getItem("sx_gate_shown")) return;
      const r = await fetch("/.netlify/functions/selira-sx-gate", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify({ email: String(email).toLowerCase() }),
      });
      if (!r.ok) return;
      const j = await r.json();
      if (j && j.show) { sessionStorage.setItem("sx_gate_shown", "1"); sxShowSecretsNotice("gate-" + (placement || "chat")); }
    } catch (e) { /* the gate never blocks the product */ }
  };

  // Before an image request: signed-in free users see the notice on EVERY request. The request carries on
  // when they close it ("Not now", the x, or a click outside); "Continue to Secrets" takes them away instead.
  // Free users have 4 credits, so that is at most a few popups. Logged-out visitors and paid members resolve
  // false straight away, so the signup modal / normal flow stays as it is.
  // Resolves true only when the request must stop (never today); callers keep the same contract.
  window.sxPreImageGate = async function () {
    try {
      const user = window.getCurrentUser ? window.getCurrentUser() : null;
      const email = user && user.email;
      const sa = window.seliraAuth;
      const sess = sa && sa.supabase ? (await sa.supabase.auth.getSession()).data.session : null;
      const token = sess && sess.access_token;
      if (!email || !token) return false;
      const r = await fetch("/.netlify/functions/selira-sx-gate", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify({ email: String(email).toLowerCase(), intent: "image" }),
      });
      if (!r.ok) return false;
      const d = await r.json();
      if (!(d && d.show)) return false;
      return await new Promise(function (resolve) {
        sxShowSecretsNotice("gate-image-pre", { custom: true, onClose: function () { resolve(false); } });
      });
    } catch (e) { return false; }
  };
})();
