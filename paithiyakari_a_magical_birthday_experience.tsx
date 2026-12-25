import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  type FormEvent as ReactFormEvent,
  type TouchEvent as ReactTouchEvent,
} from 'react';
import {
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Lock,
  BookOpen,
} from 'lucide-react';

// ============================================================================
// 1. TARGET TIMESTAMP (11:55 PM IST — 25 December 2026)
// ============================================================================
const TARGET_IST_MS = new Date('2026-12-25T23:55:00+05:30').getTime();

// ============================================================================
// 2. VERBATIM PERSONAL LETTER SPLIT INTO READABLE PAGES
// ============================================================================
const LETTER_PAGES = [
  {
    id: 1,
    heading: 'Oii Paithiyakari..💗 !!!',
    subheading: 'Happy Birthday 🥳 !!!',
    body: `Yannada intha time la wish pandrane nu ninaikkuriya, i think nee atha intha web page oda starting la yea therinjurukum nu ninaikuran 😅. Illanum paravala soldran, yallarum avanga birth aana antha day vantha udanea than wish pannuvanga. But yanaku apdi panna thonala 😅,`,
  },
  {
    id: 2,
    body: `Yen na, nee intha world ku yappo vanthiyo antha time than unnodra birthday and time that is`,
    highlight: '11:55 PM',
    after: `Athunalathan nan exact ah intha time ku wish pannan,
Nee ninachuruka maata irunthalum yanaku thonuchu athunala soldran,,, namma 12 maniku crct ah wish pannomea ivan wish yeh pannala nu ninaikatha... 😂.`,
  },
  {
    id: 3,
    body: `Nan intha time la than wish pannanum nu romba naalaiku munnadiyea fix pannitan.
I think nee itha expect pannirka maata 😅.
Nee expect pannathu yanna na,
25th 12'o clock or 26th 12'o clock.
Nee Innaiku yen kovama irunthanu yanaku therila may be nan yesterday msg seen pannama ponathukunaa sorry 😅. Nan Venum ne than ponan, you know the reason for that.`,
  },
  {
    id: 4,
    body: `Yanaku unkitta sollanum nu irukkurathu lam avlo illa,
First thankyouuuu for coming into my life, ne vanthathuku aprm than nan normal ah irunthan and happy ah feel aana. Athu unakum theriyum irunthalum soldran 😂.`,
  },
  {
    id: 5,
    body: `Yanaku unna romba romba pudikum ❤️‍🩹, ithuvaraikum nan yantha oru ponnu koodayum ipdi pesi irunthathu illa...`,
    highlight: "You're my favourite person, lovable soul 🤌🏻",
    after: `bestest friend ❤️‍🩹, aprm yanaku pudicha paithiyakari 😹.`,
  },
  {
    id: 6,
    body: `Ithalam nan call panni sollirpananu ketta may be not 😂. Intha mathiri than convey panna mudunchathu. Yanaku ithalam unkita apdiya call pesito illa msg la sollanum nu than irukku. But yanna pandrathu, annaiku nadantha issue la intha time ku apdi panna mudiyathu athan inthamathiri website onnu ready pannan.`,
  },
  {
    id: 7,
    body: `Yanaku un birthday day ku romba naal munnadiyea yathavathu buy panni send pannanum thonuchu but yanna pandrathu leave time la yannda earnings illa,
Athunala intern stiphend vanthathuku aprm definitely oru gift pack un v2 ku varum okayyy 😂.`,
  },
  {
    id: 8,
    body: `Yannoda wish lam, nee happy ah irukkanum, theva illathatha ninachu feel pannitu mind ah confuse pannitu irukkatha. Nan itha more time sollirukan again soldran 😂.
Aprm mukkiyamana vishiyam yanna na,
Olunga saptu tholadi mental, nalla sapdu udamba Olunga paathuko okayy 😁.
Nee pota story ku reply pannanum nu ninacha yannadi ivlo lean aagita nu, apdi pesalam nu vantha nee kovama iruntha 😂, athan aprm varalam nu vitutan...`,
  },
  {
    id: 9,
    body: `Aprm nee future ah ninachu lam feel pannatha, i believe you will be success in your life. I know that...`,
    highlight: "Whatever will happen, I don't want leave you in my life.",
    after: `Ippo varaikum unna mathiri nan yaarkittayum pesunathu illa pesa porathum illa...
Nee solluva,
Niraya per life la varalam pogalam nu,
But, yavlo per vanthalum unna mathiri yaarum irukka mudiyathu.
Unexpected ah vanthu ipo heart close person ah irukkurathulam varam 🙏🏻.`,
  },
  {
    id: 10,
    body: `Nee yatha pathiyum feel pannatha, yappayavathu sad ah feel panna, lonely ah irukka apdinu nee feel panna na,`,
    highlight: 'Remember that, Im with you.',
    after: `Nee yappo venalum, yanaku call panni pesu nan busy ah irukkanu nee yappavum think panna koodathu.
Are you understood 🙄!!!!
Once Again Happy Birthday dii paithiyakari 💗🫶🏻🤌🏻.
Happy ah iru, nalla sapdu, strong ah iru, theva illatha yathukum feel pannatha 😂.
And Innaiku unga jesus kum birthday la 😂, avarukum wish pannatha solliru 😂.`,
  },
];

// ============================================================================
// 3. 105+ GENUINE MULTILINGUAL BIRTHDAY WISHES
// ============================================================================
const BIRTHDAY_LANGUAGES = [
  { code: 'ta', name: 'Tamil', greeting: 'இனிய பிறந்தநாள் வாழ்த்துகள் பைத்தியக்காரி 💗' },
  { code: 'ml', name: 'Malayalam', greeting: 'ജന്മദിനാശംസകൾ 💗' },
  { code: 'en', name: 'English', greeting: 'Happy Birthday Paithiyakari 💗' },
  { code: 'hi', name: 'Hindi', greeting: 'जन्मदिन मुबारक हो 💗' },
  { code: 'te', name: 'Telugu', greeting: 'పుట్టినరోజు శుభాకాంక్షలు, పైత్యకారి! 💗' },
  { code: 'kn', name: 'Kannada', greeting: 'ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು 💗' },
  { code: 'bn', name: 'Bengali', greeting: 'শুভ জন্মদিন 💗' },
  { code: 'mr', name: 'Marathi', greeting: 'वाढदिवसाच्या शुभेच्छा 💗' },
  { code: 'gu', name: 'Gujarati', greeting: 'જન્મદિવસની શુભેચ્છાઓ 💗' },
  { code: 'pa', name: 'Punjabi', greeting: 'ਜਨਮਦਿਨ ਮੁਬਾਰਕ 💗' },
  { code: 'ur', name: 'Urdu', greeting: 'سالگرہ مبارک ہو 💗' },
  { code: 'or', name: 'Odia', greeting: 'ଜନ୍ମଦିନର ଶୁଭେଚ୍ଛା 💗' },
  { code: 'as', name: 'Assamese', greeting: 'জন্মদিনৰ শুভেচ্ছা 💗' },
  { code: 'ne', name: 'Nepali', greeting: 'जन्मदिनको शुभकामना 💗' },
  { code: 'si', name: 'Sinhala', greeting: 'සුභ උපන්දිනයක් 💗' },
  { code: 'fr', name: 'French', greeting: 'Joyeux anniversaire 💗' },
  { code: 'es', name: 'Spanish', greeting: 'Feliz cumpleaños 💗' },
  { code: 'de', name: 'German', greeting: 'Alles Gute zum Geburtstag 💗' },
  { code: 'it', name: 'Italian', greeting: 'Buon compleanno 💗' },
  { code: 'pt', name: 'Portuguese', greeting: 'Feliz aniversário 💗' },
  { code: 'nl', name: 'Dutch', greeting: 'Gelukkige verjaardag 💗' },
  { code: 'ru', name: 'Russian', greeting: 'С днём рождения 💗' },
  { code: 'ja', name: 'Japanese', greeting: 'お誕生日おめでとう 💗' },
  { code: 'ko', name: 'Korean', greeting: '생일 축하해 💗' },
  { code: 'zh', name: 'Chinese', greeting: '生日快乐 💗' },
  { code: 'ar', name: 'Arabic', greeting: 'عيد ميلاد سعيد 💗' },
  { code: 'tr', name: 'Turkish', greeting: 'Doğum günün kutlu olsun 💗' },
  { code: 'vi', name: 'Vietnamese', greeting: 'Chúc mừng sinh nhật 💗' },
  { code: 'th', name: 'Thai', greeting: 'สุขสันต์วันเกิด 💗' },
  { code: 'id', name: 'Indonesian', greeting: 'Selamat ulang tahun 💗' },
  { code: 'ms', name: 'Malay', greeting: 'Selamat hari lahir 💗' },
  { code: 'tl', name: 'Filipino', greeting: 'Maligayang kaarawan 💗' },
  { code: 'fa', name: 'Persian', greeting: 'تولدت مبارک 💗' },
  { code: 'he', name: 'Hebrew', greeting: 'יום הולדת שמח 💗' },
  { code: 'el', name: 'Greek', greeting: 'Χρόνια πολλά 💗' },
  { code: 'pl', name: 'Polish', greeting: 'Wszystkiego najlepszego 💗' },
  { code: 'uk', name: 'Ukrainian', greeting: 'З днем народження 💗' },
  { code: 'cs', name: 'Czech', greeting: 'Všechno nejlepší 💗' },
  { code: 'sk', name: 'Slovak', greeting: 'Všetko najlepšie 💗' },
  { code: 'hu', name: 'Hungarian', greeting: 'Boldog születésnapot 💗' },
  { code: 'ro', name: 'Romanian', greeting: 'La mulți ani 💗' },
  { code: 'bg', name: 'Bulgarian', greeting: 'Честит рожден ден 💗' },
  { code: 'hr', name: 'Croatian', greeting: 'Sretan rođendan 💗' },
  { code: 'sr', name: 'Serbian', greeting: 'Срећан рођендан 💗' },
  { code: 'sl', name: 'Slovenian', greeting: 'Vse najboljše 💗' },
  { code: 'sv', name: 'Swedish', greeting: 'Grattis på födelsedagen 💗' },
  { code: 'da', name: 'Danish', greeting: 'Tillykke med fødselsdagen 💗' },
  { code: 'no', name: 'Norwegian', greeting: 'Gratulerer med dagen 💗' },
  { code: 'fi', name: 'Finnish', greeting: 'Hyvää syntymäpäivää 💗' },
  { code: 'is', name: 'Icelandic', greeting: 'Til hamingju með afmælið 💗' },
  { code: 'ga', name: 'Irish', greeting: 'Lá breithe sona duit 💗' },
  { code: 'cy', name: 'Welsh', greeting: 'Pen-blwydd hapus 💗' },
  { code: 'gd', name: 'Scottish Gaelic', greeting: 'Co-là breith sona dhut 💗' },
  { code: 'eu', name: 'Basque', greeting: 'Zorionak 💗' },
  { code: 'ca', name: 'Catalan', greeting: 'Feliç aniversari 💗' },
  { code: 'gl', name: 'Galician', greeting: 'Feliz aniversario 💗' },
  { code: 'mt', name: 'Maltese', greeting: 'Għeluq sninek it-tajjeb 💗' },
  { code: 'sq', name: 'Albanian', greeting: 'Gëzuar ditëlindjen 💗' },
  { code: 'mk', name: 'Macedonian', greeting: 'Среќен роденден 💗' },
  { code: 'bs', name: 'Bosnian', greeting: 'Sretan rođendan 💗' },
  { code: 'et', name: 'Estonian', greeting: 'Palju õnne sünnipäevaks 💗' },
  { code: 'lv', name: 'Latvian', greeting: 'Daudz laimes dzimšanas dienā 💗' },
  { code: 'lt', name: 'Lithuanian', greeting: 'Su gimtadieniu 💗' },
  { code: 'be', name: 'Belarusian', greeting: 'З днём нараджэння 💗' },
  { code: 'ka', name: 'Georgian', greeting: 'გილოცავ დაბადების დღეს 💗' },
  { code: 'hy', name: 'Armenian', greeting: 'Ծնունդդ շնորհավոր 💗' },
  { code: 'az', name: 'Azerbaijani', greeting: 'Ad günün mübarək 💗' },
  { code: 'kk', name: 'Kazakh', greeting: 'Туған күніңмен 💗' },
  { code: 'uz', name: 'Uzbek', greeting: 'Tug‘ilgan kuning bilan 💗' },
  { code: 'ky', name: 'Kyrgyz', greeting: 'Туулган күнүң менен 💗' },
  { code: 'tg', name: 'Tajik', greeting: 'Зодрӯз муборак 💗' },
  { code: 'tk', name: 'Turkmen', greeting: 'Doglan günüň gutly bolsun 💗' },
  { code: 'mn', name: 'Mongolian', greeting: 'Төрсөн өдрийн мэнд 💗' },
  { code: 'my', name: 'Burmese', greeting: 'ပျော်ရွှင်ဖွယ် မွေးနေ့ 💗' },
  { code: 'km', name: 'Khmer', greeting: 'រីករាយថ្ងៃកំណើត 💗' },
  { code: 'lo', name: 'Lao', greeting: 'ສຸກສັນວັນເກີດ 💗' },
  { code: 'sw', name: 'Swahili', greeting: 'Heri ya siku ya kuzaliwa 💗' },
  { code: 'am', name: 'Amharic', greeting: 'መልካም ልደት 💗' },
  { code: 'ha', name: 'Hausa', greeting: 'Barka da ranar haihuwa 💗' },
  { code: 'yo', name: 'Yoruba', greeting: 'E ku ojo ibi 💗' },
  { code: 'ig', name: 'Igbo', greeting: 'Ezi ncheta ọmụmụ 💗' },
  { code: 'zu', name: 'Zulu', greeting: 'Usuku lokuzalwa olumnandi 💗' },
  { code: 'xh', name: 'Xhosa', greeting: 'Usuku lokuzalwa oluhle 💗' },
  { code: 'af', name: 'Afrikaans', greeting: 'Veels geluk met jou verjaarsdag 💗' },
  { code: 'so', name: 'Somali', greeting: 'Dhalasho wacan 💗' },
  { code: 'mg', name: 'Malagasy', greeting: 'Tratry ny tsingerintaona 💗' },
  { code: 'rw', name: 'Kinyarwanda', greeting: 'Isabukuru nziza 💗' },
  { code: 'sn', name: 'Shona', greeting: 'Makorokoto ezuva rekuzvarwa 💗' },
  { code: 'ny', name: 'Chichewa', greeting: 'Tsiku lokondwerera lobadwa 💗' },
  { code: 'st', name: 'Sesotho', greeting: 'Letsatsi le monate la tsoalo 💗' },
  { code: 'haw', name: 'Hawaiian', greeting: 'Hauʻoli lā hānau 💗' },
  { code: 'mi', name: 'Maori', greeting: 'Rā whānau ki a koe 💗' },
  { code: 'sm', name: 'Samoan', greeting: 'Manuia lou aso fanau 💗' },
  { code: 'eo', name: 'Esperanto', greeting: 'Feliĉan naskiĝtagon 💗' },
  { code: 'la', name: 'Latin', greeting: 'Felix dies natalis 💗' },
  { code: 'yi', name: 'Yiddish', greeting: 'אַ גוטן געבורטסטאָג 💗' },
  { code: 'lb', name: 'Luxembourgish', greeting: 'Alles Guddes fir de Gebuertsdag 💗' },
  { code: 'fy', name: 'Frisian', greeting: 'Lokwinske mei dyn jierdei 💗' },
  { code: 'co', name: 'Corsican', greeting: 'Bon anniversariu 💗' },
  { code: 'br', name: 'Breton', greeting: 'Deiz-ha-bloaz laouen 💗' },
  { code: 'fo', name: 'Faroese', greeting: 'Tillukku við føðingardegnum 💗' },
  { code: 'kl', name: 'Greenlandic', greeting: 'Inuuinni pilluarit 💗' },
  { code: 'qu', name: 'Quechua', greeting: 'Allin punchaw 💗' },
  { code: 'gn', name: 'Guarani', greeting: 'Vy’apavẽ ne arambotýre 💗' },
  { code: 'jv', name: 'Javanese', greeting: 'Sugeng tanggap warsa 💗' },
  { code: 'su', name: 'Sundanese', greeting: 'Wilujeng tepang taun 💗' },
  { code: 'ceb', name: 'Cebuano', greeting: 'Malipayong adlawng natawhan 💗' },
];

// ============================================================================
// 4. NIGHT SKY, FLOATING HEARTS & HEART-SHAPED FIREWORKS CANVAS
// ============================================================================
function NightSkyCanvas({ celebrate }: { celebrate: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const stars = Array.from({ length: 110 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.4,
      a: Math.random(),
      da: (Math.random() * 0.015 + 0.004) * (Math.random() > 0.5 ? 1 : -1),
    }));

    const hearts = Array.from({ length: 16 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 12 + 8,
      speed: Math.random() * 0.55 + 0.25,
      drift: Math.random() * 0.5 - 0.25,
      alpha: Math.random() * 0.4 + 0.15,
    }));

    const rockets: Array<{
      x: number;
      y: number;
      targetY: number;
      vy: number;
      color: string;
    }> = [];
    const sparks: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      decay: number;
      color: string;
      size: number;
    }> = [];
    const palette = ['#ff5ca8', '#c084fc', '#fde047', '#f472b6', '#ffffff'];

    const spawnHeartBurst = (cx: number, cy: number) => {
      const color = palette[Math.floor(Math.random() * palette.length)];
      const count = 48;
      for (let i = 0; i < count; i++) {
        const t = (Math.PI * 2 * i) / count;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const speed = 0.18 + Math.random() * 0.08;
        sparks.push({
          x: cx,
          y: cy,
          vx: hx * speed,
          vy: hy * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.008,
          color,
          size: 2 + Math.random() * 1.8,
        });
      }
    };

    const drawMiniHeart = (x: number, y: number, s: number, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#ff7eb6';
      ctx.beginPath();
      ctx.moveTo(x, y + s * 0.3);
      ctx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
      ctx.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.85, x, y + s);
      ctx.bezierCurveTo(x, y + s * 0.85, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3);
      ctx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
      ctx.fill();
      ctx.restore();
    };

    let frame = 0;
    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      // Night sky radial gradient
      const bg = ctx.createRadialGradient(width * 0.8, height * 0.15, 20, width * 0.5, height * 0.5, Math.max(width, height));
      bg.addColorStop(0, '#2a124c');
      bg.addColorStop(0.45, '#120624');
      bg.addColorStop(1, '#070211');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Glowing Moon
      const mx = width * 0.82;
      const my = height * 0.16;
      const moonGlow = ctx.createRadialGradient(mx, my, 12, mx, my, 110);
      moonGlow.addColorStop(0, 'rgba(255, 244, 214, 0.95)');
      moonGlow.addColorStop(0.35, 'rgba(255, 224, 178, 0.35)');
      moonGlow.addColorStop(1, 'rgba(255, 224, 178, 0)');
      ctx.fillStyle = moonGlow;
      ctx.beginPath();
      ctx.arc(mx, my, 110, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fff6dc';
      ctx.beginPath();
      ctx.arc(mx, my, 32, 0, Math.PI * 2);
      ctx.fill();

      // Twinkling stars
      for (const s of stars) {
        s.a += s.da;
        if (s.a <= 0.15 || s.a >= 1) s.da *= -1;
        ctx.fillStyle = 'rgba(255,255,255,' + s.a.toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Floating pink hearts
      for (const h of hearts) {
        h.y -= h.speed;
        h.x += h.drift;
        if (h.y < -30) {
          h.y = height + 20;
          h.x = Math.random() * width;
        }
        drawMiniHeart(h.x, h.y, h.size, h.alpha);
      }

      // Heart-shaped fireworks when celebrating
      if (celebrate && frame % 42 === 0) {
        rockets.push({
          x: width * (0.18 + Math.random() * 0.64),
          y: height,
          targetY: height * (0.18 + Math.random() * 0.34),
          vy: -(6.5 + Math.random() * 2.5),
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.6, 0, Math.PI * 2);
        ctx.fill();
        if (r.y <= r.targetY) {
          spawnHeartBurst(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [celebrate]);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 w-full h-full pointer-events-none" />;
}

// ============================================================================
// 5. IMMERSIVE 3D MULTILINGUAL UNIVERSE BACKGROUND
// ============================================================================
function MultilingualUniverse3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false, px: 0, py: 0 });
  const smoothPointerRef = useRef({ x: 0, y: 0 });

  const particles = useMemo(() => {
    const colors = ['#ffd1e8', '#e9d5ff', '#fde68a', '#f9a8d4', '#c4b5fd', '#ffffff', '#fbcfe8'];
    return BIRTHDAY_LANGUAGES.map((lang, i) => {
      const seed1 = ((i * 73 + 17) % 100) / 100;
      const seed2 = ((i * 41 + 53) % 100) / 100;
      const depth = ((i * 29 + 11) % 100) / 100;
      return {
        ...lang,
        x: 5 + seed1 * 90,
        y: 5 + seed2 * 90,
        z: -320 + depth * 420,
        fontSize: 0.68 + depth * 0.85,
        opacity: 0.14 + depth * 0.36,
        color: colors[i % colors.length],
        rotY: ((i % 7) - 3) * 6,
        rotX: ((i % 5) - 2) * 4,
        driftAmpX: 14 + (i % 5) * 6,
        driftAmpY: 10 + (i % 4) * 5,
      };
    });
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const handleMouseMove = (e: MouseEvent) => {
      pointerRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
        active: true,
        px: e.clientX,
        py: e.clientY,
      };
    };
    const handleMouseLeave = () => {
      pointerRef.current.active = false;
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (!e.touches || !e.touches[0]) return;
      const touch = e.touches[0];
      pointerRef.current = {
        x: (touch.clientX / window.innerWidth - 0.5) * 2,
        y: (touch.clientY / window.innerHeight - 0.5) * 2,
        active: true,
        px: touch.clientX,
        py: touch.clientY,
      };
    };
    const handleTouchEnd = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    let rafId = 0;
    let t = 0;
    const itemNodes: NodeListOf<HTMLElement> | HTMLElement[] = containerRef.current
      ? containerRef.current.querySelectorAll<HTMLElement>('[data-lang-item]')
      : [];

    const tick = () => {
      t += 0.008;
      const targetX = pointerRef.current.active ? pointerRef.current.x : Math.sin(t * 0.6) * 0.35;
      const targetY = pointerRef.current.active ? pointerRef.current.y : Math.cos(t * 0.45) * 0.25;
      smoothPointerRef.current.x += (targetX - smoothPointerRef.current.x) * 0.05;
      smoothPointerRef.current.y += (targetY - smoothPointerRef.current.y) * 0.05;

      const spx = smoothPointerRef.current.x;
      const spy = smoothPointerRef.current.y;
      const cursorActive = pointerRef.current.active;
      const cpx = pointerRef.current.px || 0;
      const cpy = pointerRef.current.py || 0;

      if (containerRef.current) {
        containerRef.current.style.transform =
          'perspective(1100px) rotateY(' + spx * 4.5 + 'deg) rotateX(' + -spy * 3.5 + 'deg)';
      }

      itemNodes.forEach((node: HTMLElement, idx: number) => {
        const p = particles[idx];
        const depthFactor = (p.z + 320) / 420;
        let repulseX = 0;
        let repulseY = 0;

        if (cursorActive) {
          const baseX = (p.x / 100) * window.innerWidth;
          const baseY = (p.y / 100) * window.innerHeight;
          const dx = baseX - cpx;
          const dy = baseY - cpy;
          const dist = Math.hypot(dx, dy);
          const radius = 190;
          if (dist < radius && dist > 1) {
            const force = ((radius - dist) / radius) * (36 + depthFactor * 30);
            repulseX = (dx / dist) * force;
            repulseY = (dy / dist) * force;
          }
        }

        const parallaxX = -spx * (18 + depthFactor * 42);
        const parallaxY = -spy * (14 + depthFactor * 32);
        const waveX = Math.sin(t * 1.1 + idx) * p.driftAmpX * 0.35;
        const waveY = Math.cos(t * 0.9 + idx * 0.7) * p.driftAmpY * 0.35;

        node.style.transform =
          'translate3d(' +
          (parallaxX + repulseX + waveX) +
          'px, ' +
          (parallaxY + repulseY + waveY) +
          'px, ' +
          p.z +
          'px) rotateY(' +
          (p.rotY + spx * 10) +
          'deg) rotateX(' +
          (p.rotX - spy * 8) +
          'deg)';
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [particles]);

  return (
    <div className="fixed inset-0 z-[1] overflow-hidden pointer-events-none select-none" aria-hidden="true">
      <div
        ref={containerRef}
        className="relative w-full h-full will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {particles.map((p) => (
          <span
            key={p.code}
            data-lang-item
            className="universe-word absolute whitespace-nowrap font-medium will-change-transform"
            style={{
              left: p.x + '%',
              top: p.y + '%',
              fontSize: p.fontSize + 'rem',
              color: p.color,
              opacity: p.opacity,
              textShadow: '0 0 ' + (p.z > 0 ? 14 : 6) + 'px ' + p.color,
              transform:
                'translate3d(0,0,' + p.z + 'px) rotateY(' + p.rotY + 'deg) rotateX(' + p.rotX + 'deg)',
            }}
          >
            {p.greeting}
          </span>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 6. MAIN APPLICATION
// ============================================================================
export default function App() {
  const [screen, setScreen] = useState(1);

  // Screen 1: Strict Countdown State (ONLY unlocks at/after 11:55 PM IST — 25 Dec 2026)
  const [timeLeft, setTimeLeft] = useState(() => Math.max(0, TARGET_IST_MS - Date.now()));
  const isCelebrating = timeLeft <= 0;

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(Math.max(0, TARGET_IST_MS - Date.now()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Guard: ensure no subsequent screen can be accessed before countdown finishes
  useEffect(() => {
    if (!isCelebrating && screen !== 1) {
      setScreen(1);
    }
  }, [isCelebrating, screen]);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  // Screen 2: Four Interactive Gift Boxes
  const giftItems = [
    { id: 1, label: 'Gift 1', word: 'You', boxClass: 'gift-pink', ribbon: '#ffd166' },
    { id: 2, label: 'Gift 2', word: 'are', boxClass: 'gift-purple', ribbon: '#f9a8d4' },
    { id: 3, label: 'Gift 3', word: 'My favourite', boxClass: 'gift-gold', ribbon: '#c084fc' },
    { id: 4, label: 'Gift 4', word: 'Soul 💗', boxClass: 'gift-lavender', ribbon: '#ff5ca8' },
  ];
  const [openedGifts, setOpenedGifts] = useState<number[]>([]);
  const allGiftsOpened = openedGifts.length === giftItems.length;

  const handleOpenGift = (id: number) => {
    setOpenedGifts((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  // Screen 3: Mailbox & Password Gate
  const [mailboxStage, setMailboxStage] = useState('closed'); // 'closed' | 'opening' | 'password'
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  const handleMailboxClick = () => {
    if (mailboxStage !== 'closed') return;
    setMailboxStage('opening');
    setTimeout(() => {
      setMailboxStage('password');
    }, 900);
  };

  const handlePasswordSubmit = (e: ReactFormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (passwordInput.trim() === '1155') {
      setPasswordError('');
      setScreen(4);
      setBookOpened(false);
      setPageIndex(0);
    } else {
      setPasswordError('Oii Paithiyakari 😂 Wrong password! Try again.');
    }
  };

  // Screen 4: Vintage Letter Book State
  const [bookOpened, setBookOpened] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const touchStartX = useRef(0);

  const currentPage = LETTER_PAGES[pageIndex];
  const fullPageText = useMemo(() => {
    const parts = [];
    if (currentPage.heading) parts.push(currentPage.heading);
    if (currentPage.subheading) parts.push(currentPage.subheading);
    if (currentPage.body) parts.push(currentPage.body);
    if (currentPage.highlight) parts.push(currentPage.highlight);
    if (currentPage.after) parts.push(currentPage.after);
    return parts.join('\n');
  }, [currentPage]);

  useEffect(() => {
    if (screen !== 4 || !bookOpened) return undefined;
    setTypedCount(0);
    const interval = setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= fullPageText.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 3;
      });
    }, 18);
    return () => clearInterval(interval);
  }, [screen, bookOpened, pageIndex, fullPageText]);

  const turnPage = (dir: number) => {
    if (isFlipping) return;
    const next = pageIndex + dir;
    if (next < 0 || next >= LETTER_PAGES.length) return;
    setIsFlipping(true);
    setTimeout(() => {
      setPageIndex(next);
      setIsFlipping(false);
    }, 320);
  };

  const handleBookTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches && e.touches[0]) {
      touchStartX.current = e.touches[0].clientX;
    }
  };

  const handleBookTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (!e.changedTouches || !e.changedTouches[0]) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta < -50) turnPage(1);
    if (delta > 50) turnPage(-1);
  };

  const visibleSlice = fullPageText.slice(0, typedCount);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#090418] text-white font-poppins">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Cinzel+Decorative:wght@700;900&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Dancing+Script:wght@600;700&family=Great+Vibes&family=Patrick+Hand&family=Playfair+Display:ital,wght@0,600;0,700;1,500;1,600&family=Poppins:wght@300;400;500;600;700&display=swap');

        .font-cinzel { font-family: 'Cinzel Decorative', 'Playfair Display', serif; }
        .font-cormorant { font-family: 'Cormorant Garamond', serif; }
        .font-dancing { font-family: 'Dancing Script', cursive; }
        .font-hand { font-family: 'Caveat', 'Patrick Hand', cursive; }
        .font-playfair { font-family: 'Playfair Display', serif; }
        .font-poppins { font-family: 'Poppins', sans-serif; }

        .hero-birthday-sub {
          font-family: 'Cormorant Garamond', 'Playfair Display', serif;
          letter-spacing: 0.32em;
          color: #fde8ef;
          text-shadow: 0 0 18px rgba(255, 182, 217, 0.55), 0 2px 10px rgba(0, 0, 0, 0.5);
        }
        .hero-paithiyakari {
          font-family: 'Cinzel Decorative', 'Playfair Display', serif;
          font-weight: 700;
          font-size: clamp(2rem, 8.5vw, 5.8rem);
          line-height: 1.12;
          letter-spacing: 0.04em;
          background: linear-gradient(135deg, #ff7eb6 0%, #c084fc 45%, #fde047 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 0 18px rgba(255, 126, 182, 0.45)) drop-shadow(0 0 36px rgba(192, 132, 252, 0.32));
          word-break: break-word;
        }
        .combined-soul-sentence {
          font-family: 'Playfair Display', serif;
          font-style: italic;
          font-weight: 600;
          background: linear-gradient(135deg, #ffe0f0 0%, #f5c842 52%, #e879f9 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 0 16px rgba(245, 200, 66, 0.5)) drop-shadow(0 0 28px rgba(255, 105, 180, 0.45));
        }

        .glow-btn {
          background: linear-gradient(135deg, #ff99cc 0%, #fde047 100%);
          box-shadow: 0 0 24px rgba(255, 126, 182, 0.55), 0 8px 24px rgba(0, 0, 0, 0.35);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .glow-btn:hover {
          transform: translateY(-2px) scale(1.03);
          box-shadow: 0 0 32px rgba(253, 224, 71, 0.7), 0 12px 28px rgba(0, 0, 0, 0.45);
        }

        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-slide { animation: fadeSlide 0.7s ease forwards; }

        @keyframes bounceGift {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(-1.5deg); }
        }
        .animate-bounce-gift { animation: bounceGift 2.4s ease-in-out infinite; }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float-slow { animation: floatSlow 3.2s ease-in-out infinite; }

        @keyframes wordEmergeUp {
          0% { opacity: 0; visibility: hidden; transform: translate(-50%, 18px) scale(0.5); }
          35% { opacity: 1; visibility: visible; }
          100% { opacity: 1; visibility: visible; transform: translate(-50%, -62px) scale(1.08); }
        }

        .gift-stage { perspective: 900px; position: relative; }
        .gift-box-base {
          position: relative;
          width: 120px;
          height: 100px;
          border-radius: 12px;
          transform-style: preserve-3d;
          box-shadow: 0 18px 34px rgba(0,0,0,0.45), inset 0 2px 6px rgba(255,255,255,0.35);
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .gift-lid {
          position: absolute;
          top: -18px;
          left: -8px;
          width: 136px;
          height: 28px;
          border-radius: 8px;
          box-shadow: 0 6px 14px rgba(0,0,0,0.35);
          transition: transform 0.65s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.55s;
          transform-origin: center top;
          z-index: 3;
        }
        .gift-opened .gift-lid {
          transform: rotateX(118deg) translateY(-18px) translateZ(20px);
          opacity: 0.68;
        }
        .gift-hidden-word {
          position: absolute;
          left: 50%;
          top: 8px;
          transform: translate(-50%, 18px) scale(0.5);
          opacity: 0;
          visibility: hidden;
          white-space: nowrap;
          z-index: 5;
          pointer-events: none;
          text-shadow: 0 0 16px rgba(255, 105, 180, 0.9), 0 0 28px rgba(245, 200, 66, 0.75);
        }
        .gift-opened .gift-hidden-word {
          animation: wordEmergeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .gift-pink { background: linear-gradient(145deg, #ff7eb3, #ff2a85); }
        .gift-purple { background: linear-gradient(145deg, #c084fc, #7e22ce); }
        .gift-gold { background: linear-gradient(145deg, #fde047, #d97706); }
        .gift-lavender { background: linear-gradient(145deg, #ddd6fe, #8b5cf6); }

        .parchment-page {
          background: radial-gradient(circle at top left, #fbf2d9 0%, #f1dfb5 55%, #e3c894 100%);
          box-shadow: inset 0 0 42px rgba(101, 67, 33, 0.38), 0 24px 60px rgba(0, 0, 0, 0.55);
          color: #4a2e14;
          transition: transform 0.32s ease, opacity 0.32s ease;
        }
        .parchment-flip {
          transform: perspective(1200px) rotateY(-14deg) scale(0.98);
          opacity: 0.72;
        }
      `}</style>

      <NightSkyCanvas celebrate={isCelebrating || screen === 5} />
      <MultilingualUniverse3D />

      <main className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-4 py-12">
        {/* SCREEN 1: STRICT COUNTDOWN & CELEBRATION */}
        {screen === 1 && (
          <section className="w-full max-w-4xl text-center animate-fade-slide">
            {!isCelebrating ? (
              <>
                <h1 className="font-dancing text-3xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-purple-200 to-amber-200 leading-tight mb-10 drop-shadow-lg">
                  Someone special is waiting for a birthday surprise... 💗
                </h1>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-2xl mx-auto">
                  {[
                    { label: 'Days', value: String(days).padStart(2, '0') },
                    { label: 'Hours', value: String(hours).padStart(2, '0') },
                    { label: 'Minutes', value: String(minutes).padStart(2, '0') },
                    { label: 'Seconds', value: String(seconds).padStart(2, '0') },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-white/10 backdrop-blur-xl border border-pink-300/25 py-5 px-3 shadow-2xl"
                    >
                      <div className="font-playfair text-4xl sm:text-5xl font-bold text-amber-300 drop-shadow">
                        {item.value}
                      </div>
                      <div className="text-xs uppercase tracking-widest text-pink-200/80 mt-1">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="py-6 px-2">
                <div className="flex flex-col items-center">
                  <p className="hero-birthday-sub text-xl sm:text-3xl md:text-4xl uppercase mb-3">
                    HAPPY BIRTHDAY
                  </p>
                  <h1 className="hero-paithiyakari text-center">PAITHIYAKARI</h1>
                  <span className="mt-2 text-3xl sm:text-4xl drop-shadow-lg">💗</span>
                </div>

                <p className="mt-6 text-pink-100/90 text-sm sm:text-base max-w-lg mx-auto">
                  The clock struck <span className="text-amber-300 font-semibold">11:55 PM IST</span> — the exact magical moment you arrived in this world.
                </p>

                <button
                  onClick={() => setScreen(2)}
                  className="mt-10 glow-btn px-9 py-3.5 rounded-full text-base sm:text-lg font-semibold text-[#1a0b2e]"
                >
                  Go Next 👉🏻
                </button>
              </div>
            )}
          </section>
        )}

        {/* SCREEN 2: FOUR INTERACTIVE 3D GIFT BOXES */}
        {screen === 2 && (
          <section className="w-full max-w-4xl text-center animate-fade-slide">
            <h2 className="font-dancing text-4xl sm:text-5xl text-pink-200 mb-2">
              Four Little Gifts For You 🎁
            </h2>
            <p className="text-purple-200/85 text-sm sm:text-base mb-16">
              Tap each bouncing box to unwrap its hidden secret...
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-20 gap-x-6 justify-items-center max-w-3xl mx-auto">
              {giftItems.map((gift, idx) => {
                const isOpen = openedGifts.includes(gift.id);
                return (
                  <button
                    key={gift.id}
                    type="button"
                    onClick={() => handleOpenGift(gift.id)}
                    style={{ animationDelay: idx * 0.25 + 's' }}
                    className={
                      'gift-stage flex flex-col items-center focus:outline-none ' +
                      (isOpen ? '' : 'animate-bounce-gift')
                    }
                  >
                    <div
                      className={
                        'gift-box-base ' +
                        gift.boxClass +
                        ' ' +
                        (isOpen ? 'gift-opened' : 'hover:scale-105')
                      }
                    >
                      <div
                        className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 opacity-90 rounded-sm"
                        style={{ backgroundColor: gift.ribbon }}
                      />
                      <div
                        className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-4 opacity-75"
                        style={{ backgroundColor: gift.ribbon }}
                      />
                      <div className={'gift-lid ' + gift.boxClass}>
                        <div
                          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 opacity-90"
                          style={{ backgroundColor: gift.ribbon }}
                        />
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-xl drop-shadow">
                          🎀
                        </div>
                      </div>
                      <div className="gift-hidden-word">
                        <span className="font-playfair italic text-2xl sm:text-3xl font-bold text-white px-3 py-1 rounded-full bg-[#1a0b2e]/65 backdrop-blur-sm border border-pink-300/40">
                          {gift.word}
                        </span>
                      </div>
                    </div>
                    <span className="mt-4 text-xs text-purple-200/80">
                      {isOpen ? 'Opened ✨' : gift.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {allGiftsOpened && (
              <div className="mt-16 animate-fade-slide">
                <div className="inline-block rounded-3xl bg-white/10 backdrop-blur-xl border border-amber-300/40 px-8 py-6 shadow-2xl">
                  <p className="combined-soul-sentence text-3xl sm:text-5xl md:text-6xl leading-tight">
                    You are My favourite Soul 💗
                  </p>
                </div>
                <div className="mt-8">
                  <button
                    onClick={() => setScreen(3)}
                    className="glow-btn px-9 py-3.5 rounded-full text-base sm:text-lg font-semibold text-[#1a0b2e]"
                  >
                    Go Next 👉🏻
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {/* SCREEN 3: MAGICAL MAILBOX & PASSWORD GATE */}
        {screen === 3 && (
          <section className="w-full max-w-md text-center animate-fade-slide">
            {mailboxStage !== 'password' ? (
              <div className="flex flex-col items-center">
                <p className="font-dancing text-3xl sm:text-4xl text-pink-200 mb-8">
                  A little letter is waiting for you... 💌
                </p>
                <button
                  type="button"
                  onClick={handleMailboxClick}
                  className={
                    'relative p-8 rounded-3xl bg-[#f9e8d2]/95 border-4 border-[#d69fa8] shadow-2xl transition-transform duration-500 ' +
                    (mailboxStage === 'opening' ? 'scale-105 -translate-y-2' : 'animate-float-slow hover:scale-105')
                  }
                >
                  <div className="text-7xl sm:text-8xl select-none">
                    {mailboxStage === 'opening' ? '💌' : '📮'}
                  </div>
                  <div className="mt-3 text-sm font-medium text-[#6b3a47]">
                    {mailboxStage === 'opening' ? 'Opening your secret envelope...' : 'Tap the mailbox'}
                  </div>
                </button>
              </div>
            ) : (
              <form
                onSubmit={handlePasswordSubmit}
                className="rounded-3xl bg-[#fbf2d9]/95 text-[#4a2e14] p-8 shadow-2xl border-2 border-[#b88b5a]"
              >
                <div className="mx-auto mb-3 w-12 h-12 rounded-full bg-[#e6c79c] flex items-center justify-center">
                  <Lock className="w-5 h-5 text-[#5c3618]" />
                </div>
                <h3 className="font-playfair text-2xl font-bold mb-1">Secret Letter Lock</h3>
                <p className="text-sm text-[#7a512a] mb-6">Enter the special passcode to unlock the book</p>

                <div className="relative mb-4">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Enter passcode"
                    className="w-full rounded-xl border border-[#b88b5a] bg-[#fffaf0] px-4 py-3 pr-12 text-center text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-pink-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7a512a]"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                {passwordError && (
                  <p className="text-sm font-medium text-rose-600 mb-4">{passwordError}</p>
                )}

                <button
                  type="submit"
                  className="w-full glow-btn py-3 rounded-xl font-semibold text-[#1a0b2e]"
                >
                  Open Letter Book 📖
                </button>
              </form>
            )}
          </section>
        )}

        {/* SCREEN 4: VINTAGE LETTER BOOK */}
        {screen === 4 && (
          <section className="w-full max-w-2xl animate-fade-slide">
            {!bookOpened ? (
              <div className="flex flex-col items-center text-center">
                <button
                  type="button"
                  onClick={() => setBookOpened(true)}
                  className="w-64 sm:w-72 h-80 rounded-r-2xl rounded-l-md bg-gradient-to-br from-[#5a2f16] via-[#3f1f0e] to-[#261106] border-2 border-[#d4af37]/60 shadow-2xl flex flex-col items-center justify-center p-6 hover:scale-105 transition-transform"
                >
                  <BookOpen className="w-12 h-12 text-amber-300 mb-4" />
                  <h2 className="font-playfair text-2xl text-amber-200 font-bold">
                    For My Paithiyakari
                  </h2>
                  <p className="font-hand text-xl text-pink-200 mt-2">Tap to open the book</p>
                </button>
              </div>
            ) : (
              <div
                onTouchStart={handleBookTouchStart}
                onTouchEnd={handleBookTouchEnd}
                className={
                  'parchment-page relative rounded-2xl p-6 sm:p-10 min-h-[460px] flex flex-col justify-between ' +
                  (isFlipping ? 'parchment-flip' : '')
                }
              >
                <div>
                  <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#8c5f32] mb-4 border-b border-[#8c5f32]/25 pb-2">
                    <span>Page {pageIndex + 1} of {LETTER_PAGES.length}</span>
                    <span>With Affection 💗</span>
                  </div>

                  <div className="font-hand text-2xl sm:text-[1.7rem] leading-relaxed whitespace-pre-line">
                    {currentPage.heading && (
                      <div className="text-3xl sm:text-4xl font-bold text-[#7c1d3e] mb-1">
                        {visibleSlice.slice(0, currentPage.heading.length)}
                      </div>
                    )}
                    {currentPage.highlight ? (
                      <>
                        <span>{visibleSlice}</span>
                      </>
                    ) : (
                      <span>{visibleSlice}</span>
                    )}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#8c5f32]/25">
                  <p className="text-center font-hand text-lg sm:text-xl text-[#7c3f1c] mb-4">
                    Yannadi paakura 🙄, page ah swipe panni next page ku poo 😂
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={pageIndex === 0}
                      onClick={() => turnPage(-1)}
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#4a2e14] text-[#fbf2d9] text-sm disabled:opacity-35"
                    >
                      <ChevronLeft className="w-4 h-4" /> Prev
                    </button>

                    {pageIndex < LETTER_PAGES.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => turnPage(1)}
                        className="inline-flex items-center gap-1 px-5 py-2 rounded-full bg-[#7c1d3e] text-white text-sm"
                      >
                        Next <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setScreen(5)}
                        className="glow-btn px-6 py-2 rounded-full text-sm font-semibold text-[#1a0b2e]"
                      >
                        Final Surprise 👉🏻
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* SCREEN 5: FINALE */}
        {screen === 5 && (
          <section className="w-full max-w-4xl text-center animate-fade-slide">
            <h2 className="font-dancing text-4xl sm:text-6xl text-pink-200 mb-3">
              That's all, Paithiyakari... 💗
            </h2>
            <p className="font-playfair text-xl sm:text-2xl text-amber-200 mb-2">
              Once again, Happy Birthday!
            </p>
            <p className="text-purple-100/90 text-sm sm:text-base mb-8">
              Stay happy. Stay strong. Keep smiling.
            </p>

            <div className="inline-flex flex-wrap items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-pink-300/30 mb-8">
              <span className="text-sm sm:text-base font-medium text-amber-200">Tamil Nadu</span>
              <span className="text-3xl sm:text-4xl text-pink-300 font-bold">∞</span>
              <span className="text-sm sm:text-base font-medium text-pink-200">Kerala</span>
            </div>

            <div className="font-dancing text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-amber-200 to-purple-200 font-bold mb-6">
              You are my favourite Soul 💗
            </div>

            <button
              type="button"
              onClick={() => {
                setScreen(1);
                setOpenedGifts([]);
                setMailboxStage('closed');
                setPasswordInput('');
                setBookOpened(false);
                setPageIndex(0);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-pink-300/35 px-6 py-2.5 text-sm text-pink-100 backdrop-blur-md transition"
            >
              <RotateCcw className="w-4 h-4" />
              Replay Experience
            </button>
          </section>
        )}
      </main>
    </div>
  );
}