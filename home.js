
/* ===== Language state (default: English) + English data ===== */
var LANG = "en";
var EN_NOTE = "";
var TIME_EN = {"3 min parhai":"3 min read","4 min parhai":"4 min read","5 min parhai":"5 min read","6 min parhai":"6 min read"};
var ALT_EN = {cricket:"Cricket match and crowd in a stadium",psl:"PSL match — cricket stadium",football:"Large football stadium",hockey:"Field hockey match",tennis:"Tennis player serving",badminton:"Player on a badminton court",kabaddi:"Traditional sport and wrestlers",boxing:"Boxing and MMA training",athletics:"Race on an athletics track"};
var TICKER_EN = [
  "<b>CRICKET</b> • Pakistan 434-9 declared, Sri Lanka 114-3 — Day 2 stumps, Rawalpindi",
  "<b>FOOTBALL</b> • <span class='live'>REPORTS</span> Carrick's future decided today? Monaco meeting, Pochettino favourite — keeping him also an option",
  "<b>U19 ASIA CUP</b> • Pakistan U19 beat Nepal U19 by 101 runs",
  "<b>TEST CRICKET</b> • Day 3 resumes tomorrow, 9:30 AM PKT — Rawalpindi",
  "<b>PREMIER LEAGUE</b> • United 18th after one win in 10 games (reports)",
  "<b>CRICKET</b> • 2nd Test 17-21 Nov, Rawalpindi — World Test Championship 2025-27"
];
var TICKER_UR = [
  "<b>کرکٹ</b> • پاکستان 434-9 ڈیکلیئر، سری لنکا 114-3 — دوسرا دن، راولپنڈی",
  "<b>فٹ بال</b> • <span class='live'>رپورٹس</span> کیریک کا فیصلہ آج؟ موناکو میٹنگ، پوچیٹینو فیورٹ — انہیں رکھنا بھی آپشن ہے",
  "<b>انڈر 19 ایشیا کپ</b> • پاکستان انڈر 19 نے نیپال انڈر 19 کو 101 رنز سے ہرا دیا",
  "<b>ٹیسٹ کرکٹ</b> • تیسرا دن کل صبح 9:30 PKT — راولپنڈی",
  "<b>پریمیئر لیگ</b> • یونائیٹڈ 18ویں نمبر پر — 10 میچز میں صرف 1 جیت (رپورٹس)",
  "<b>کرکٹ</b> • دوسرا ٹیسٹ 17-21 نومبر، راولپنڈی — ورلڈ ٹیسٹ چیمپئن شپ 2025-27"
];
var PH = {en:"Search posts… for example: PSL, IPL, World Cup", roman:"Post dhunden… masalan: PSL, IPL, World Cup", urdu:"پوسٹ تلاش کریں… مثال: پی ایس ایل، آئی پی ایل، ورلڈ کپ"};
var TITLES = {en:"Cricgoals — Cricket and Football News", roman:"Cricgoals — Har Khel, Har Khabar", urdu:"کرک گولز — ہر کھیل، ہر خبر"};
var ARIA_SEARCH = {en:"Open search", roman:"Search kholen", urdu:"تلاش کھولیں"};
var ARIA_CLOSE = {en:"Close", roman:"Band karen", urdu:"بند کریں"};
var SEEALL = {en:"See all →", roman:"See all →", urdu:"تمام دیکھیں ←"};
var SEEMORE = {en:"See more", roman:"See more", urdu:"مزید دیکھیں"};
var DEMOSUF = {en:"", roman:"", urdu:""};
var NAVX = {en:["How We Work","Schedule"], roman:["Tareeqa","Schedule"], urdu:["طریقہ","شیڈول"]};

var UI_EN = {
"Records aur Stats":"Records & Stats","Terms aur Disclaimer":"Terms & Disclaimer",
"Har wicket. Har goal.":"Every wicket. Every goal.",
"Cricket aur football ki khabrain, match previews, records aur analysis. Asli reporting, fans ke liye likhi hui.":"Cricket and football news, match previews, records and analysis. Original reporting, written for fans.",
"Hamare Baare Me":"About Us","Rabta":"Contact",
"© 2026 CricGoals. Tamam huqooq mehfooz hain.":"© 2026 CricGoals. All rights reserved.",
"Bilkul Free — Koi Paywall Nahi":"Completely Free — No Paywall",
"Ye website ka demo hai — neeche ki posts aur scores sirf misal hain. Asal posts aap ke approve karne ke baad, check ki hui khabron par lagengi.":"This is a demo of the website — the posts and scores below are just examples. Real posts will be published after your approval, based on checked news.",
"✕ Search saaf karen":"✕ Clear search",
"Cricket — Pakistan ke fans ke liye sab se bari khabar hamesha pehle. (Demo tasveer)":"Cricket — for Pakistan's fans, the biggest news always comes first. (Demo photo)",
"Cricket • Bari Khabar":"Cricket • Top Story",
"Cricket aur football ke sab se bare stars — ek hi banner me. (Sheri ki bheji hui tasveer)":"The biggest stars of cricket and football — all in one banner. (Photo sent by Sheri)",
"Series ka poora schedule, team ka elan, aur wo 3 matches jo season ka rukh tay karenge — sab kuch ek hi jagah, asaan Roman Urdu me. Ye demo lead story hai; asal post official schedule check kar ke lagegi.":"The full series schedule, the squad announcement, and the 3 matches that will decide the season — all in one place, in easy English. This is a demo lead story; the real post will be published after checking the official schedule.",
"Taza Tareen":"Latest",
"Tareeqa":"How We Work",
" Aaj ka match 8:00 PM — demo fixture":" Today's match 8:00 PM — demo fixture",
" World Cup 2026 tayyariyan jari — demo headline":" World Cup 2026 preparations under way — demo headline",
" Nations Cup: Pakistan ka agla match kal — demo fixture":" Nations Cup: Pakistan's next match tomorrow — demo fixture",
" Wimbledon draw ka elan jald — demo headline":" Wimbledon draw to be announced soon — demo headline",
" Arshad Nadeem ki tayyari jari — demo headline":" Arshad Nadeem's preparations under way — demo headline",
"Kaam ka flow — step by step":"How the work flows — step by step",
"Topic aap choose karenge":"You choose the topic","Roz / haftay me main taza matches aur topics ki list dunga — aap pasand karenge.":"Every day / week I will give you a list of fresh matches and topics — you pick the ones you like.",
"Main post likhunga":"I write the post","Title, photo aur poori post Roman Urdu me tayyar kar ke aap ko dikhaoonga.":"Title, photo and the full post, prepared in easy language and shown to you.",
"Aap approve karenge":"You approve it","“Theek hai” ya “ye badlo” — aap ke kehne ke baghair koi post live nahi hogi.":"\"All good\" or \"change this\" — no post goes live without your say-so.",
"Post website par lagegi":"The post goes on the website","Approved post sahi sport section me lagegi — cricket wali cricket me, football wali football me.":"The approved post goes into the right sport section — cricket posts in cricket, football posts in football.",
"Report milegi":"You get a report","Haftay baad main bataoonga konsi post sab se zyada parhi gayi, taake agli posts aur behtar hon.":"After a week I will tell you which post was read the most, so the next posts get even better.",
"Kis ka kya kaam":"Who does what",
"Sheri (aap):":"Sheri (you):","Topic choose karna, post approve karna, aur final faisla — Public karna hai ya nahi.":"Choosing the topic, approving the post, and the final decision — whether to make it public or not.",
"Main (Muse):":"Me (Muse):","Research, post likhna, photo lagana, website update karna, schedule sambhalna.":"Research, writing the post, adding the photo, updating the website, managing the schedule.",
"Waada:":"The promise:","Koi ghalat score ya jhooti khabar nahi — score aur facts check kar ke likhunga.":"No wrong score or fake news — scores and facts are checked before writing.",
"Zaban:":"Language:","Saari posts asaan Roman Urdu me, taake Pakistan ka har parhne wala samajh sake.":"Posts in easy English, Roman Urdu and Urdu — read whichever you like.",
"Har post ka format:":"Every post's format:","Saaf title, bari photo, pehle paragraph me sab se bari khabar, key points box, aur aakhir me parhne walon se ek sawal.":"A clear title, a big photo, the biggest news in the first paragraph, a key points box, and a question for readers at the end.",
"Shuruaat ka mashwara:":"Starting advice:"," Shuru me haftay me 2–3 posts (har martaba alag sport), phir aadat ban jaye to roz 1 post. Jis sport ki posts zyada parhi jayen, us ki posts barha denge.":" Start with 2–3 posts a week (a different sport each time), then once it becomes a habit, 1 post a day. Whichever sport's posts get read the most, we will increase those.",
"Posting Schedule — Misal":"Posting Schedule — Example",
"Shuru me isi hafta-plan se 2–3 din chun kar post lagegi; jab roz 1 post shuru hogi to poora hafta yahi chalega. Bare tournament (PSL, World Cup) ke dino me schedule usi ke hisab se badal jayega.":"In the beginning, pick 2–3 days from this weekly plan for posts; when daily posting starts, the whole week will run like this. On big tournament days (PSL, World Cup), the schedule will change to match.",
"Pir (Mon)":"Monday","Mangal (Tue)":"Tuesday","Budh (Wed)":"Wednesday","Jumerat (Thu)":"Thursday","Juma (Fri)":"Friday","Hafta (Sat)":"Saturday","Itwar (Sun)":"Sunday",
"Cricket — weekend matches ka khulasa":"Cricket — roundup of the weekend matches","Hockey ya Tennis — bari khabar":"Hockey or Tennis — the big story","Athletics / Khiladi Kahani":"Athletics / Player Story","Sab sports — haftay ki top 5 khabrain":"All sports — the week's top 5 stories",
"Ek zaroori baat: upar wali demo posts ke score aur waqiat misal ke liye hain. Asal website par sirf wohi khabar lagegi jo check ki hui ho — aur har post pehle aap ko dikha kar approve karwayi jayegi, bilkul aap ke purane usool ke mutabiq.":"One important thing: the scores and events in the demo posts above are only examples. On the real website, only checked news will be published — and every post will be shown to you and approved by you first, exactly according to your old rule.",
"Har khel, har khabar — asaan Roman Urdu me. Cricket pehle, lekin duniya bhar ke saare sports ek hi jagah.":"Every sport, every story — in easy language. Cricket first, but all the world's sports in one place.",
"Bare Tournaments":"Big Tournaments","Is Demo Ke Baare Me":"About This Demo",
"Sab Se Upar ↑":"Back to Top ↑",
"Saari posts demo (misal) hain":"All posts are demos (examples)","Asal posts approval ke baad lagengi":"Real posts go up after approval","Zaban: Roman Urdu":"Languages: English, Roman Urdu, Urdu","Bilkul free — koi paywall nahi":"Completely free — no paywall",
"Agla step: pehli asal post kis sport par ho? Aap batayen, main tayyar kar ke approval ke liye bhej dunga.":"Next step: which sport should the first real post be on? You tell me, and I will prepare it and send it for your approval.",
"Is search me koi post nahi mili. Koi aur lafz try karen — masalan \"Cricket\", \"Pakistan\" ya \"Carrick\".":"No post found for this search. Try another word — for example \"Cricket\", \"Pakistan\" or \"Carrick\".",
" Aaj ka match 7:30 PM — demo fixture":" Today's match 7:30 PM — demo fixture",
" Haftay ke bare matches ka preview tayyar — demo headline":" Preview of the week's big matches is ready — demo headline",
" Knockout stage shuru — demo headline":" Knockout stage is under way — demo headline",
"Cricket — PSL / IPL khaas":"Cricket — PSL / IPL special",
"Football — Champions League / La Liga kahani":"Football — Champions League / La Liga story",
"Cricket — Test / ODI khaas":"Cricket — Test / ODI special",
"Cricket aur Football — haftay ki top 5 khabrain":"Cricket and Football — the week's top 5 stories",
"Cricket aur football — har league, har khabar, asaan zaban me.":"Cricket and football — every league, every story, in easy language.",
"Bari Khabrain":"Top Stories",
"Saud Shakeel, jis ke 93 ne Pakistan ki innings ko Rawalpindi me thaame rakha. (File tasveer: Wikimedia Commons)":"Saud Shakeel, whose 93 held Pakistan's innings together in Rawalpindi. (File photo: Wikimedia Commons)",
"Cricgoals Ke Baare Me":"About Cricgoals",
"Sirf check ki hui khabar — reports ko reports likha jata hai":"Checked news only — reports labelled as reports",
"Har post publish hone se pehle approve hoti hai":"Every post approved before publishing",
"Cricket aur football ki khabrain, publish se pehle check kar ke — English, Roman Urdu aur Urdu me.":"Cricket and football news, checked before publishing — in English, Roman Urdu and Urdu.",
"Ek zaroori baat: Cricgoals par har score aur kahani publish hone se pehle check hoti hai — aur jo cheez sirf report ho, use wazeh tor par report likha jata hai jab tak confirm na ho.":"One important thing: every score and story on Cricgoals is checked before it is published — and anything that is only a report is clearly labelled as a report until it is confirmed."
};

;

var SPORTS = [
  {key:"cricket",   label:"Cricket",          img:"https://cricgoals.online/images/pakistan-fans.webp",   alt:"Cricket stadium me match aur crowd", subs:["test","odi","t20","psl","ipl","bbl","cpl","ilt20","bpl","wpl"]},
  {key:"football",  label:"Football",         img:"https://cricgoals.online/images/lumen-field-stadium.webp",  alt:"Bara football stadium", subs:["fifa","epl","laliga","ucl"]}
];
function sportOf(key){ for(var i=0;i<SPORTS.length;i++) if(SPORTS[i].key===key) return SPORTS[i]; return SPORTS[0]; }

/* sub-categories inside Cricket and Football */
var SUBS = [
  {key:"test",   sport:"cricket",  group:"formats", label:"Test"},
  {key:"odi",    sport:"cricket",  group:"formats", label:"ODI"},
  {key:"t20",    sport:"cricket",  group:"formats", label:"T20"},
  {key:"psl",    sport:"cricket",  group:"leagues", label:"PSL"},
  {key:"ipl",    sport:"cricket",  group:"leagues", label:"IPL"},
  {key:"bbl",    sport:"cricket",  group:"leagues", label:"BBL"},
  {key:"cpl",    sport:"cricket",  group:"leagues", label:"CPL"},
  {key:"ilt20",  sport:"cricket",  group:"leagues", label:"ILT20"},
  {key:"bpl",    sport:"cricket",  group:"leagues", label:"BPL"},
  {key:"wpl",    sport:"cricket",  group:"leagues", label:"WPL"},
  {key:"fifa",   sport:"football", label:"FIFA World Cup"},
  {key:"epl",    sport:"football", label:"Premier League"},
  {key:"laliga", sport:"football", label:"La Liga"},
  {key:"ucl",    sport:"football", label:"Champions League"}
];
var GROUPS = [
  {key:"formats", en:"Formats",       roman:"Formats",       ur:"فارمیٹس"},
  {key:"leagues", en:"Leagues",       roman:"Leagues",       ur:"لیگز"}
];
function subOf(key){ for(var i=0;i<SUBS.length;i++) if(SUBS[i].key===key) return SUBS[i]; return null; }
function groupOf(key){ for(var i=0;i<GROUPS.length;i++) if(GROUPS[i].key===key) return GROUPS[i]; return null; }
function GLABEL(g){ return LANG==="urdu" ? g.ur : g.en; }
var SUB_UR = {wc:"آئی سی سی کرکٹ ورلڈ کپ", t20wc:"آئی سی سی ٹی ٹوئنٹی ورلڈ کپ", ct:"آئی سی سی چیمپئنز ٹرافی", wtc:"ورلڈ ٹیسٹ چیمپئن شپ", asiacup:"ایشیا کپ", ashes:"دی ایشز", psl:"پی ایس ایل", ipl:"آئی پی ایل", bbl:"بگ بیش لیگ", cpl:"کیریبین پریمیئر لیگ", ilt20:"آئی ایل ٹی ٹوئنٹی", bpl:"بنگلہ دیش پریمیئر لیگ", wpl:"ویمنز پریمیئر لیگ", test:"ٹیسٹ", odi:"ون ڈے", t20:"ٹی ٹوئنٹی", fifa:"فیفا ورلڈ کپ", epl:"پریمیئر لیگ", laliga:"لا لیگا", ucl:"چیمپئنز لیگ"};
function subLabel(key){ for(var i=0;i<SUBS.length;i++) if(SUBS[i].key===key) return SUBS[i].label; return key; }
function SUBLABEL(key){ return LANG==="urdu" ? (SUB_UR[key] || subLabel(key)) : subLabel(key); }
function CATLABEL(p){ var s = SLABEL(sportOf(p.cat)); return p.sub ? s + " • " + SUBLABEL(p.sub) : s; }

/* active sport (yellow pill in nav) + chosen sub-filter per sport */
var ACTIVE_SPORT = "cricket";
var SPORT_FILTER = {cricket:"all", football:"all"};

/* current-language accessors */
function PT(p){ var e = LANG==="en" ? (typeof ENP!=="undefined"?ENP[p.id]:null) : LANG==="urdu" ? (typeof URP!=="undefined"?URP[p.id]:null) : null; return e ? e.t : p.title; }
function PD(p){ var e = LANG==="en" ? (typeof ENP!=="undefined"?ENP[p.id]:null) : LANG==="urdu" ? (typeof URP!=="undefined"?URP[p.id]:null) : null; return e ? e.d : p.dek; }
function PTIME(p){ return LANG==="en" ? (TIME_EN[p.time] || p.time) : LANG==="urdu" ? (TIME_UR[p.time] || p.time) : p.time; }
function SLABEL(s){ return LANG==="urdu" ? (SPORT_UR[s.key] || s.label) : s.label; }
function SALT(s){ return LANG==="en" ? (ALT_EN[s.key] || s.alt) : LANG==="urdu" ? (ALT_UR[s.key] || s.alt) : s.alt; }

var DEMO_NOTE = "";



var TICKER = [
  "<b>CRICKET</b> • Pakistan 434-9 declare, Sri Lanka 114-3 — Day 2 stumps, Rawalpindi",
  "<b>FOOTBALL</b> • <span class='live'>REPORTS</span> Carrick ka faisla aaj? Monaco meeting, Pochettino favourite — unhe rakhna bhi option hai",
  "<b>U19 ASIA CUP</b> • Pakistan U19 ne Nepal U19 ko 101 runs se hara diya",
  "<b>TEST CRICKET</b> • Day 3 kal subah 9:30 PKT — Rawalpindi",
  "<b>PREMIER LEAGUE</b> • United 18th number par — 10 matches me sirf 1 jeet (reports)",
  "<b>CRICKET</b> • Doosra Test 17-21 Nov, Rawalpindi — World Test Championship 2025-27"
];

function byId(id){ for(var i=0;i<POSTS.length;i++) if(POSTS[i].id===id) return POSTS[i]; return null; }

/* har post ki apni matching tasveer (Wikimedia Commons, freely licensed) */
var POST_IMG = {65:"https://cricgoals.online/posts/bayern-munich-vs-slavia-prague-jurasek-champions-league-upset.jpg",64:"https://cricgoals.online/posts/dubai-capitals-vs-sharjah-warriorz-raza-all-round-ilt20.jpg",63:"https://cricgoals.online/posts/dubai-capitals-vs-sharjah-warriorz-ilt20-preview.jpg",62:"https://cricgoals.online/posts/gulf-giants-vs-mi-emirates-mir-klaasen-giants-top-ilt20-table.jpg",61:"https://cricgoals.online/posts/mi-emirates-vs-sharjah-warriorz-waseem-perera-record-stand-top-ilt20-table.jpg",60:"https://cricgoals.online/posts/chelsea-vs-liverpool-caicedo-barcola-red-card-stamford-bridge.jpg",59:"https://cricgoals.online/posts/abu-dhabi-knight-riders-vs-gulf-giants-klaasen-giants-top-ilt20-table.jpg",58:"https://cricgoals.online/posts/sharjah-warriorz-vs-desert-vipers-pahal-vipers-end-losing-run.jpg",57:"https://cricgoals.online/posts/chelsea-vs-liverpool-premier-league-preview.jpg",56:"https://cricgoals.online/posts/sharjah-warriorz-vs-desert-vipers-babar-azam-ilt20-preview.jpg",55:"https://cricgoals.online/posts/abu-dhabi-knight-riders-vs-gulf-giants-russell-final-over-sixes.jpg",54:"https://cricgoals.online/posts/mi-emirates-vs-dubai-capitals-rashid-pollard-top-ilt20-table.jpg",53:"https://cricgoals.online/posts/newcastle-united-vs-manchester-united-barnes-double-pochettino.jpg",52:"https://cricgoals.online/posts/abu-dhabi-knight-riders-vs-desert-vipers-allen-fifty-ilt20.jpg",51:"https://cricgoals.online/posts/pakistan-uae-boards-long-term-ilt20-partnership.jpg",50:"https://cricgoals.online/posts/mi-emirates-vs-abu-dhabi-knight-riders-pollard-t20-record-rashid-750.jpg",49:"https://cricgoals.online/posts/new-zealand-vs-india-2nd-test-day-5-rain-draw.jpg",48:"https://cricgoals.online/posts/new-zealand-vs-india-2nd-test-day-4-rahul-fifty.jpg",47:"https://cricgoals.online/posts/pakistan-shaheens-vs-sri-lanka-a-rising-stars-final-result.jpg",46:"https://cricgoals.online/posts/manchester-united-vs-brentford-wilson-pochettino-home-debut.jpg",45:"https://cricgoals.online/posts/new-zealand-vs-india-2nd-test-day-3-jurel-88.jpg",44:"https://cricgoals.online/posts/pakistan-shaheens-vs-sri-lanka-a-rising-stars-final-preview.jpg",43:"https://cricgoals.online/posts/nottingham-forest-chelsea-gibbs-white-premier-league.jpg",42:"https://cricgoals.online/posts/new-zealand-vs-india-2nd-test-day-2-blundell-akash-deep.jpg",41:"https://cricgoals.online/posts/pakistan-shaheens-beat-bangladesh-a-rising-stars-semi-final.jpg",40:"https://cricgoals.online/posts/new-zealand-vs-india-2nd-test-day-1-latham-blundell.jpg",39:"https://cricgoals.online/posts/sri-lanka-a-beat-india-a-rising-stars-semi-final.jpg",38:"https://cricgoals.online/posts/champions-league-liverpool-club-brugge-manchester-united-sporting.jpg",37:"https://cricgoals.online/posts/rising-stars-semi-finals-sri-lanka-india-pakistan-bangladesh-preview.jpg",36:"https://cricgoals.online/posts/rising-stars-nepal-pakistan-shaheens-india-a-uae-results.jpg",35:"https://cricgoals.online/posts/ind-nz-2nd-test-preview.jpg",34:"https://cricgoals.online/posts/pak-a-ind-a-celebration.jpg",33:"https://cricgoals.online/posts/liverpool-4-0-man-utd-isak-szoboszlai-wirtz.jpg",32:"https://cricgoals.online/posts/liverpool-man-utd-pochettino-preview.jpg",31:"https://cricgoals.online/posts/pak-vs-sl-2nd-test-series-win.jpg",30:"https://cricgoals.online/posts/ind-nz-1st-test-live-score.jpg",29:"https://cricgoals.online/posts/pak-vs-sl-day-3-stumps.jpg",28:"https://cricgoals.online/posts/pochettino-begins-work-man-utd.jpg",27:"https://cricgoals.online/posts/pak-vs-sl-day-3-preview.jpg",26:"https://cricgoals.online/posts/pak-vs-sl-day-2-stumps.jpg",25:"https://cricgoals.online/posts/pochettino-usa-farewell-haiti.jpg",24:"https://cricgoals.online/posts/pak-vs-sl-day-1-stumps.jpg",23:"https://cricgoals.online/posts/pochettino-man-utd-start.jpg",22:"https://cricgoals.online/posts/pak-vs-sl-2nd-test-preview.jpg",21:"https://cricgoals.online/posts/ronaldo-cleared-world-cup-opener.jpg",20:"https://cricgoals.online/posts/portugal-armenia-9-1.jpg",19:"https://cricgoals.online/posts/ind-nz-5th-odi-arshdeep-celebration.jpg",18:"https://cricgoals.online/posts/portugal-armenia-preview.jpg",17:"https://cricgoals.online/posts/mohit-ulva-celebration.jpg",16:"https://cricgoals.online/posts/ronaldo-red-card-walkoff.jpg",15:"https://cricgoals.online/posts/scotland-mctominay-overhead.jpg",14:"https://cricgoals.online/posts/babar-azam-day5.jpg",13:"https://cricgoals.online/posts/matt-henry-4th-odi.jpg",12:"https://cricgoals.online/posts/pochettino-2026.jpg",11:"https://cricgoals.online/posts/rawalpindi-stadium-psl.jpg",10:"https://cricgoals.online/posts/rishabh-pant.jpg",8:"https://cricgoals.online/posts/pochettino-deal-agreed-2026.jpg",9:"https://cricgoals.online/posts/rawalpindi-stadium.jpg",7:"https://cricgoals.online/posts/bay-oval.jpg",5:"https://cricgoals.online/posts/kusal-mendis.jpg",1:"https://cricgoals.online/posts/saud-shakeel.jpg",2:"https://cricgoals.online/posts/michael-carrick.jpg",3:"https://cricgoals.online/posts/eden-gardens-crowd.jpg",4:"https://cricgoals.online/posts/ind-nz-3rd-odi-illustration.jpg",6:"https://cricgoals.online/posts/pochettino.jpg"};
/* har post ka apna page URL — homepage ke titles, cards aur "See more" inhi real links par jate hain */
var POST_URL = {65:"https://cricgoals.online/bayern-munich-vs-slavia-prague-jurasek-champions-league-upset",64:"https://cricgoals.online/dubai-capitals-vs-sharjah-warriorz-raza-all-round-ilt20",63:"https://cricgoals.online/dubai-capitals-vs-sharjah-warriorz-ilt20-preview",62:"https://cricgoals.online/gulf-giants-vs-mi-emirates-mir-klaasen-giants-top-ilt20-table",61:"https://cricgoals.online/mi-emirates-vs-sharjah-warriorz-waseem-perera-record-stand-top-ilt20-table",60:"https://cricgoals.online/chelsea-vs-liverpool-caicedo-barcola-red-card-stamford-bridge",59:"https://cricgoals.online/abu-dhabi-knight-riders-vs-gulf-giants-klaasen-giants-top-ilt20-table",58:"https://cricgoals.online/sharjah-warriorz-vs-desert-vipers-pahal-vipers-end-losing-run",57:"https://cricgoals.online/chelsea-vs-liverpool-premier-league-preview",56:"https://cricgoals.online/sharjah-warriorz-vs-desert-vipers-babar-azam-ilt20-preview",55:"https://cricgoals.online/abu-dhabi-knight-riders-vs-gulf-giants-russell-final-over-sixes",54:"https://cricgoals.online/mi-emirates-vs-dubai-capitals-rashid-pollard-top-ilt20-table",53:"https://cricgoals.online/newcastle-united-vs-manchester-united-barnes-double-pochettino",52:"https://cricgoals.online/abu-dhabi-knight-riders-vs-desert-vipers-allen-fifty-ilt20",51:"https://cricgoals.online/pakistan-uae-boards-long-term-ilt20-partnership",50:"https://cricgoals.online/mi-emirates-vs-abu-dhabi-knight-riders-pollard-t20-record-rashid-750",49:"https://cricgoals.online/new-zealand-vs-india-2nd-test-day-5-rain-draw",48:"https://cricgoals.online/new-zealand-vs-india-2nd-test-day-4-rahul-fifty",47:"https://cricgoals.online/pakistan-shaheens-vs-sri-lanka-a-rising-stars-final-result",46:"https://cricgoals.online/manchester-united-vs-brentford-wilson-pochettino-home-debut",45:"https://cricgoals.online/new-zealand-vs-india-2nd-test-day-3-jurel-88",44:"https://cricgoals.online/pakistan-shaheens-vs-sri-lanka-a-rising-stars-final-preview",43:"https://cricgoals.online/nottingham-forest-chelsea-gibbs-white-premier-league",42:"https://cricgoals.online/new-zealand-vs-india-2nd-test-day-2-blundell-akash-deep",41:"https://cricgoals.online/pakistan-shaheens-beat-bangladesh-a-rising-stars-semi-final",40:"https://cricgoals.online/new-zealand-vs-india-2nd-test-day-1-latham-blundell",39:"https://cricgoals.online/sri-lanka-a-beat-india-a-rising-stars-semi-final",38:"https://cricgoals.online/champions-league-liverpool-club-brugge-manchester-united-sporting",37:"https://cricgoals.online/rising-stars-semi-finals-sri-lanka-india-pakistan-bangladesh-preview",36:"https://cricgoals.online/rising-stars-nepal-pakistan-shaheens-india-a-uae-results",35:"https://cricgoals.online/india-vs-new-zealand-2nd-test-preview-christchurch",34:"https://cricgoals.online/pakistan-a-beat-india-a-48-runs-rising-stars-semi-final",33:"https://cricgoals.online/liverpool-4-0-manchester-united-pochettino-first-match-defeat",32:"https://cricgoals.online/liverpool-vs-manchester-united-pochettino-first-match-preview",31:"https://cricgoals.online/pakistan-beat-sri-lanka-8-wickets-win-test-series-rawalpindi",30:"https://cricgoals.online/india-vs-new-zealand-1st-test-live-score",29:"https://cricgoals.online/pak-vs-sl-2nd-test-day-3-stumps-sri-lanka-lead-82",28:"https://cricgoals.online/pochettino-begins-work-man-utd-first-day",27:"https://cricgoals.online/pak-vs-sl-2nd-test-day-3-preview-sri-lanka-trail-153",26:"https://cricgoals.online/pak-vs-sl-2nd-test-day-2-stumps-pakistan-lead-153",25:"https://cricgoals.online/pochettino-usa-farewell-win-haiti-starts-man-utd-today",24:"https://cricgoals.online/pak-vs-sl-2nd-test-day-1-stumps-pakistan-lead-23",23:"https://cricgoals.online/pochettino-starts-man-utd-job-wednesday",22:"https://cricgoals.online/pak-vs-sl-2nd-test-preview-series-decider",21:"https://cricgoals.online/ronaldo-cleared-world-cup-opener-fifa-suspends-ban",20:"https://cricgoals.online/portugal-vs-armenia-portugal-qualify-world-cup-9-1",19:"https://cricgoals.online/new-zealand-vs-india-5th-odi-india-win-series-3-1",18:"https://cricgoals.online/portugal-vs-armenia-preview-ronaldo-suspended",17:"https://cricgoals.online/ind-vs-pak-u19-asia-cup-final-india-win-1-wicket",16:"https://cricgoals.online/portugal-0-2-ireland-ronaldo-first-international-red-card",15:"https://cricgoals.online/scotland-vs-denmark-4-2-world-cup-qualify-28-years",14:"https://cricgoals.online/pak-vs-sl-day-5-stumps-saud-97-draw",13:"https://cricgoals.online/nz-vs-ind-4th-odi-new-zealand-win-244-runs",12:"https://cricgoals.online/man-utd-sack-carrick-pochettino-deal-agreed",11:"https://cricgoals.online/pak-vs-sl-day-4-stumps-saqib-7-130",10:"https://cricgoals.online/rishabh-pant-clears-fitness-test-india-new-zealand-tests",8:"https://cricgoals.online/pochettino-man-utd-deal-agreed-reports",9:"https://cricgoals.online/pak-vs-sl-day-4-preview",7:"https://cricgoals.online/ind-vs-nz-4th-odi-preview",6:"https://cricgoals.online/pochettino-man-utd-reports",4:"https://cricgoals.online/ind-vs-nz-3rd-odi-abandoned-rain",5:"https://cricgoals.online/pak-vs-sl-day-3-stumps-404-4",1:"https://cricgoals.online/pak-vs-sl-1st-test-day-2-stumps",2:"https://cricgoals.online/man-utd-michael-carrick-reports",3:"https://cricgoals.online/pakistan-u19-vs-nepal-u19-group-a"};
function PURL(p){ return POST_URL[p.id] || "#"; }
var POST_CAP = {6:1,7:1};
var POST_ALT_EN = {65:"Bayern Munich goalkeeper Sven Ulreich lies on the turf after Slavia Prague's fifth goal in Munich, 8 December 2026.",64:"A Sharjah Warriorz player appeals during the ILT20 match against Dubai Capitals in Dubai, 8 December 2026.",63:"Junaid Siddique of Sharjah Warriorz celebrates a wicket as a Dubai Capitals batter walks off during Match 8 of the ILT20 at Sharjah, 27 November 2026.",62:"Gulf Giants players celebrate the wicket of Rashid Khan during the ILT20 match against MI Emirates in Abu Dhabi",61:"Muhammad Waseem and Kusal Perera of MI Emirates stand mid-pitch during their ILT20 match against Sharjah Warriorz, with a Sharjah Warriorz player at the edge of the frame",60:"Cole Palmer of Chelsea shoots as Liverpool players close in at Stamford Bridge",59:"Two Abu Dhabi Knight Riders batters meet mid-pitch during their ILT20 match against Gulf Giants",58:"Sanjay Pahal swings his bat through a shot at the crease during the Desert Vipers match against Sharjah Warriorz in Sharjah.",57:"Chelsea's Pedro Neto holds off Liverpool's Kostas Tsimikas during their EFL Cup meeting at Anfield.",56:"Babar Azam and Joe Clarke bump gloves during the Desert Vipers chase against Sharjah Warriorz in the ILT20 in Sharjah.",55:"Heinrich Klaasen raises his bat after reaching his fifty for Gulf Giants against Abu Dhabi Knight Riders in the ILT20 in Dubai.",54:"Rashid Khan celebrates a wicket with MI Emirates teammates during the ILT20 win over Dubai Capitals in Dubai.",53:"Mauricio Pochettino and Bruno Fernandes react during Manchester United's defeat at Newcastle United.",52:"Babar Azam plays a shot for Desert Vipers against Abu Dhabi Knight Riders in the ILT20 at Zayed Cricket Stadium.",51:"Pakistan and Emirates cricket board officials pose after signing a long-term partnership in Dubai.",50:"MI Emirates captain Kieron Pollard in action against Abu Dhabi Knight Riders.",49:"Storm clouds over Hagley Oval on day five of the New Zealand vs India second Test.",48:"India's KL Rahul bats against New Zealand on day four of the second Test at Hagley Oval in Christchurch.",47:"Sri Lanka A players celebrate with the Rising Stars trophy after beating Pakistan Shaheens in the final in Doha.",46:"Brentford's Callum Wilson celebrates scoring his team's first goal against Manchester United at Old Trafford.",45:"India's Dhruv Jurel raises his glove to acknowledge his half-century on day three of the second Test at Hagley Oval, Christchurch.",44:"Pakistan Shaheens players celebrate a wicket during the Rising Stars semi-final against Bangladesh A in Doha.",43:"Morgan Gibbs-White scores Nottingham Forest's third goal past Chelsea goalkeeper Emiliano Martinez at the City Ground.",42:"India's Anshul Kamboj celebrates dismissing New Zealand's Glenn Phillips, who walks off at left, on day two of the second Test at Hagley Oval, Christchurch.",41:"Pakistan Shaheens' Hasan Nawaz celebrates reaching his half-century against Bangladesh A in the Rising Stars semi-final in Doha.",40:"India's Akash Deep celebrates the wicket of New Zealand's Rachin Ravindra on day one of the second Test at Hagley Oval, Christchurch.",39:"Lasith Croospulle celebrates his century for Sri Lanka A against India A in the Rising Stars semi-final in Doha.",38:"Liverpool players celebrate a goal against Club Brugge in the Champions League in Bruges.",37:"Vaibhav Sooryavanshi raises his bat and helmet to celebrate his double century for India A against UAE in Doha.",36:"Mohammad Hasnain celebrates a wicket with Pakistan Shaheens teammates during the Asia Cup Rising Stars match against Nepal in Doha.",35:"Daryl Mitchell and Glenn Phillips walk off after batting out the final day to save the first Test for New Zealand in Wellington.",34:"Pakistan A players celebrate in a huddle after taking an India A wicket during the Asia Cup Rising Stars match in Doha.",33:"Alexander Isak, Dominik Szoboszlai and Florian Wirtz celebrate together after Liverpool's goals against Manchester United at Anfield (news photo)",32:"Mauricio Pochettino smiles as he arrives at Manchester United's Carrington training ground to start work as head coach (news photo)",31:"Mohammad Abbas celebrates after taking the final wicket of Sri Lanka's second innings on Day 4 of the second Test in Rawalpindi (news photo)",30:"Glenn Phillips (left) is congratulated by Henry Nicholls after scoring his maiden Test century on Day 2 of the first Test between New Zealand and India at Basin Reserve, Wellington (news photo)",29:"Sri Lanka's Milan Rathnayake (right) and Asitha Fernando walk back to the pavilion at the end of Day 3 of the second Test against Pakistan in Rawalpindi (AFP photo)",28:"Mauricio Pochettino smiles as he arrives at Manchester United's Carrington training ground on his first day as head coach (Manchester United FC photo)",27:"Aamer Jamal celebrates with teammates after taking the wicket of Kamindu Mendis on Day 2 of the second Test between Pakistan and Sri Lanka at Rawalpindi Cricket Stadium (AFP photo)",26:"Saud Shakeel walks back to the pavilion after his dismissal on Day 2 of the second Test between Pakistan and Sri Lanka at Rawalpindi Cricket Stadium (AFP photo)",25:"Christian Pulisic celebrates with teammates after scoring against Haiti in the Nations League quarter-final in Cincinnati (AP photo)",24:"Mohammad Taha plays a shot during the first day of the second Test between Pakistan and Sri Lanka at Rawalpindi Cricket Stadium (AFP photo)",23:"Mauricio Pochettino, head coach of the United States, during a training session ahead of the Nations League quarter-final against Haiti (US Soccer photo)",22:"Two Pakistan players pose together at Rawalpindi Cricket Stadium during the first Test against Sri Lanka (Dunya News photo)",21:"Cristiano Ronaldo raises both thumbs after his red card against Ireland, with Ireland players Collins and O'Shea beside him in Dublin (news photo)",20:"Portugal's João Félix controls the ball as an Armenia defender slides in and goalkeeper Henri Avagyan dives during the World Cup qualifier in Porto (Reuters photo)",19:"India players celebrate after Finn Allen is bowled during the fifth ODI against New Zealand at Bay Oval (PTI photo)",18:"Armenia's No. 20 and Portugal's No. 15 contest the ball in a previous Portugal vs Armenia World Cup qualifier (file photo)",17:"Mohit Ulva and Chigurupati Venkata celebrate India's one-wicket win over Pakistan in the U19 Asia Cup final at Al Amerat, Oman, 14 Nov 2026",16:"Cristiano Ronaldo (Portugal) walks off after his first international red card, watched by Ireland players, during the World Cup qualifier at Aviva Stadium, Dublin, 13 Nov 2026",15:"Scott McTominay (Scotland) scores with an overhead kick, surrounded by Denmark players, during the World Cup qualifier at Hampden Park, 13 Nov 2026 — Photo: TNT Sports",14:"Babar Azam walks off after being dismissed during the first Test against Sri Lanka in Rawalpindi — Photo: SuperSport",13:"Matt Henry (New Zealand) celebrates a wicket, with an Indian batter in the background, during the 4th ODI at Bay Oval, 13 Nov 2026 — Photo: Marty Melville / Photosport via AP",12:"Mauricio Pochettino applauds the crowd as USA head coach (file photo) — Photo: Berlination, CC BY-SA 4.0, via Wikimedia Commons",11:"Rawalpindi Cricket Stadium at dusk (file photo) — Photo: Neweditorpk, CC BY-SA 4.0, via Wikimedia Commons",10:"Rishabh Pant batting for India against England (file photo) — Photo: Ben Sutherland, CC BY 2.0, via Wikimedia Commons",8:"Mauricio Pochettino in a close-up during the USMNT match against Belgium at Mercedes-Benz Stadium, Atlanta, 28 March 2026 — Photo: Bryan Berlin, CC BY-SA 4.0, via Wikimedia Commons",9:"Rawalpindi Cricket Stadium (file photo) — Photo: TheGuyFromPindi, CC BY-SA 4.0, via Wikipedia",5:"Kusal Mendis batting for Sri Lanka (file photo)",1:"Saud Shakeel in first-class whites (file photo)",2:"Michael Carrick, Manchester United manager",3:"A packed cricket stadium and crowd (file photo)",4:"Illustration: rain over a cricket stadium, covers on the pitch — AI-generated illustration, not a real photo of Seddon Park, Hamilton",6:"Mauricio Pochettino, USMNT head coach, 2026 — Photo: Bryan Berlin, CC BY-SA 4.0, via Wikimedia Commons",7:"Bay Oval, Mount Maunganui — Photo: Bradley-John Watling, CC BY-SA 4.0, via Wikimedia Commons"};
var POST_ALT_RO = {65:"Bayern Munich ke goalkeeper Sven Ulreich 8 December 2026 ko Munich mein Slavia Prague ke panchwein goal ke baad turf par lete hue hain.",64:"Aik Sharjah Warriorz player 8 December 2026 ko Dubai mein Dubai Capitals ke khilaf ILT20 match ke doran appeal kar raha hai.",63:"Sharjah Warriorz ke Junaid Siddique 27 November 2026 ko Sharjah mein ILT20 ke Match 8 ke doran aik wicket ka jashn mana rahe hain jabke Dubai Capitals ka batter walk off kar raha hai.",62:"Gulf Giants ke players Abu Dhabi mein MI Emirates ke khilaf ILT20 match ke doran Rashid Khan ki wicket ka jashn mana rahe hain.",61:"MI Emirates ke Muhammad Waseem aur Kusal Perera Sharjah Warriorz ke khilaf ILT20 match ke doran mid-pitch khade hain, frame ke kinare par Sharjah Warriorz ka player hai.",60:"Chelsea ke Cole Palmer Stamford Bridge par Liverpool ke players ke qareeb aane par shoot karte hue.",59:"Do Abu Dhabi Knight Riders batters Gulf Giants ke khilaf ILT20 match ke doran mid-pitch milte hue.",58:"Sanjay Pahal Sharjah mein Sharjah Warriorz ke khilaf Desert Vipers ke match ke doran crease par shot khelte hue.",57:"Chelsea ke Pedro Neto Anfield par EFL Cup mulaqat ke doran Liverpool ke Kostas Tsimikas ko rokte hue.",56:"Babar Azam aur Joe Clarke Sharjah me ILT20 match me Sharjah Warriorz ke khilaf Desert Vipers ke chase ke doran gloves milate hue.",55:"Heinrich Klaasen Dubai me ILT20 match me Abu Dhabi Knight Riders ke khilaf Gulf Giants ke liye fifty mukammal karne ke baad bat uthate hue.",54:"Rashid Khan Dubai me ILT20 match me Dubai Capitals ke khilaf jeet ke doran MI Emirates ke saathiyon ke saath wicket ka jashn manate hue.",53:"Mauricio Pochettino aur Bruno Fernandes Newcastle United ke khilaf Manchester United ki haar ke doran react karte hue.",52:"Babar Azam Zayed Cricket Stadium me ILT20 match me Abu Dhabi Knight Riders ke khilaf Desert Vipers ke liye shot khelte hue.",51:"Pakistan aur Emirates cricket board officials Dubai me long-term partnership sign karne ke baad pose karte hue.",50:"MI Emirates ke captain Kieron Pollard Abu Dhabi Knight Riders ke khilaf batting karte hue.",49:"Hagley Oval ke oopar doosre Test ke paanchwen din kaale baadal chhaye hue hain.",48:"India ke KL Rahul Christchurch ke Hagley Oval me doosre Test ke chauthe din New Zealand ke khilaf batting kar rahe hain.",47:"Sri Lanka A ke khiladi Doha me final me Pakistan Shaheens ko harane ke baad Rising Stars trophy ke saath khushi mana rahe hain.",46:"Brentford ke Callum Wilson Old Trafford par Manchester United ke khilaf apni team ke pehle goal ki khushi mana rahe hain.",45:"India ke Dhruv Jurel Christchurch ke Hagley Oval me doosre Test ke teesre din apni fifty par glove utha kar ishara kar rahe hain.",44:"Pakistan Shaheens ke khiladi Doha me Bangladesh A ke khilaf Rising Stars semi-final me wicket ka jashn mana rahe hain.",43:"Morgan Gibbs-White City Ground par Chelsea ke goalkeeper Emiliano Martinez ko beat karke Nottingham Forest ka teesra goal kar rahe hain.",42:"India ke Anshul Kamboj Christchurch ke Hagley Oval me doosre Test ke doosre din New Zealand ke Glenn Phillips ki wicket celebrate kar rahe hain, Phillips wapas ja rahe hain.",41:"Pakistan Shaheens ke Hasan Nawaz Doha me Rising Stars semi-final me Bangladesh A ke khilaf apni fifty celebrate kar rahe hain.",40:"India ke Akash Deep Christchurch ke Hagley Oval me dusre Test ke pehle din New Zealand ke Rachin Ravindra ki wicket celebrate kar rahe hain.",39:"Lasith Croospulle Doha me Rising Stars semi-final me India A ke khilaf apni century celebrate kar rahe hain.",38:"Liverpool ke khiladi Bruges me Champions League match me Club Brugge ke khilaf goal celebrate kar rahe hain.",37:"Vaibhav Sooryavanshi Doha me UAE ke khilaf India A ke liye double-century mukammal karne ke baad bat aur helmet utha kar celebrate kar rahe hain.",36:"Mohammad Hasnain Nepal ke khilaf Asia Cup Rising Stars match me wicket lene ke baad Pakistan Shaheens teammates ke saath celebrate kar rahe hain, Doha me.",35:"Daryl Mitchell aur Glenn Phillips aakhri din poora khel kar match bacha lene ke baad field se bahar ja rahe hain — New Zealand ke liye pehla Test Wellington me bacha liya.",34:"Pakistan A ke players India A ki wicket lene ke baad huddle me celebrate kar rahe hain, Asia Cup Rising Stars match ke dauraan, Doha me",33:"Alexander Isak, Dominik Szoboszlai aur Florian Wirtz Anfield par Manchester United ke khilaf Liverpool ke goals ke baad ek saath celebrate kar rahe hain (news photo)",32:"Mauricio Pochettino apne pehle din Carrington training ground par pahunchte hue muskura rahe hain (news photo)",31:"Mohammad Abbas Rawalpindi me doosre Test ke chauthe din Sri Lanka ki doosri innings ki aakhri wicket lene ke baad celebrate kar rahe hain (news photo)",30:"Glenn Phillips (left) ko Henry Nicholls mubarakbad de rahe hain, apni pehli Test century ke baad, Day 2, pehla Test, Basin Reserve, Wellington (news photo)",29:"Sri Lanka ke Milan Rathnayake (right) aur Asitha Fernando Day 3 ke khatam hone par pavilion wapas ja rahe hain, Rawalpindi (AFP photo)",28:"Mauricio Pochettino apne pehle din Carrington training ground par pahunchte hue muskura rahe hain (Manchester United FC photo)",27:"Aamer Jamal Day 2 par Kamindu Mendis ki wicket lene ke baad teammates ke saath celebrate kar raha hai, Pakistan aur Sri Lanka ke beech doosre Test me Rawalpindi Cricket Stadium par (AFP photo)",26:"Saud Shakeel doosre din ke doosre Test me out hone ke baad pavilion ki taraf wapas jaate hue, Rawalpindi Cricket Stadium (AFP photo)",25:"Christian Pulisic Haiti ke khilaf goal karne ke baad Cincinnati me teammates ke saath celebrate karte hue (AP photo)",24:"Mohammad Taha Rawalpindi Cricket Stadium par Pakistan aur Sri Lanka ke darmiyan doosre Test ke pehle din shot khelte hue (AFP photo)",23:"Mauricio Pochettino, United States ke head coach, Haiti ke khilaf Nations League quarter-final se pehle training session ke dauran (US Soccer photo)",22:"Do Pakistan players Rawalpindi Cricket Stadium par Sri Lanka ke khilaf pehle Test ke dauran ek saath pose karte hue (Dunya News photo)",21:"Cristiano Ronaldo ne Ireland ke khilaf red card ke baad dono thumbs up kiye, dono taraf Ireland ke Collins aur O'Shea khade hain, Dublin me (news photo)",20:"Porto me World Cup qualifier ke dauraan Portugal ke João Félix ball control kar rahe hain, jab ke Armenia ka defender slide kar raha hai aur goalkeeper Henri Avagyan dive maar raha hai (Reuters photo)",19:"Bay Oval par New Zealand ke khilaf paanchwe ODI me Finn Allen ke bowled hone par India ke players celebrate kar rahe hain (PTI photo)",18:"Armenia ke No. 20 aur Portugal ke No. 15 pichhle Portugal vs Armenia World Cup qualifier me ball ke liye lad rahe hain (file photo)",17:"Mohit Ulva aur Chigurupati Venkata India ki Pakistan par U19 Asia Cup final me 1 wicket ki jeet celebrate kar rahe hain, Al Amerat, Oman, 14 Nov 2026",16:"Cristiano Ronaldo (Portugal) apne pehle international red card ke baad ja rahe hain, Ireland ke players dekh rahe hain, World Cup qualifier, Aviva Stadium, Dublin, 13 Nov 2026",15:"Scott McTominay (Scotland) overhead kick maar kar goal kar rahe hain, aas-paas Denmark ke players, World Cup qualifier, Hampden Park, 13 Nov 2026 — Photo: TNT Sports",14:"Babar Azam out ho kar ja rahe hain, Sri Lanka ke khilaf pehle Test me, Rawalpindi — Photo: SuperSport",13:"Matt Henry (New Zealand) wicket le kar celebrate kar rahe hain, peeche India ka batter, 4th ODI, Bay Oval, 13 Nov 2026 — Photo: Marty Melville / Photosport via AP",12:"Mauricio Pochettino USA head coach ke tor par crowd ko applaud karte hue (file photo) — Photo: Berlination, CC BY-SA 4.0, via Wikimedia Commons",11:"Rawalpindi Cricket Stadium shaam ko (file photo) — Photo: Neweditorpk, CC BY-SA 4.0, via Wikimedia Commons",10:"Rishabh Pant England ke khilaf India ke liye batting karte hue (file photo) — Photo: Ben Sutherland, CC BY 2.0, via Wikimedia Commons",8:"Mauricio Pochettino ka close-up, USMNT ke Belgium ke khilaf match ke doran, Mercedes-Benz Stadium, Atlanta, 28 March 2026 — Photo: Bryan Berlin, CC BY-SA 4.0, Wikimedia Commons se",9:"Rawalpindi Cricket Stadium (file photo) — Photo: TheGuyFromPindi, CC BY-SA 4.0, via Wikipedia",5:"Kusal Mendis Sri Lanka ke liye batting karte hue (file photo)",1:"Saud Shakeel first-class whites me (file photo)",2:"Michael Carrick, Manchester United manager",3:"Bhara hua cricket stadium aur crowd (file photo)",4:"Illustration: cricket stadium par barish, pitch par covers — AI-generated illustration, Seddon Park, Hamilton ki asli photo nahi",6:"Mauricio Pochettino, USMNT ke head coach, 2026 — Photo: Bryan Berlin, CC BY-SA 4.0, Wikimedia Commons se",7:"Bay Oval, Mount Maunganui — Photo: Bradley-John Watling, CC BY-SA 4.0, Wikimedia Commons se"};
var POST_ALT_UR = {65:"بائرن میونخ کے گول کیپر سوین الریخ 8 دسمبر 2026 کو میونخ میں سلاویا پراگ کے پانچویں گول کے بعد میدان میں لیٹے ہوئے ہیں۔",64:"شارجہ واریئرز کا ایک کھلاڑی 8 دسمبر 2026 کو دبئی میں دبئی کیپیٹلز کے خلاف آئی ایل ٹی 20 میچ کے دوران اپیل کر رہا ہے۔",63:"شارجہ واریئرز کے جنید صدیق 27 نومبر 2026 کو شارجہ میں آئی ایل ٹی 20 کے میچ 8 کے دوران ایک وکٹ کا جشن منا رہے ہیں جبکہ دبئی کیپیٹلز کا بیٹر واک آف کر رہا ہے۔",62:"گلف جائنٹس کے کھلاڑی ابوظبی میں ایم آئی ایمریٹس کے خلاف آئی ایل ٹی 20 میچ کے دوران راشد خان کی وکٹ کا جشن منا رہے ہیں۔",61:"ایم آئی ایمریٹس کے محمد وسیم اور کسل پریرا شارجہ واریئرز کے خلاف آئی ایل ٹی ٹوئنٹی میچ کے دوران مڈ پچ کھڑے ہیں، فریم کے کنارے پر شارجہ واریئرز کا کھلاڑی ہے۔",60:"چیلسی کے کول پامر اسٹیمفورڈ برج پر لیورپول کے کھلاڑیوں کے قریب آنے پر شوٹ کرتے ہوئے۔",59:"ابوظبی نائٹ رائیڈرز کے دو بیٹرز گلف جائنٹس کے خلاف آئی ایل ٹی ٹوئنٹی میچ کے دوران مڈ پچ ملتے ہوئے۔",58:"سنجے پہل شارجہ میں شارجہ واریئرز کے خلاف ڈیزرٹ وائپرز کے میچ کے دوران کریز پر شاٹ کھیلتے ہوئے۔",57:"چیلسی کے پیڈرو نیٹو اینفیلڈ پر ای ایف ایل کپ ملاقات کے دوران لیورپول کے کوسٹاس سمیکاس کو روکتے ہوئے۔",56:"بابر اعظم اور جو کلارک شارجہ میں آئی ایل ٹی ٹوئنٹی میچ میں شارجہ واریئرز کے خلاف ڈیزرٹ وائپرز کے تعاقب کے دوران دستانے ملاتے ہوئے۔",55:"ہینرک کلاسن دبئی میں آئی ایل ٹی ٹوئنٹی میچ میں ابوظبی نائٹ رائیڈرز کے خلاف گلف جائنٹس کے لیے ففٹی مکمل کرنے کے بعد بیٹ اٹھاتے ہوئے۔",54:"راشد خان دبئی میں آئی ایل ٹی ٹوئنٹی میچ میں دبئی کیپیٹلز کے خلاف جیت کے دوران ایم آئی ایمریٹس کے ساتھیوں کے ساتھ وکٹ کا جشن مناتے ہوئے۔",53:"موریسیو پوچیٹینو اور برونو فرنینڈیز نیوکیسل یونائیٹڈ کے خلاف مانچسٹر یونائیٹڈ کی ہار کے دوران ردعمل دیتے ہوئے۔",52:"بابر اعظم زاید کرکٹ اسٹیڈیم میں آئی ایل ٹی ٹوئنٹی میچ میں ابوظہبی نائٹ رائیڈرز کے خلاف ڈیزرٹ وائپرز کے لیے شاٹ کھیلتے ہوئے۔",51:"پاکستان اور امارات کرکٹ بورڈ کے عہدیدار دبئی میں طویل مدتی شراکت پر دستخط کے بعد تصویر بنواتے ہوئے۔",50:"ایم آئی ایمریٹس کے کپتان کیرون پولارڈ ابوظہبی نائٹ رائیڈرز کے خلاف بیٹنگ کرتے ہوئے۔",49:"ہیگلے اوول کے اوپر دوسرے ٹیسٹ کے پانچویں دن کالے بادل چھائے ہوئے ہیں۔",48:"بھارت کے کے ایل راہول کرائسٹ چرچ کے ہیگلے اوول میں دوسرے ٹیسٹ کے چوتھے دن نیوزی لینڈ کے خلاف بیٹنگ کر رہے ہیں۔",47:"سری لنکا اے کے کھلاڑی دوحہ میں فائنل میں پاکستان شاہینز کو ہرانے کے بعد رائزنگ اسٹارز ٹرافی کے ساتھ خوشی منا رہے ہیں۔",46:"برینٹ فورڈ کے کالم ولسن اولڈ ٹریفورڈ پر مانچسٹر یونائیٹڈ کے خلاف اپنی ٹیم کے پہلے گول کی خوشی منا رہے ہیں۔",45:"انڈیا کے دھرو جوریل کرائسٹ چرچ کے ہیگلے اوول میں دوسرے ٹیسٹ کے تیسرے دن اپنی ففٹی پر دستانہ اٹھا کر اشارہ کر رہے ہیں۔",44:"پاکستان شاہینز کے کھلاڑی دوحہ میں بنگلہ دیش اے کے خلاف رائزنگ اسٹارز سیمی فائنل میں وکٹ کا جشن منا رہے ہیں۔",43:"مورگن گبز وائٹ سٹی گراؤنڈ پر چیلسی کے گول کیپر ایمیلیانو مارٹینیز کو بیٹ کر کے ناٹنگھم فاریسٹ کا تیسرا گول کر رہے ہیں۔",42:"انڈیا کے انشول کامبوج کرائسٹ چرچ کے ہیگلے اوول میں دوسرے ٹیسٹ کے دوسرے دن نیوزی لینڈ کے گلین فلپس کی وکٹ کا جشن منا رہے ہیں، فلپس واپس جا رہے ہیں۔",41:"پاکستان شاہینز کے حسن نواز دوحہ میں رائزنگ اسٹارز سیمی فائنل میں بنگلہ دیش اے کے خلاف اپنی ففٹی کا جشن منا رہے ہیں۔",40:"انڈیا کے آکاش دیپ کرائسٹ چرچ کے ہیگلے اوول میں دوسرے ٹیسٹ کے پہلے دن نیوزی لینڈ کے رچن رویندر کی وکٹ کا جشن منا رہے ہیں۔",39:"لاسیتھ کروپولے دوحہ میں رائزنگ اسٹارز سیمی فائنل میں انڈیا اے کے خلاف اپنی سنچری کا جشن منا رہے ہیں۔",38:"لیورپول کے کھلاڑی بروج میں چیمپئنز لیگ میچ میں کلب بروج کے خلاف گول کا جشن منا رہے ہیں۔",37:"ویبھو سوریاونشی دوحہ میں یو اے ای کے خلاف انڈیا اے کے لیے ڈبل سنچری مکمل کرنے کے بعد بیٹ اور ہیلمٹ اٹھا کر جشن منا رہے ہیں۔",36:"محمد حسنین دوحہ میں نیپال کے خلاف ایشیا کپ رائزنگ اسٹارز میچ میں وکٹ لینے کے بعد پاکستان شاہینز کے ساتھیوں کے ساتھ جشن منا رہے ہیں۔",35:"ڈیرل مچل اور گلین فلپس آخری دن پورا کھیل کر میچ بچا لینے کے بعد فیلڈ سے باہر جا رہے ہیں — نیوزی لینڈ کے لیے پہلا ٹیسٹ ویلنگٹن میں بچا لیا۔",34:"پاکستان اے کے کھلاڑی انڈیا اے کی وکٹ لینے کے بعد ہڈل میں جشن منا رہے ہیں، دوحہ میں ایشیا کپ رائزنگ اسٹارز میچ کے دوران",33:"الیگزینڈر اساک، ڈومینک سوبوسلائی اور فلورین ورٹز اینفیلڈ پر مانچسٹر یونائیٹڈ کے خلاف لیورپول کے گولز کے بعد ایک ساتھ جشن منا رہے ہیں (نیوز فوٹو)",32:"ماریسیو پوچیٹینو اپنے پہلے دن کیرنگٹن ٹریننگ گراؤنڈ پر پہنچتے ہوئے مسکرا رہے ہیں (نیوز فوٹو)",31:"محمد عباس راولپنڈی میں دوسرے ٹیسٹ کے چوتھے دن سری لنکا کی دوسری اننگز کی آخری وکٹ لینے کے بعد جشن منا رہے ہیں (نیوز فوٹو)",30:"گلین فلپس (بائیں) کو ہینری نکولس اپنی پہلی ٹیسٹ سنچری کے بعد مبارکباد دے رہے ہیں، دوسرا دن، پہلا ٹیسٹ، بیسن ریزرو، ویلنگٹن (نیوز فوٹو)",29:"سری لنکا کے میلان رتھنائیکے (دائیں) اور اسیتھا فرنینڈو تیسرے دن کے خاتمے پر پویلین واپس جا رہے ہیں، راولپنڈی (اے ایف پی فوٹو)",28:"ماریسیو پوچیٹینو اپنے پہلے دن کیرنگٹن ٹریننگ گراؤنڈ پر پہنچتے ہوئے مسکرا رہے ہیں (مانچسٹر یونائیٹڈ ایف سی فوٹو)",27:"عامر جمال دوسرے دن کمنڈو مینڈس کی وکٹ لینے کے بعد ساتھی کھلاڑیوں کے ساتھ جشن منا رہے ہیں، راولپنڈی کرکٹ اسٹیڈیم میں پاکستان اور سری لنکا کے درمیان دوسرے ٹیسٹ میں (اے ایف پی فوٹو)",26:"سعود شکیل دوسرے دن کے دوسرے ٹیسٹ میں آؤٹ ہونے کے بعد پویلین کی طرف واپس جاتے ہوئے، راولپنڈی کرکٹ اسٹیڈیم (اے ایف پی فوٹو)",25:"کرسچن پولسک ہیٹی کے خلاف گول کرنے کے بعد سنسناٹی میں ٹیم کے ساتھیوں کے ساتھ جشن مناتے ہوئے (اے پی فوٹو)",24:"محمد طحہٰ راولپنڈی کرکٹ اسٹیڈیم پر پاکستان اور سری لنکا کے درمیان دوسرے ٹیسٹ کے پہلے دن شاٹ کھیلتے ہوئے (اے ایف پی فوٹو)",23:"ماریسیو پوچیٹینو، امریکہ کے ہیڈ کوچ، ہیٹی کے خلاف نیشنز لیگ کوارٹر فائنل سے پہلے ٹریننگ سیشن کے دوران (یو ایس سوکر فوٹو)",22:"دو پاکستانی کھلاڑی راولپنڈی کرکٹ اسٹیڈیم پر سری لنکا کے خلاف پہلے ٹیسٹ کے دوران ایک ساتھ پوز دیتے ہوئے (ڈنیا نیوز فوٹو)",21:"کرسٹیانو رونالڈو نے آئرلینڈ کے خلاف ریڈ کارڈ کے بعد دونوں انگوٹھے اٹھائے، دونوں طرف آئرلینڈ کے کولنز اور اوشی کھڑے ہیں، ڈبلن میں (نیوز فوٹو)",20:"پورٹو میں ورلڈ کپ کوالیفائر کے دوران پرتگال کے جواؤ فیلکس گیند کنٹرول کر رہے ہیں، جبکہ آرمینیا کا ڈیفینڈر سلائیڈ کر رہا ہے اور گول کیپر ہینری اواگیان ڈائیو مار رہا ہے (رائٹرز فوٹو)",19:"بے اوول پر نیوزی لینڈ کے خلاف پانچویں ون ڈے میں فن ایلن کے بولڈ ہونے پر بھارت کے کھلاڑی جشن منا رہے ہیں (پی ٹی آئی فوٹو)",18:"آرمینیا کے نمبر 20 اور پرتگال کے نمبر 15 پچھلے پرتگال بمقابلہ آرمینیا ورلڈ کپ کوالیفائر میں گیند کے لیے لڑ رہے ہیں (فائل فوٹو)",17:"موہت الوا اور چگروپتی وینکٹا انڈر 19 ایشیا کپ فائنل میں پاکستان پر بھارت کی 1 وکٹ کی جیت کا جشن منا رہے ہیں، الامارات، عمان، 14 نومبر 2026",16:"کرسٹیانو رونالڈو (پرتگال) اپنے پہلے انٹرنیشنل ریڈ کارڈ کے بعد جا رہے ہیں، آئرلینڈ کے کھلاڑی دیکھ رہے ہیں، ورلڈ کپ کوالیفائر، ایواوا اسٹیڈیم، ڈبلن، 13 نومبر 2026",15:"سکاٹ میک ٹومینے (سکاٹ لینڈ) اوور ہیڈ کک مار کر گول کر رہے ہیں، آس پاس ڈنمارک کے کھلاڑی، ورلڈ کپ کوالیفائر، ہیمپڈن پارک، 13 نومبر 2026 — تصویر: TNT Sports",14:"بابر اعظم آؤٹ ہو کر جا رہے ہیں، سری لنکا کے خلاف پہلے ٹیسٹ میں، راولپنڈی — تصویر: SuperSport",13:"میٹ ہنری (نیوزی لینڈ) وکٹ لے کر جشن منا رہے ہیں، پیچھے انڈیا کا بیٹر، چوتھا ون ڈے، بے اوول، 13 نومبر 2026 — تصویر: Marty Melville / Photosport via AP",12:"موریسیو پوچیٹینو یو ایس اے ہیڈ کوچ کے طور پر کراؤڈ کو سراہتے ہوئے (فائل تصویر) — تصویر: Berlination، CC BY-SA 4.0، Wikipedia",11:"راولپنڈی کرکٹ اسٹیڈیم شام کو (فائل تصویر) — تصویر: Neweditorpk، CC BY-SA 4.0، Wikipedia",10:"رشبھ پنت انگلینڈ کے خلاف انڈیا کے لیے بیٹنگ کرتے ہوئے (فائل تصویر) — تصویر: بین سدرلینڈ، CC BY 2.0، Wikipedia",8:"موریسیو پوچیٹینو کا کلوز اپ، یو ایس ایم این ٹی کے بیلجیئم کے خلاف میچ کے دوران، مرسڈیز بینز اسٹیڈیم، اٹلانٹا، 28 مارچ 2026 — تصویر: برائن برلن، CC BY-SA 4.0، Wikimedia Commons سے",9:"راولپنڈی کرکٹ اسٹیڈیم (فائل تصویر) — تصویر: TheGuyFromPindi, CC BY-SA 4.0, Wikipedia",5:"کوسال مینڈس سری لنکا کے لیے بیٹنگ کرتے ہوئے (فائل تصویر)",1:"سعود شکیل فرسٹ کلاس وائٹس میں (فائل تصویر)",2:"مائیکل کیرک، مانچسٹر یونائیٹڈ مینیجر",3:"بھرا ہوا کرکٹ اسٹیڈیم اور ہجوم (فائل تصویر)",4:"السٹریشن: کرکٹ اسٹیڈیم پر بارش، پچ پر کورز — AI سے بنی السٹریشن، سیڈن پارک، ہملٹن کی اصل تصویر نہیں",6:"موریشیو پوچیٹینو، امریکا کی قومی ٹیم کے ہیڈ کوچ، 2026 — تصویر: Bryan Berlin، CC BY-SA 4.0، Wikimedia Commons سے",7:"بے اوول، ماؤنٹ مونگانوئی — تصویر: Bradley-John Watling، CC BY-SA 4.0، Wikimedia Commons سے"};
function PIMG(p){ return POST_IMG[p.id] || sportOf(p.cat).img; }
function PALT(p){
  if(LANG==="en") return POST_ALT_EN[p.id] || ALT_EN[p.cat] || p.title;
  if(LANG==="urdu") return POST_ALT_UR[p.id] || ALT_UR[p.cat] || p.title;
  return POST_ALT_RO[p.id] || sportOf(p.cat).alt;
}
function postsOf(cat){ var out=[]; for(var i=0;i<POSTS.length;i++) if(POSTS[i].cat===cat) out.push(POSTS[i]); return out; }
function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;"); }

/* header nav — Cricket aur Football, har sport ke saath us ke saare sub-filters
   black bar ke andar hi, chhote chips me, wrap ho kar — scroll kabhi nahi, koi "All" nahi */
/* nav sport icons — action photos (Wikimedia Commons, freely licensed):
   Cricket: batsman ball ko shot maar raha hai; Football: player football ko kick kar raha hai.
   Dono ek hi size/style ke gol badge me, bilkul ek jaise. */
var SPORT_ICONS = {
  cricket: '<img src="https://cricgoals.online/images/cricket-icon.webp" alt="" width="26" height="26">',
  football: '<img src="https://cricgoals.online/images/football-icon.webp" alt="" width="26" height="26">'
};

var NAVCHIPS = {
  cricket: [{k:"odi",label:"ODI"},{k:"t20",label:"T20"},{k:"test",label:"Test"},{k:"all",label:"Series"}],
  football: [{k:"fifa",label:"FIFA WC"},{k:"all",label:"Series"},{k:"epl",label:"Premier L"},{k:"ucl",label:"Champions L"}]
};
function chipLabel(c){
  if(LANG==="urdu"){
    if(c.k==="all") return "سیریز";
    if(SUB_UR[c.k]) return SUB_UR[c.k];
  }
  return c.label;
}
function renderNav(){
  var html = "";
  SPORTS.forEach(function(s){
    var on = ACTIVE_SPORT === s.key;
    var f = SPORT_FILTER[s.key] || "all";
    var nameCls = "sport-name main-sport" + (on ? " on" : "");
    html += '<div class="sport-block">'
      + '<a href="#sec-'+s.key+'" data-sport="'+s.key+'" class="'+nameCls+'"'+(on ? ' aria-current="true"' : "")+'>'+esc(SLABEL(s))+"</a>"
      + '<div class="cg-chips">';
    (NAVCHIPS[s.key] || []).forEach(function(c){
      var chipOn = on && f === c.k;
      html += '<button type="button" class="fn-chip'+(chipOn ? " on" : "")+'" data-navsub="'+c.k+'" data-navsport="'+s.key+'" aria-pressed="'+(chipOn ? "true" : "false")+'">'+esc(chipLabel(c))+'</button>';
    });
    html += '</div></div>';
  });
  var navEl = document.getElementById("sportNav");
  if(navEl) navEl.innerHTML = html;
}

/* sub-filters ab nav ke andar hi render hote hain */
function renderSubNav(){ renderNav(); }

/* ticker (duplicated for seamless loop) */
function renderTicker(){
  var set = LANG==="en" ? TICKER_EN : LANG==="urdu" ? TICKER_UR : TICKER;
  var half = set.map(function(t){ return "<span>"+t+"</span><i>•</i>"; }).join("");
  document.getElementById("tickerTrack").innerHTML = half + half;
}

/* lead / hero — hamesha POSTS me pehli CRICKET post (hero cricket-only rule: football post kabhi hero nahi banti, wo sirf Latest list me aati hai) */
function renderLead(){
  var p = null;
  for(var i=0;i<POSTS.length;i++){ if(POSTS[i].cat==="cricket"){ p = POSTS[i]; break; } }
  if(!p) return;
  var img = document.getElementById("leadImg");
  if(img){ var u = PIMG(p); var ss = u.replace(/\.jpg$/, '-768.jpg') + ' 768w, ' + u + ' 1000w'; if(img.getAttribute('src') !== u) img.src = u; if(img.getAttribute('srcset') !== ss) img.srcset = ss; img.alt = PALT(p); }
  var cap = document.getElementById("leadCaption");
  if(cap) cap.textContent = PALT(p);
  var t = document.getElementById("leadTitleLink");
  if(t){ t.textContent = PT(p); t.href = PURL(p); }
  var pl = document.getElementById("leadPhotoLink");
  if(pl) pl.href = PURL(p);
  var d = document.getElementById("leadDek");
  if(d) d.textContent = PD(p);
  var tm = document.getElementById("leadTime");
  if(tm) tm.textContent = PTIME(p);
  var sm = document.getElementById("leadSeeMore");
  if(sm){ sm.innerHTML = esc(SEEMORE[LANG]) + '<span class="sr-only">: ' + esc(PT(p)) + '</span>'; sm.href = PURL(p); }
}

/* lead rail — Latest (POSTS ki tartib: Sheri ki chosen top post pehle) */
function renderRail(){
  var html = "";
  POSTS.forEach(function(p){
    html += '<div class="rail-item"><h3><a href="'+PURL(p)+'">'+esc(PT(p))+'</a></h3><p><span class="rc">'+esc(SLABEL(sportOf(p.cat)))+'</span> • '+esc(PTIME(p))+'</p><a class="see-more" href="'+PURL(p)+'">'+esc(SEEMORE[LANG])+'<span class="sr-only">: '+esc(PT(p))+'</span></a></div>';
  });
  document.getElementById("railList").innerHTML = html;
}

/* headlines (POSTS ki tartib: Sheri ki chosen top post pehle) */
function renderHeadlines(){
  var html = "";
  POSTS.forEach(function(p){
    html += '<div class="hl"><h3><a href="'+PURL(p)+'">'+esc(PT(p))+'</a></h3><p class="hl-meta"><span class="rc">'+esc(SLABEL(sportOf(p.cat)))+'</span> • '+esc(PTIME(p))+'</p><a class="see-more" href="'+PURL(p)+'">'+esc(SEEMORE[LANG])+'<span class="sr-only">: '+esc(PT(p))+'</span></a></div>';
  });
  document.getElementById("hlGrid").innerHTML = html;
}

/* sport sections */
function renderSections(){
  var html = "";
  SPORTS.forEach(function(s){
    var all = postsOf(s.key);
    if(!all.length) return;
    var f = SPORT_FILTER[s.key] || "all";
    var list = f === "all" ? all : all.filter(function(p){ if(f==="fifa") return p.sub==="fifa"||p.sub==="world-cup"||p.sub==="worldcup"; if(f==="t20") return p.sub==="t20"||p.sub==="ilt20"; return p.sub === f; });
    html += '<section class="sport-sec" id="sec-'+s.key+'">'
      + '<div class="sec-title"><h2>'+esc(SLABEL(s))+'</h2><a href="#sec-'+s.key+'">'+SEEALL[LANG]+'</a></div>';
    if(!list.length){ html += '</section>'; return; }
    var lead = list[0];
    html += '<div class="sport-grid">'
      +   '<article class="lead-card">'
      +     '<a href="'+PURL(lead)+'"><img loading="lazy" src="'+PIMG(lead)+'" alt="'+esc(PALT(lead))+'"></a>'
      +     '<h3><a href="'+PURL(lead)+'">'+esc(PT(lead))+'</a></h3>'
      +     '<p class="dek">'+esc(PD(lead))+'</p>'
      +     '<p class="byline"><b>Cricgoals</b> — News Desk • '+esc(PTIME(lead))+'</p>'
      +   '</article>'
      +   '<div class="side-list">';
    for(var i=1;i<list.length;i++){
      var p = list[i];
      html += '<a class="side-item" href="'+PURL(p)+'">'
        + '<img loading="lazy" src="'+PIMG(p)+'" alt="'+esc(PALT(p))+'">'
        + '<span><h4>'+esc(PT(p))+'</h4><p>'+esc(PTIME(p))+DEMOSUF[LANG]+'</p></span>'
        + '</a>';
    }
    html += '</div></div></section>';
  });
  document.getElementById("sections").innerHTML = html;
}

/* most popular — links hamesha POST_URL map se (PURL): No.1 post 1 (Day 2 stumps),
   No.2 post 2 (Carrick → /man-utd-michael-carrick-reports),
   No.3 post 3 (U19 → /pakistan-u19-vs-nepal-u19-group-a). Title se slug kabhi mat banao. */
function renderPopular(){
  var picks = [1, 2, 3];
  var html = "";
  picks.forEach(function(id, idx){
    var p = byId(id); if(!p) return;
    html += '<a class="pop-item" href="'+PURL(p)+'"><span class="num">'+(idx+1)+'</span><h3>'+esc(PT(p))+'</h3><p>'+esc(SLABEL(sportOf(p.cat)))+'</p></a>';
  });
  document.getElementById("popGrid").innerHTML = html;
}

function renderAll(){
  if(typeof POSTS==="undefined") return;
  renderNav(); renderSubNav(); renderTicker(); renderLead(); renderHeadlines(); renderSections(); renderPopular();
}

/* reader */
function ensureBodies(cb){ if(typeof PB!=="undefined"){ cb(); return; } var s=document.createElement("script"); s.src="https://cricgoals.online/posts-bodies.js?v=20261210a"; s.onload=cb; document.head.appendChild(s); }
var dialog = document.getElementById("reader");
function openPost(id){
  var p = byId(id); if(!p) return;
  var s = sportOf(p.cat);
  document.getElementById("rImg").src = PIMG(p);
  document.getElementById("rImg").alt = PALT(p);
  document.getElementById("rCat").textContent = s.label + (p.sub ? " • " + subLabel(p.sub) : "");
  document.getElementById("rTime").textContent = p.time;
  document.getElementById("rTitle").textContent = p.title;
  document.getElementById("rBody").innerHTML = (typeof PB!=="undefined" && PB[id]) || p.body || "";
  if(typeof dialog.showModal === "function") dialog.showModal();
}
document.getElementById("closeReader").addEventListener("click", function(){ dialog.close(); });
dialog.addEventListener("click", function(e){ if(e.target===dialog) dialog.close(); });
document.addEventListener("click", function(e){
  var t = e.target.closest("[data-open]");
  if(t){ openPost(parseInt(t.getAttribute("data-open"),10)); return; }
  var ns = e.target.closest("[data-navsub]");
  if(ns){
    var nkey = ns.getAttribute("data-navsub");
    var nsb = subOf(nkey);
    if(nsb) ACTIVE_SPORT = nsb.sport;
    var nsp = ns.getAttribute("data-navsport");
    if(nsp) ACTIVE_SPORT = nsp;
    SPORT_FILTER[ACTIVE_SPORT] = nkey;
    renderNav(); renderSections();
    swapInto(document.querySelector("header.site"), LANG);
    swapInto(document.getElementById("sections"), LANG);
    var secN = document.getElementById("sec-"+ACTIVE_SPORT);
    if(secN) secN.scrollIntoView({behavior:"smooth"});
    return;
  }
  var sg = e.target.closest("[data-subgoto]");
  if(sg){
    var parts = sg.getAttribute("data-subgoto").split(":");
    ACTIVE_SPORT = parts[0];
    SPORT_FILTER[parts[0]] = parts[1];
    renderNav(); renderSubNav(); renderSections();
    swapInto(document.body, LANG);
    var el2 = document.getElementById("sec-"+parts[0]);
    if(el2) el2.scrollIntoView({behavior:"smooth"});
    return;
  }
  var sp = e.target.closest("[data-sport]");
  if(sp){
    e.preventDefault();
    ACTIVE_SPORT = sp.getAttribute("data-sport");
    SPORT_FILTER[ACTIVE_SPORT] = "all";
    renderNav(); renderSubNav(); renderSections();
    swapInto(document.querySelector("header.site"), LANG);
    swapInto(document.getElementById("sections"), LANG);
    swapInto(document.querySelector("footer"), LANG);
    var sec = document.getElementById("sec-"+ACTIVE_SPORT);
    if(sec) sec.scrollIntoView({behavior:"smooth"});
    return;
  }
  var g = e.target.closest("[data-goto]");
  if(g){
    var el = document.getElementById(g.getAttribute("data-goto"));
    if(el) el.scrollIntoView({behavior:"smooth"});
  }
});
/* lead title / photo / "See more" ab real <a href> links hain jo post ke apne page par jate hain —
   is liye un par koi click handler nahi hai; browser khud post page khol deta hai. */

/* search */
var searchRow = document.getElementById("searchRow");
var searchInput = document.getElementById("searchInput");
var resultsSec = document.getElementById("searchResults");
var _stg=document.getElementById("searchToggle"); if(_stg) _stg.addEventListener("click", function(){
  var open = searchRow.classList.toggle("open");
  this.setAttribute("aria-expanded", open ? "true" : "false");
  if(open) searchInput.focus();
});
var _mtg=document.getElementById("menuToggle");
if(_mtg) _mtg.addEventListener("click", function(){
  var panel=document.getElementById("menuPanel");
  var open=panel.hidden;
  panel.hidden=!open;
  this.classList.toggle("open", open);
  this.setAttribute("aria-expanded", open ? "true" : "false");
});
function runSearch(q){
  q = (q||"").trim().toLowerCase();
  if(!q){ resultsSec.classList.remove("open"); return; }
  var found = POSTS.filter(function(p){
    return (p.title+" "+p.dek+" "+sportOf(p.cat).label).toLowerCase().indexOf(q) > -1;
  });
  var html = "";
  found.forEach(function(p){
    html += '<a class="hl" href="'+PURL(p)+'"><span class="sport">'+esc(sportOf(p.cat).label)+'</span><h3>'+esc(p.title)+'</h3></a>';
  });
  document.getElementById("searchList").innerHTML = html || '<p style="color:var(--muted)">Is search me koi post nahi mili. Koi aur lafz try karen — masalan "Cricket", "Pakistan" ya "Carrick".</p>';
  document.getElementById("searchCount").textContent = found.length + (found.length===1 ? " post mili" : " posts milein") + "";
  resultsSec.classList.add("open");
  resultsSec.scrollIntoView({behavior:"smooth", block:"start"});
}
document.getElementById("searchForm").addEventListener("submit", function(e){ e.preventDefault(); runSearch(searchInput.value); });
searchInput.addEventListener("input", function(){ if(!this.value.trim()) resultsSec.classList.remove("open"); });
document.getElementById("clearSearch").addEventListener("click", function(e){
  e.preventDefault(); searchInput.value = ""; resultsSec.classList.remove("open");
  document.getElementById("top").scrollIntoView({behavior:"smooth"});
});

;

/* ===== Urdu script translations: posts (title / dek / body) ===== */
var UR_NOTE = "";


;

/* ===== Urdu script translations: interface / static text ===== */
var SPORT_UR = {cricket:"کرکٹ",psl:"پی ایس ایل",football:"فٹ بال",hockey:"ہاکی",tennis:"ٹینس",badminton:"بیڈمنٹن",kabaddi:"کبڈی / کشتی",boxing:"باکسنگ / ایم ایم اے",athletics:"ایتھلیٹکس"};
var ALT_UR = {cricket:"کرکٹ اسٹیڈیم میں میچ اور ہجوم",psl:"پی ایس ایل میچ — کرکٹ اسٹیڈیم",football:"بڑا فٹ بال اسٹیڈیم",hockey:"فیلڈ ہاکی میچ",tennis:"ٹینس کھلاڑی سروس کرتے ہوئے",badminton:"بیڈمنٹن کورٹ میں کھلاڑی",kabaddi:"روایتی کھیل اور پہلوان",boxing:"باکسنگ اور ایم ایم اے تربیت",athletics:"ایتھلیٹکس ٹریک پر دوڑ"};
var TIME_UR = {"3 min parhai":"3 منٹ پڑھائی","4 min parhai":"4 منٹ پڑھائی","5 min parhai":"5 منٹ پڑھائی","6 min parhai":"6 منٹ پڑھائی"};
var UI_FWD = {
"Matches":"میچز","Series":"سیریز","Records aur Stats":"ریکارڈز اور اعداد و شمار","Terms aur Disclaimer":"شرائط اور دستبرداری",
"Har wicket. Har goal.":"ہر وکٹ۔ ہر گول۔",
"Cricket aur football ki khabrain, match previews, records aur analysis. Asli reporting, fans ke liye likhi hui.":"کرکٹ اور فٹبال کی خبریں، میچ پری ویوز، ریکارڈز اور تجزیے۔ اصل رپورٹنگ، شائقین کے لیے لکھی گئی۔",
"Sections":"سیکشنز","Company":"کمپنی","Hamare Baare Me":"ہمارے بارے میں","Rabta":"رابطہ","Privacy Policy":"پرائیویسی پالیسی",
"© 2026 CricGoals. Tamam huqooq mehfooz hain.":"© 2026 کرک گولز۔ تمام حقوق محفوظ ہیں۔",
"Cric":"کرک","goals":"گولز","Cricgoals":"کرک گولز","Cricgoals — Demo":"کرک گولز — ڈیمو",
"Bilkul Free — Koi Paywall Nahi":"بالکل مفت — کوئی پی وال نہیں","Search":"تلاش کریں",
"Scores • Demo":"اسکور • ڈیمو","DEMO":"ڈیمو","Demo":"ڈیمو","Demo Post":"ڈیمو پوسٹ",
"Ye website ka demo hai — neeche ki posts aur scores sirf misal hain. Asal posts aap ke approve karne ke baad, check ki hui khabron par lagengi.":"یہ ویب سائٹ کا ڈیمو ہے — نیچے کی پوسٹس اور اسکور صرف مثال ہیں۔ اصل پوسٹس آپ کے منظور کرنے کے بعد، جانچ کی ہوئی خبروں پر لگیں گی۔",
"Search Results":"تلاش کے نتائج","✕ Search saaf karen":"✕ تلاش صاف کریں",
"Cricket — Pakistan ke fans ke liye sab se bari khabar hamesha pehle. (Demo tasveer)":"کرکٹ — پاکستان کے شائقین کے لیے سب سے بڑی خبر ہمیشہ پہلے۔ (ڈیمو تصویر)",
"Cricket • Bari Khabar":"کرکٹ • بڑی خبر",
"Cricket aur football ke sab se bare stars — ek hi banner me. (Sheri ki bheji hui tasveer)":"کرکٹ اور فٹ بال کے سب سے بڑے ستارے — ایک ہی بینر میں۔ (شیری کی بھیجی ہوئی تصویر)",
"Series ka poora schedule, team ka elan, aur wo 3 matches jo season ka rukh tay karenge — sab kuch ek hi jagah, asaan Roman Urdu me. Ye demo lead story hai; asal post official schedule check kar ke lagegi.":"سیریز کا مکمل شیڈول، ٹیم کا اعلان، اور وہ 3 میچز جو سیزن کا رخ طے کریں گے — سب کچھ ایک ہی جگہ، آسان اردو میں۔ یہ ڈیمو لیڈ اسٹوری ہے؛ اصل پوسٹ سرکاری شیڈول جانچ کر لگے گی۔",
" — Demo Desk":" — ڈیمو ڈیسک"," — Demo Desk • ":" — ڈیمو ڈیسک • ",
"Taza Tareen":"تازہ ترین","Headlines":"سرخیاں","See all →":"تمام دیکھیں ←","Most Popular":"سب سے مقبول",
"Tareeqa":"طریقہ","Schedule":"شیڈول","CRICKET":"کرکٹ","FOOTBALL":"فٹ بال","HOCKEY":"ہاکی","TENNIS":"ٹینس","ATHLETICS":"ایتھلیٹکس",
" Pakistan 287/6 (50 ov) vs Australia 201/4 (38 ov) — demo score":" پاکستان 287/6 (50 اوور) بمقابلہ آسٹریلیا 201/4 (38 اوور) — ڈیمو اسکور",
" Aaj ka match 8:00 PM — demo fixture":" آج کا میچ رات 8:00 بجے — ڈیمو فکسچر",
" World Cup 2026 tayyariyan jari — demo headline":" ورلڈ کپ 2026 کی تیاریاں جاری — ڈیمو سرخی",
" Nations Cup: Pakistan ka agla match kal — demo fixture":" نیشنز کپ: پاکستان کا اگلا میچ کل — ڈیمو فکسچر",
" Wimbledon draw ka elan jald — demo headline":" ومبلڈن ڈرا کا اعلان جلد — ڈیمو سرخی",
" Arshad Nadeem ki tayyari jari — demo headline":" ارشد ندیم کی تیاری جاری — ڈیمو سرخی",
"Kaam ka flow — step by step":"کام کا طریقہ — مرحلہ بہ مرحلہ",
"Topic aap choose karenge":"موضوع آپ منتخب کریں گے","Roz / haftay me main taza matches aur topics ki list dunga — aap pasand karenge.":"روز / ہفتے میں میں تازہ میچز اور موضوعات کی فہرست دوں گا — آپ پسند کریں گے۔",
"Main post likhunga":"میں پوسٹ لکھوں گا","Title, photo aur poori post Roman Urdu me tayyar kar ke aap ko dikhaoonga.":"عنوان، تصویر اور پوری پوسٹ اردو میں تیار کر کے آپ کو دکھاؤں گا۔",
"Aap approve karenge":"آپ منظور کریں گے","“Theek hai” ya “ye badlo” — aap ke kehne ke baghair koi post live nahi hogi.":"“ٹھیک ہے” یا “یہ بدلو” — آپ کے کہنے کے بغیر کوئی پوسٹ لائیو نہیں ہوگی۔",
"Post website par lagegi":"پوسٹ ویب سائٹ پر لگے گی","Approved post sahi sport section me lagegi — cricket wali cricket me, football wali football me.":"منظور شدہ پوسٹ صحیح اسپورٹس سیکشن میں لگے گی — کرکٹ والی کرکٹ میں، فٹ بال والی فٹ بال میں۔",
"Report milegi":"رپورٹ ملے گی","Haftay baad main bataoonga konsi post sab se zyada parhi gayi, taake agli posts aur behtar hon.":"ہفتے بعد میں بتاؤں گا کون سی پوسٹ سب سے زیادہ پڑھی گئی، تاکہ اگلی پوسٹس اور بہتر ہوں۔",
"Kis ka kya kaam":"کس کا کیا کام",
"Sheri (aap):":"شیری (آپ):","Topic choose karna, post approve karna, aur final faisla — Public karna hai ya nahi.":"موضوع منتخب کرنا، پوسٹ منظور کرنا، اور حتمی فیصلہ — پبلک کرنا ہے یا نہیں۔",
"Main (Muse):":"میں (Muse):","Research, post likhna, photo lagana, website update karna, schedule sambhalna.":"تحقیق، پوسٹ لکھنا، تصویر لگانا، ویب سائٹ اپڈیٹ کرنا، شیڈول سنبھالنا۔",
"Waada:":"وعدہ:","Koi ghalat score ya jhooti khabar nahi — score aur facts check kar ke likhunga.":"کوئی غلط اسکور یا جھوٹی خبر نہیں — اسکور اور حقائق جانچ کر لکھوں گا۔",
"Zaban:":"زبان:","Saari posts asaan Roman Urdu me, taake Pakistan ka har parhne wala samajh sake.":"ساری پوسٹس آسان اردو میں، تاکہ پاکستان کا ہر پڑھنے والا سمجھ سکے۔",
"Har post ka format:":"ہر پوسٹ کا فارمیٹ:","Saaf title, bari photo, pehle paragraph me sab se bari khabar, key points box, aur aakhir me parhne walon se ek sawal.":"صاف عنوان، بڑی تصویر، پہلے پیراگراف میں سب سے بڑی خبر، اہم نکات کا باکس، اور آخر میں پڑھنے والوں سے ایک سوال۔",
"Shuruaat ka mashwara:":"آغاز کا مشورہ:"," Shuru me haftay me 2–3 posts (har martaba alag sport), phir aadat ban jaye to roz 1 post. Jis sport ki posts zyada parhi jayen, us ki posts barha denge.":" شروع میں ہفتے میں 2–3 پوسٹس (ہر مرتبہ الگ کھیل)، پھر عادت بن جائے تو روز 1 پوسٹ۔ جس کھیل کی پوسٹس زیادہ پڑھی جائیں، اس کی پوسٹس بڑھا دیں گے۔",
"Posting Schedule — Misal":"پوسٹنگ شیڈول — مثال",
"Shuru me isi hafta-plan se 2–3 din chun kar post lagegi; jab roz 1 post shuru hogi to poora hafta yahi chalega. Bare tournament (PSL, World Cup) ke dino me schedule usi ke hisab se badal jayega.":"شروع میں اسی ہفتہ پلان سے 2–3 دن چن کر پوسٹ لگے گی؛ جب روز 1 پوسٹ شروع ہوگی تو پورا ہفتہ یہی چلے گا۔ بڑے ٹورنامنٹ (پی ایس ایل، ورلڈ کپ) کے دنوں میں شیڈول اسی کے حساب سے بدل جائے گا۔",
"Pir (Mon)":"پیر (Mon)","Mangal (Tue)":"منگل (Tue)","Budh (Wed)":"بدھ (Wed)","Jumerat (Thu)":"جمعرات (Thu)","Juma (Fri)":"جمعہ (Fri)","Hafta (Sat)":"ہفتہ (Sat)","Itwar (Sun)":"اتوار (Sun)",
"Cricket — weekend matches ka khulasa":"کرکٹ — ویک اینڈ میچز کا خلاصہ","Football — World Cup / league preview":"فٹ بال — ورلڈ کپ / لیگ پیش نظارہ","Hockey ya Tennis — bari khabar":"ہاکی یا ٹینس — بڑی خبر","Athletics / Khiladi Kahani":"ایتھلیٹکس / کھلاڑی کہانی","Cricket — weekend preview":"کرکٹ — ویک اینڈ پیش نظارہ","Kabaddi / Boxing — weekend special":"کبڈی / باکسنگ — ویک اینڈ اسپیشل","Sab sports — haftay ki top 5 khabrain":"تمام کھیل — ہفتے کی اہم 5 خبریں",
"Ek zaroori baat: upar wali demo posts ke score aur waqiat misal ke liye hain. Asal website par sirf wohi khabar lagegi jo check ki hui ho — aur har post pehle aap ko dikha kar approve karwayi jayegi, bilkul aap ke purane usool ke mutabiq.":"ایک ضروری بات: اوپر والی ڈیمو پوسٹس کے اسکور اور واقعات مثال کے لیے ہیں۔ اصل ویب سائٹ پر صرف وہی خبر لگے گی جو جانچ کی ہوئی ہو — اور ہر پوسٹ پہلے آپ کو دکھا کر منظور کروائی جائے گی، بالکل آپ کے پرانے اصول کے مطابق۔",
"Har khel, har khabar — asaan Roman Urdu me. Cricket pehle, lekin duniya bhar ke saare sports ek hi jagah.":"ہر کھیل، ہر خبر — آسان اردو میں۔ کرکٹ پہلے، لیکن دنیا بھر کے تمام کھیل ایک ہی جگہ۔",
"Sports":"کھیل","Bare Tournaments":"بڑے ٹورنامنٹس","Website":"ویب سائٹ","Is Demo Ke Baare Me":"اس ڈیمو کے بارے میں",
"FIFA World Cup":"فیفا ورلڈ کپ","Wimbledon":"ومبلڈن","Olympics":"اولمپکس","Kabaddi World Cup":"کبڈی ورلڈ کپ",
"Posting Schedule":"پوسٹنگ شیڈول","Sab Se Upar ↑":"سب سے اوپر ↑",
"Saari posts demo (misal) hain":"ساری پوسٹس ڈیمو (مثال) ہیں","Asal posts approval ke baad lagengi":"اصل پوسٹس منظوری کے بعد لگیں گی","Zaban: Roman Urdu":"زبان: اردو / رومن اردو","Bilkul free — koi paywall nahi":"بالکل مفت — کوئی پی وال نہیں",
"Agla step: pehli asal post kis sport par ho? Aap batayen, main tayyar kar ke approval ke liye bhej dunga.":"اگلا قدم: پہلی اصل پوسٹ کس کھیل پر ہو؟ آپ بتائیں، میں تیار کر کے منظوری کے لیے بھیج دوں گا۔",
"Is search me koi post nahi mili. Koi aur lafz try karen — masalan \"Cricket\", \"Pakistan\" ya \"Carrick\".":"اس تلاش میں کوئی پوسٹ نہیں ملی۔ کوئی اور لفظ آزمائیں — مثال کے طور پر “کرکٹ”، “پاکستان” یا “کیرک”۔",
" Aaj ka match 7:30 PM — demo fixture":" آج کا میچ شام 7:30 بجے — ڈیمو فکسچر",
" Haftay ke bare matches ka preview tayyar — demo headline":" ہفتے کے بڑے میچز کا پیش نظارہ تیار — ڈیمو سرخی",
" Knockout stage shuru — demo headline":" ناک آؤٹ مرحلہ جاری — ڈیمو سرخی",
"PREMIER LEAGUE":"پریمیئر لیگ","CHAMPIONS LEAGUE":"چیمپئنز لیگ",
"Premier League":"پریمیئر لیگ","Champions League":"چیمپئنز لیگ",
"Cricket — PSL / IPL khaas":"کرکٹ — پی ایس ایل / آئی پی ایل خصوصی",
"Football — Champions League / La Liga kahani":"فٹ بال — چیمپئنز لیگ / لا لیگا کہانی",
"Cricket — Test / ODI khaas":"کرکٹ — ٹیسٹ / ون ڈے خصوصی",
"Cricket aur Football — haftay ki top 5 khabrain":"کرکٹ اور فٹ بال — ہفتے کی اہم 5 خبریں",
"Cricket aur football — har league, har khabar, asaan zaban me.":"کرکٹ اور فٹ بال — ہر لیگ، ہر خبر، آسان زبان میں۔",
"Bari Khabrain":"اہم خبریں",
" — News Desk":" — نیوز ڈیسک"," — News Desk • ":" — نیوز ڈیسک • ",
"Saud Shakeel, jis ke 93 ne Pakistan ki innings ko Rawalpindi me thaame rakha. (File tasveer: Wikimedia Commons)":"سعود شکیل، جن کے 93 نے راولپنڈی میں پاکستان کی اننگز کو تھامے رکھا۔ (فائل تصویر: Wikimedia Commons)",
"Cricgoals Ke Baare Me":"کرک گولز کے بارے میں",
"Sirf check ki hui khabar — reports ko reports likha jata hai":"صرف جانچ کی ہوئی خبر — رپورٹس کو رپورٹس لکھا جاتا ہے",
"Har post publish hone se pehle approve hoti hai":"ہر پوسٹ شائع ہونے سے پہلے منظور ہوتی ہے",
"Cricket aur football ki khabrain, publish se pehle check kar ke — English, Roman Urdu aur Urdu me.":"کرکٹ اور فٹ بال کی خبریں، اشاعت سے پہلے جانچ کر — انگریزی، رومن اردو اور اردو میں۔",
"Ek zaroori baat: Cricgoals par har score aur kahani publish hone se pehle check hoti hai — aur jo cheez sirf report ho, use wazeh tor par report likha jata hai jab tak confirm na ho.":"ایک ضروری بات: کرک گولز پر ہر اسکور اور کہانی اشاعت سے پہلے جانچ ہوتی ہے — اور جو چیز صرف رپورٹ ہو، اسے واضح طور پر رپورٹ لکھا جاتا ہے جب تک تصدیق نہ ہو۔"
};

;

/* ===== Trilingual switch: English (default) / Roman Urdu / Urdu script ===== */
var LOOKUP = {};
function addRec(en, ro, ur){
  var rec = {en:en, roman:ro, urdu:ur};
  [en, ro, ur].forEach(function(v){ if(v && !(v in LOOKUP)) LOOKUP[v] = rec; });
}
(function(){
  var k;
  for(k in UI_FWD) addRec(UI_EN[k] || k, k, UI_FWD[k]);
  SPORTS.forEach(function(s){
    addRec(s.label, s.label, SPORT_UR[s.key] || s.label);
    addRec(ALT_EN[s.key] || s.alt, s.alt, ALT_UR[s.key] || s.alt);
  });
  SUBS.forEach(function(sb){ addRec(sb.label, sb.label, SUB_UR[sb.key] || sb.label); });
  GROUPS.forEach(function(g){ addRec(g.en, g.roman, g.ur); });
  addPostRecs();
  addRec("All", "Sab", "تمام");
  addRec("Cricket and football stars collage — the site's main banner", "Cricket aur football stars ki collage — site ki main banner tasveer", "کرکٹ اور فٹ بال ستاروں کی کولاج — سائٹ کی مرکزی بینر تصویر");
  for(k in TIME_UR) addRec(TIME_EN[k] || k, k, TIME_UR[k]);
})();
function addPostRecs(){
  if(typeof POSTS==="undefined") return;
  POSTS.forEach(function(p){ if(POST_ALT_EN[p.id]) addRec(POST_ALT_EN[p.id], POST_ALT_RO[p.id], POST_ALT_UR[p.id]); });
  POSTS.forEach(function(p){
    var e = ENP[p.id], u = (typeof URP!=="undefined" ? URP[p.id] : null);
    if(e && u){ addRec(e.t, p.title, u.t); addRec(e.d, p.dek, u.d); }
  });
}
document.addEventListener("DOMContentLoaded", addPostRecs);
function swapInto(root, target){
  if(!root) return;
  var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: function(node){
      var par = node.parentNode;
      if(!par) return NodeFilter.FILTER_REJECT;
      var tag = par.tagName;
      if(tag === "SCRIPT" || tag === "STYLE") return NodeFilter.FILTER_REJECT;
      if(par.closest && par.closest(".lang-switch")) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  var nodes = [], n;
  while((n = walker.nextNode())) nodes.push(n);
  nodes.forEach(function(node){
    var v = node.nodeValue;
    if(!v || !v.trim()) return;
    var rec = LOOKUP[v];
    if(rec){ node.nodeValue = rec[target]; return; }
    var t = v.trim();
    rec = LOOKUP[t];
    if(rec) node.nodeValue = v.replace(t, rec[target]);
  });
  if(root.querySelectorAll) root.querySelectorAll("img[alt]").forEach(function(img){
    var rec = LOOKUP[img.alt];
    if(rec) img.alt = rec[target];
  });
}
function styleSwitcher(){
  var _lc=document.getElementById("langCycle");
  if(_lc) _lc.textContent = LANG==="en" ? "اردو" : LANG==="urdu" ? "Roman Urdu" : "English";
  document.querySelectorAll(".lang-switch button").forEach(function(b){
    var on = b.getAttribute("data-lang") === LANG;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
}
function setLang(lang){
  if(lang==="urdu" && !document.getElementById("nastaliqCss")){ var _l=document.createElement("link"); _l.id="nastaliqCss"; _l.rel="stylesheet"; _l.href="https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;500;600;700&display=swap"; document.head.appendChild(_l); }
  if(lang==="urdu" && typeof URP==="undefined"){ var _s=document.createElement("script"); _s.src="https://cricgoals.online/posts-ur.js?v=20261210a"; _s.onload=function(){ setLang("urdu"); }; document.head.appendChild(_s); return; }
  if(lang === LANG){ styleSwitcher(); return; }
  LANG = lang;
  renderAll();
  swapInto(document.body, lang);
  document.documentElement.dir = lang === "urdu" ? "rtl" : "ltr";
  document.documentElement.lang = lang === "en" ? "en" : "ur";
  document.body.classList.toggle("urdu", lang === "urdu");
  document.title = TITLES[lang];
  var si = document.getElementById("searchInput");
  if(si) si.placeholder = PH[lang];
  var st = document.getElementById("searchToggle");
  if(st) st.setAttribute("aria-label", ARIA_SEARCH[lang]);
  var cr = document.getElementById("closeReader");
  if(cr) cr.setAttribute("aria-label", ARIA_CLOSE[lang]);
  styleSwitcher();
  var dlg = document.getElementById("reader");
  if(dlg && dlg.open && typeof _curPost === "number"){ dlg.close(); openPost(_curPost); }
  if(si && si.value.trim() && document.getElementById("searchResults").classList.contains("open")) runSearch(si.value);
}
document.querySelectorAll(".lang-switch button").forEach(function(b){
  b.addEventListener("click", function(){ setLang(b.getAttribute("data-lang")); });
});
var _lc=document.getElementById("langCycle");
if(_lc) _lc.addEventListener("click", function(){
  var order=["en","urdu","roman"];
  setLang(order[(order.indexOf(LANG)+1)%3]);
});

/* reader: post in the current language */
var _openPostOrig = openPost;
var _curPost = null;
openPost = function(id){
  if(typeof PB==="undefined"){ ensureBodies(function(){ openPost(id); }); }
  _openPostOrig(id);
  _curPost = id;
  var p = byId(id); if(!p) return;
  var capEl = document.getElementById("rCaption");
  if(capEl){ if(POST_CAP[id]){ capEl.textContent = PALT(p); capEl.hidden = false; } else { capEl.textContent = ""; capEl.hidden = true; } }
  if(LANG === "en"){
    var e = ENP[id];
    if(e){
      document.getElementById("rTitle").textContent = e.t;
      document.getElementById("rBody").innerHTML = EN_NOTE + ((typeof ENB!=="undefined" && ENB[id]) || e.b || "");
    }
    document.getElementById("rCat").textContent = sportOf(p.cat).label + (p.sub ? " • " + subLabel(p.sub) : "");
    document.getElementById("rTime").textContent = TIME_EN[p.time] || p.time;
    document.getElementById("rImg").alt = POST_ALT_EN[p.id] || ALT_EN[p.cat] || document.getElementById("rImg").alt;
    swapInto(document.getElementById("reader"), "en");
  } else if(LANG === "urdu"){
    var u = URP[id];
    if(u){
      document.getElementById("rTitle").textContent = u.t;
      document.getElementById("rCat").textContent = (SPORT_UR[p.cat] || p.cat) + (p.sub ? " • " + (SUB_UR[p.sub] || subLabel(p.sub)) : "");
      document.getElementById("rTime").textContent = TIME_UR[p.time] || p.time;
      document.getElementById("rBody").innerHTML = UR_NOTE + ((typeof URB!=="undefined" && URB[id]) || u.b || "");
      document.getElementById("rImg").alt = POST_ALT_UR[p.id] || ALT_UR[p.cat] || document.getElementById("rImg").alt;
    }
    swapInto(document.getElementById("reader"), "urdu");
  }
};

/* search: poori website search hoti hai — har post ka title, dek aur body (teenon zubaanon me),
   plus About/Contact/Privacy/Terms pages. Har lafz alag match hota hai, poora jumla zaroori nahi. */
var _runSearchOrig = runSearch;
var _bodyTextCache = {};
function _stripTags(html){
  return (html || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").toLowerCase();
}
function _postBodyText(id){
  if(_bodyTextCache[id]) return _bodyTextCache[id];
  var t = "";
  if(typeof PB !== "undefined" && PB[id]) t += " " + _stripTags(PB[id]);
  if(typeof ENB !== "undefined" && ENB[id]) t += " " + _stripTags(ENB[id]);
  if(typeof URB !== "undefined" && URB[id]) t += " " + _stripTags(URB[id]);
  _bodyTextCache[id] = t;
  return t;
}
var SEARCH_PAGES = [
  {title:"Home", url:"https://cricgoals.online/", keys:"home homepage cricgoals cricket football news"},
  {title:"About Us", url:"https://cricgoals.online/about", keys:"about us about cricgoals sheryar khan who we are"},
  {title:"Contact", url:"https://cricgoals.online/contact", keys:"contact email message form rabta"},
  {title:"Privacy Policy", url:"https://cricgoals.online/privacy", keys:"privacy policy cookies adsense google data"},
  {title:"Terms & Disclaimer", url:"https://cricgoals.online/terms", keys:"terms disclaimer conditions"}
];
runSearch = function(q, noScroll){
  q = (q || "").trim().toLowerCase();
  var resultsSec = document.getElementById("searchResults");
  if(!q){ resultsSec.classList.remove("open"); return; }
  ensureBodies(function(){
    var tokens = q.split(/\s+/).filter(Boolean);
    function matches(hay){
      for(var i=0;i<tokens.length;i++){ if(hay.indexOf(tokens[i]) === -1) return false; }
      return true;
    }
    var scored = [];
    POSTS.forEach(function(p){
      var e = ENP[p.id] || {t:"", d:""};
      var u = (typeof URP !== "undefined" && URP[p.id]) || {t:"", d:""};
      var titleHay = (p.title + " " + e.t + " " + u.t).toLowerCase();
      var dekHay = (p.dek + " " + e.d + " " + u.d).toLowerCase();
      var metaHay = (sportOf(p.cat).label + " " + (p.sub ? subLabel(p.sub) + " " + (SUB_UR[p.sub] || "") : "") + " " + (SPORT_UR[p.cat] || "") + " " + p.time + " " + PURL(p).replace(/[-/]/g, " ")).toLowerCase();
      var bodyHay = _postBodyText(p.id);
      var score = -1;
      if(matches(titleHay)) score = 0;
      else if(matches(titleHay + " " + dekHay + " " + metaHay)) score = 1;
      else if(matches(titleHay + " " + dekHay + " " + metaHay + bodyHay)) score = 2;
      if(score > -1) scored.push({p:p, score:score});
    });
    scored.sort(function(a,b){ return a.score - b.score; });
    var html = "";
    scored.forEach(function(r){
      var p = r.p;
      html += '<a class="hl" href="' + PURL(p) + '"><span class="sport">' + esc(CATLABEL(p)) + '</span><h3>' + esc(PT(p)) + '</h3></a>';
    });
    var pageHits = SEARCH_PAGES.filter(function(pg){ return matches((pg.title + " " + pg.keys).toLowerCase()); });
    pageHits.forEach(function(pg){
      html += '<a class="hl" href="' + pg.url + '"><span class="sport">Page</span><h3>' + esc(pg.title) + '</h3></a>';
    });
    var none = LANG === "en"
      ? '<p style="color:var(--muted)">No post found for this search. Try another word — for example "Cricket", "Pakistan" or "Carrick".</p>'
      : LANG === "urdu"
      ? '<p style="color:var(--muted)">اس تلاش میں کوئی پوسٹ نہیں ملی۔ کوئی اور لفظ آزمائیں — مثال کے طور پر “کرکٹ”، “پاکستان” یا “کیرک”۔</p>'
      : '<p style="color:var(--muted)">Is search me koi post nahi mili. Koi aur lafz try karen — masalan "Cricket", "Pakistan" ya "Carrick".</p>';
    document.getElementById("searchList").innerHTML = html || none;
    var n = scored.length + pageHits.length;
    document.getElementById("searchCount").textContent = LANG === "en"
      ? n + (n === 1 ? " result found" : " results found") + ""
      : LANG === "urdu"
      ? n + (n === 1 ? " نتیجہ ملا" : " نتائج ملے") + ""
      : n + (n === 1 ? " result mila" : " results milein") + "";
    resultsSec.classList.add("open");
    if(!noScroll) resultsSec.scrollIntoView({behavior:"smooth", block:"start"});
  });
};
var _searchDebounce = null;
searchInput.addEventListener("input", function(){
  var v = this.value;
  if(_searchDebounce) clearTimeout(_searchDebounce);
  if(!v.trim()) return;
  _searchDebounce = setTimeout(function(){ runSearch(v, true); }, 350);
});

styleSwitcher();
var _rendered=false;
function _firstRender(){ if(_rendered || typeof POSTS==="undefined") return; _rendered=true; renderAll(); }
function _scheduleRender(){ if(window.requestIdleCallback){ requestIdleCallback(_firstRender,{timeout:900}); } else { setTimeout(_firstRender,200); } }
_scheduleRender();
document.addEventListener('DOMContentLoaded',_scheduleRender);

;

/* ===== Trilingual helpers — About / Contact / Privacy pages ke liye ===== */
function L3(en, roman, urdu){ return {en:en, roman:roman, urdu:urdu}; }
function pick(o){ return typeof o === "string" ? o : (o[LANG] || o.en); }

;

/* ===== Info pages: About (3 languages) / Contact (3 languages) / Privacy Policy (English) ===== */
var PG = {
  back: L3("← Back to home", "← Wapas — home page", "← واپس — ہوم پیج"),
  aboutTitle: L3("About Cricgoals", "Cricgoals ke baare me", "کرک گولز کے بارے میں"),
  aboutBody: [
    L3("<h2>Who We Are</h2><p><strong>Cricgoals</strong> is an independent <strong>global sports news platform</strong> dedicated to cricket and football. We publish match reports, live scores, expert analysis and player profiles for fans in every corner of the world — clearly written, quickly updated, and always free to read.</p>",
       "<h2>Hum Kaun Hain</h2><p><strong>Cricgoals</strong> ek azaad <strong>global sports news platform</strong> hai jo cricket aur football ke liye waqf hai. Hum duniya bhar ke fans ke liye match reports, live scores, tajziya aur player profiles publish karte hain — saaf tehreer, tez updates, aur hamesha bilkul free.</p>",
       "<h2>ہم کون ہیں</h2><p><strong>کرک گولز</strong> ایک آزاد <strong>عالمی اسپورٹس نیوز پلیٹ فارم</strong> ہے جو کرکٹ اور فٹ بال کے لیے وقف ہے۔ ہم دنیا بھر کے شائقین کے لیے میچ رپورٹس، لائیو اسکورز، تجزیے اور کھلاڑیوں کے پروفائل شائع کرتے ہیں — صاف تحریر، تیز اپڈیٹس، اور ہمیشہ بالکل مفت۔</p>"),
    L3("<p>Cricgoals was founded by <strong>Sheryar Khan</strong> with a simple conviction: great sports journalism should be open to everyone, everywhere. What began as one fan's passion for the game has grown into a platform followed by readers in countries across the world.</p>",
       "<p>Cricgoals ko <strong>Sheryar Khan</strong> ne is yaqeen ke saath shuru kiya ke behtareen sports journalism har kisi ke liye, har jagah, khula hona chahiye. Jo cheez ek fan ke junoon se shuru hui, wo aaj ek aisa platform ban gayi hai jise duniya bhar ke mukhtalif mulkon ke parhne wale follow karte hain.</p>",
       "<p>کرک گولز کو <strong>شیریار خان</strong> نے اس یقین کے ساتھ شروع کیا کہ بہترین اسپورٹس جرنلزم ہر کسی کے لیے، ہر جگہ، کھلا ہونا چاہیے۔ جو چیز ایک مداح کے جنون سے شروع ہوئی، وہ آج ایک ایسا پلیٹ فارم بن گئی ہے جسے دنیا بھر کے مختلف ملکوں کے قارئین فالو کرتے ہیں۔</p>"),
    L3("<h2>What We Cover</h2><p>Our coverage spans the two games the world loves most. In <strong>cricket</strong>: international series, Test matches, ODIs and T20 internationals, and the world's leading leagues — including the PSL, IPL, Big Bash League, CPL, ILT20, BPL and WPL — together with the ICC Cricket World Cup, the T20 World Cup, the Champions Trophy and The Ashes. In <strong>football</strong>: the FIFA World Cup, the Premier League, La Liga and the UEFA Champions League. Alongside the news, our live scores service, match analysis and detailed player profiles keep fans connected to every turning point of every game.</p>",
       "<h2>Hum Kya Cover Karte Hain</h2><p>Hamari coverage duniya ke do sab se pasandeeda khailon par hai. <strong>Cricket</strong> me: international series, Test matches, ODIs aur T20 internationals, aur duniya ki mashhoor leagues — PSL, IPL, Big Bash League, CPL, ILT20, BPL aur WPL — saath me ICC Cricket World Cup, T20 World Cup, Champions Trophy aur The Ashes. <strong>Football</strong> me: FIFA World Cup, Premier League, La Liga aur UEFA Champions League. Khabron ke saath saath hamari live scores service, match tajziya aur tafseeli player profiles fans ko har match ke har ahem mor se jode rakhte hain.</p>",
       "<h2>ہم کیا کور کرتے ہیں</h2><p>ہماری کوریج دنیا کے دو سب سے پسندیدہ کھیلوں پر ہے۔ <strong>کرکٹ</strong> میں: بین الاقوامی سیریز، ٹیسٹ میچز، ون ڈے اور ٹی ٹوئنٹی انٹرنیشنل، اور دنیا کی مشہور لیگز — پی ایس ایل، آئی پی ایل، بگ بیش لیگ، سی پی ایل، آئی ایل ٹی ٹوئنٹی، بی پی ایل اور ڈبلیو پی ایل — ساتھ میں آئی سی سی کرکٹ ورلڈ کپ، ٹی ٹوئنٹی ورلڈ کپ، چیمپئنز ٹرافی اور دی ایشز۔ <strong>فٹ بال</strong> میں: فیفا ورلڈ کپ، پریمیئر لیگ، لا لیگا اور یوئیفا چیمپئنز لیگ۔ خبروں کے ساتھ ساتھ ہماری لائیو اسکورز سروس، میچ تجزیے اور تفصیلی کھلاڑی پروفائلز شائقین کو ہر میچ کے ہر اہم موڑ سے جوڑے رکھتے ہیں۔</p>"),
    L3("<h2>Our Mission</h2><p>Our mission is simple: to make trustworthy, high-quality sports coverage available to every fan, free of charge and free of paywalls. We believe a fan in Karachi, London, Toronto or Sydney deserves the same fast, accurate and enjoyable reading experience — so we write in plain, clear language that puts the game first and respects the reader's time.</p>",
       "<h2>Hamara Mission</h2><p>Hamara mission saada hai: har fan tak bharose ke qabil, aala mayaar ki sports coverage bilkul free pohchana — baghair kisi paywall ke. Hamara yaqeen hai ke Karachi, London, Toronto ya Sydney ka fan ek jaisi tez, durust aur dilchasp parhai ka haqdaar hai — is liye hum saada aur saaf zaban me likhte hain, jahan khail sab se pehle aur parhne wale ka waqt sab se ahem hota hai.</p>",
       "<h2>ہمارا مشن</h2><p>ہمارا مشن سادہ ہے: ہر شائق تک قابلِ بھروسا، اعلیٰ معیار کی اسپورٹس کوریج بالکل مفت پہنچانا — بغیر کسی پے وال کے۔ ہمارا یقین ہے کہ کراچی، لندن، ٹورنٹو یا سڈنی کا شائق ایک جیسی تیز، درست اور دلچسپ پڑھائی کا حق دار ہے — اس لیے ہم سادہ اور صاف زبان میں لکھتے ہیں، جہاں کھیل سب سے پہلے اور قاری کا وقت سب سے اہم ہوتا ہے۔</p>"),
    L3("<h2>Our Editorial Standards</h2><p>Accuracy comes first. Scores, fixtures and facts are checked against official sources before anything is published, and if we ever get something wrong, we correct it openly. We report fairly and without bias: facts are kept separate from opinion, and confirmed news is never mixed with rumour. Where a story rests on a source, we say so — our readers should always know what is established, and what is not yet confirmed.</p>",
       "<h2>Hamare Tahreeri Usool</h2><p>Durustgi sab se pehle hai. Scores, fixtures aur facts publish hone se pehle official sources se check kiye jate hain, aur agar kabhi ghalti ho jaye to hum use khule tor par durust karte hain. Hum insaf ke saath aur baghair tarafdaari ke report karte hain: facts ko raye se alag rakha jata hai, aur confirm khabar ko afwah ke saath kabhi nahi milaya jata. Jahan kahani kisi source par mabni ho, hum ye batate hain — hamare parhne walon ko hamesha pata hona chahiye ke kya sabit hai aur kya abhi confirm nahi.</p>",
       "<h2>ہمارے ادارتی معیار</h2><p>درستگی سب سے پہلے ہے۔ اسکورز، فکسچرز اور حقائق شائع ہونے سے پہلے سرکاری ذرائع سے چیک کیے جاتے ہیں، اور اگر کبھی غلطی ہو جائے تو ہم اسے کھلے طور پر درست کرتے ہیں۔ ہم انصاف کے ساتھ اور بغیر طرف داری کے رپورٹ کرتے ہیں: حقائق کو رائے سے الگ رکھا جاتا ہے، اور تصدیق شدہ خبر کو افواہ کے ساتھ کبھی نہیں ملایا جاتا۔ جہاں کہانی کسی ذریعے پر مبنی ہو، ہم یہ بتاتے ہیں — ہمارے قارئین کو ہمیشہ معلوم ہونا چاہیے کہ کیا ثابت ہے اور کیا ابھی تصدیق شدہ نہیں۔</p>"),
    L3("<h2>Languages</h2><p>Sport is a global language, and so is Cricgoals. Every part of the site — scores, headlines, articles and player profiles — is available in <strong>three languages: English, Roman Urdu and Urdu</strong>, so that fans across South Asia, the worldwide South Asian diaspora, and readers everywhere else can follow the game in the language they are most comfortable with. Use the language switcher at the top of any page to change language at any time.</p>",
       "<h2>Zabanen</h2><p>Khail ek aalmi zaban hai, aur Cricgoals bhi. Site ka har hissa — scores, headlines, mazameen aur player profiles — <strong>teen zabanon me dastiyab hai: English, Roman Urdu aur Urdu</strong>, taake South Asia ke fans, duniya bhar me abad South Asian diaspora, aur har jagah ke parhne wale usi zaban me khail follow kar saken jis me unhen sab se zyada asani ho. Kisi bhi page ke upar diye gaye language switcher se jab chahen zaban badal lein.</p>",
       "<h2>زبانیں</h2><p>کھیل ایک عالمی زبان ہے، اور کرک گولز بھی۔ سائٹ کا ہر حصہ — اسکورز، سرخیاں، مضامین اور کھلاڑی پروفائلز — <strong>تین زبانوں میں دستیاب ہے: انگریزی، رومن اردو اور اردو</strong>، تاکہ جنوبی ایشیا کے شائقین، دنیا بھر میں آباد جنوبی ایشیائی برادری، اور ہر جگہ کے قارئین اسی زبان میں کھیل کو فالو کر سکیں جس میں انہیں سب سے زیادہ آسانی ہو۔ کسی بھی پیج کے اوپر دیے گئے زبان کے سوئچر سے جب چاہیں زبان بدل لیں۔</p>")
  ],
  contactTitle: L3("Contact", "Rabta karen", "رابطہ کریں"),
  contactIntro: L3("Have a question, a correction, or a topic you want us to cover? Send a message with the form below and we will get back to you.",
                   "Koi sawal hai, koi ghalti nazar aayi, ya koi topic hai jis par aap post chahte hain? Neeche wale form se paigham bhejen, hum jawab denge.",
                   "کوئی سوال ہے، کوئی غلطی نظر آئی، یا کوئی موضوع ہے جس پر آپ پوسٹ چاہتے ہیں؟ نیچے والے فارم سے پیغام بھیجیں، ہم جواب دیں گے۔"),
  cEmailLine: L3("You can also email us directly at:", "Aap humen seedha email bhi kar sakte hain:", "آپ ہمیں سیدھا ای میل بھی کر سکتے ہیں:"),
  cName: L3("Name", "Naam", "نام"),
  cEmail: L3("Email", "Email", "ای میل"),
  cMessage: L3("Message", "Paigham", "پیغام"),
  cSend: L3("Send message", "Paigham bhejen", "پیغام بھیجیں"),
  cNote: L3("Your message is sent straight to our inbox at sheryarwaxir68@gmail.com — we will reply to the email address you give above.",
            "Aap ka paigham seedha hamare inbox sheryarwaxir68@gmail.com par jata hai — hum aap ke diye hue email address par jawab denge.",
            "آپ کا پیغام سیدھا ہمارے ان باکس sheryarwaxir68@gmail.com پر جاتا ہے — ہم آپ کے دیے ہوئے ای میل ایڈریس پر جواب دیں گے۔"),
  cSending: L3("Sending…", "Bhej rahe hain…", "بھیج رہے ہیں…"),
  cError: L3("Sorry — your message could not be sent. Please try again, or email us directly at sheryarwaxir68@gmail.com.",
             "Maazrat — aap ka paigham nahi gaya. Baraye meherbani dobara koshish karen, ya humein seedha sheryarwaxir68@gmail.com par email karen.",
             "معذرت — آپ کا پیغام نہیں گیا۔ براہ کرم دوبارہ کوشش کریں، یا ہمیں سیدھا sheryarwaxir68@gmail.com پر ای میل کریں۔"),
  cFill: L3("Please fill in all three fields (name, email and message).",
            "Baraye meherbani teeno khaane bhar dein (naam, email aur paigham).",
            "براہ کرم تینوں خانے بھر دیں (نام، ای میل اور پیغام)۔"),
  cBadEmail: L3("Please enter a valid email address so we can reply to you.",
                "Baraye meherbani sahi email address likhen taake hum jawab de saken.",
                "براہ کرم درست ای میل ایڈریس لکھیں تاکہ ہم جواب دے سکیں۔"),
  cDone: L3("<b>Thank you!</b> Your message has been sent — we will reply to your email address soon.",
            "<b>Shukriya!</b> Aap ka paigham bhej diya gaya hai — hum jald aap ke email par jawab denge.",
            "<b>شکریہ!</b> آپ کا پیغام بھیج دیا گیا ہے — ہم جلد آپ کے ای میل پر جواب دیں گے۔")
};
var PAGE_OPEN = null;
function homeEls(){
  return [document.querySelector(".ticker"), document.querySelector(".demo-strip"),
          document.querySelector("main")];
}
function renderPages(){
  document.getElementById("aboutTitle").textContent = pick(PG.aboutTitle);
  document.getElementById("aboutBody").innerHTML = PG.aboutBody.map(function(p){ return pick(p); }).join("");
  document.getElementById("contactTitle").textContent = pick(PG.contactTitle);
  document.getElementById("contactIntro").textContent = pick(PG.contactIntro);
  document.getElementById("contactEmailLabel").textContent = pick(PG.cEmailLine);
  document.querySelector('[data-clabel="name"]').textContent = pick(PG.cName);
  document.querySelector('[data-clabel="email"]').textContent = pick(PG.cEmail);
  document.querySelector('[data-clabel="message"]').textContent = pick(PG.cMessage);
  document.getElementById("cfSubmit").textContent = pick(PG.cSend);
  document.getElementById("contactNote").textContent = pick(PG.cNote);
  document.querySelectorAll("[data-back]").forEach(function(b){ b.textContent = pick(PG.back); });
}
function showPage(name){
  PAGE_OPEN = name;
  homeEls().forEach(function(el){ if(el) el.hidden = true; });
  document.getElementById("pageWrap").hidden = false;
  ["about","contact","privacy"].forEach(function(p){
    document.getElementById("page-" + p).hidden = p !== name;
  });
  window.scrollTo(0, 0);
}
function closePage(){
  PAGE_OPEN = null;
  document.getElementById("pageWrap").hidden = true;
  homeEls().forEach(function(el){ if(el) el.hidden = false; });
  window.scrollTo(0, 0);
}
document.addEventListener("click", function(e){
  var pb = e.target.closest("[data-page]");
  if(pb){ showPage(pb.getAttribute("data-page")); return; }
  if(e.target.closest("[data-back]")){ closePage(); return; }
  if(PAGE_OPEN && e.target.closest('a[href^="#"]')) closePage();
});
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  var form = this;
  var name = document.getElementById("cfName").value.trim();
  var email = document.getElementById("cfEmail").value.trim();
  var msg = document.getElementById("cfMsg").value.trim();
  var done = document.getElementById("formDone");
  var btn = document.getElementById("cfSubmit");
  done.classList.add("show");
  if(!name || !email || !msg){ done.innerHTML = pick(PG.cFill); done.scrollIntoView({behavior:"smooth", block:"nearest"}); return; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ done.innerHTML = pick(PG.cBadEmail); done.scrollIntoView({behavior:"smooth", block:"nearest"}); return; }
  btn.disabled = true;
  btn.textContent = pick(PG.cSending);
  var body = new URLSearchParams();
  body.append("name", name);
  body.append("email", email);
  body.append("_replyto", email);
  body.append("message", msg);
  fetch("https://formspree.io/f/xqpqzpwz", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", "Accept": "application/json" },
    body: body.toString()
  }).then(function(res){
    btn.disabled = false;
    btn.textContent = pick(PG.cSend);
    if(res.ok){
      done.innerHTML = pick(PG.cDone);
      form.reset();
    } else {
      done.innerHTML = pick(PG.cError);
    }
    done.scrollIntoView({behavior:"smooth", block:"nearest"});
  }).catch(function(){
    btn.disabled = false;
    btn.textContent = pick(PG.cSend);
    done.innerHTML = pick(PG.cError);
    done.scrollIntoView({behavior:"smooth", block:"nearest"});
  });
});
renderPages();
var _setLangPg = setLang;
setLang = function(lang){ _setLangPg(lang); renderPages(); };

