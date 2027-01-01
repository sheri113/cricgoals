
/* ===== Language state (default: English) + English data ===== */
var LANG = "en";
var EN_NOTE = "";
var TIME_EN = {"3 min parhai":"3 min read","4 min parhai":"4 min read","5 min parhai":"5 min read","6 min parhai":"6 min read"};
var ALT_EN = {cricket:"Cricket match and crowd in a stadium",football:"Large football stadium"};
var PH = {en:"Search posts… for example: ILT20, Test series, Premier League", roman:"Post dhunden… masalan: ILT20, Test series, Premier League", urdu:"پوسٹ تلاش کریں… مثال: آئی ایل ٹی 20، ٹیسٹ سیریز، پریمیئر لیگ"};
var TITLES = {en:"Cricgoals — Cricket and Football News", roman:"Cricgoals — Cricket aur Football Khabrain", urdu:"کرک گولز — کرکٹ اور فٹ بال خبریں"};
var ARIA_SEARCH = {en:"Open search", roman:"Search kholen", urdu:"تلاش کھولیں"};
var ARIA_CLOSE = {en:"Close", roman:"Band karen", urdu:"بند کریں"};
var SEEALL = {en:"See all →", roman:"See all →", urdu:"تمام دیکھیں ←"};
var SEEMORE = {en:"See more", roman:"See more", urdu:"مزید دیکھیں"};

var UI_EN = {
"Records aur Stats":"Records & Stats","Terms aur Disclaimer":"Terms & Disclaimer",
"Editor ki Pasand":"Editor's Picks",
"Har wicket. Har goal.":"Every wicket. Every goal.",
"Cricket aur football ki khabrain, match previews, records aur analysis. Asli reporting, fans ke liye likhi hui.":"Cricket and football news, match previews, records and analysis. Original reporting, written for fans.",
"Hamare Baare Me":"About Us","Rabta":"Contact",
"© 2026 CricGoals. Tamam huqooq mehfooz hain.":"© 2026 CricGoals. All rights reserved.",
"✕ Search saaf karen":"✕ Clear search"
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

function byId(id){ for(var i=0;i<POSTS.length;i++) if(POSTS[i].id===id) return POSTS[i]; return null; }

/* har post ki apni Cricgoals graphic */
var POST_IMG = {91:"https://cricgoals.online/posts/pakistan-new-zealand-la28-olympic-qualifier-india-qualify-cricgoals-graphic.jpg",88:"https://cricgoals.online/posts/ptv-vs-ogdcl-babar-azam-century-vain-presidents-cup-opening-round-cricgoals-graphic.jpg",85:"https://cricgoals.online/posts/jofra-archer-denies-psl-offer-rajasthan-royals-ipl-2027-cricgoals-graphic.jpg",83:"https://cricgoals.online/posts/sydney-sixers-vs-melbourne-renegades-fraser-mcgurk-fastest-bbl-century-real-photo.jpg",81:"https://cricgoals.online/posts/australia-vs-new-zealand-adelaide-test-black-caps-historic-win-cricgoals-graphic.jpg",80:"https://cricgoals.online/posts/arsenal-vs-manchester-united-havertz-winner-united-bottom-christmas-cricgoals-graphic.jpg",79:"https://cricgoals.online/posts/west-indies-vs-pakistan-women-umm-e-hani-third-odi-series-win-roseau-cricgoals-graphic.jpg",78:"https://cricgoals.online/posts/india-vs-sri-lanka-gill-kohli-centuries-third-odi-ahmedabad-stadium.jpg",77:"https://cricgoals.online/posts/west-indies-vs-pakistan-women-henry-maiden-century-second-odi-roseau-real-photo.jpg",76:"https://cricgoals.online/posts/arsenal-vs-manchester-united-premier-league-preview-emirates-real-photo.jpg",75:"https://cricgoals.online/posts/west-indies-vs-pakistan-women-fatima-sana-first-odi-roseau-cricgoals-graphic.jpg",74:"https://cricgoals.online/posts/australia-vs-new-zealand-adelaide-test-cummins-orourke-injuries-cricgoals-graphic.jpg",73:"https://cricgoals.online/posts/mitchell-marsh-leaves-ipl-signs-hyderabad-kingsmen-psl-real-photo.jpg",72:"https://cricgoals.online/posts/india-vs-sri-lanka-mendis-rathnayake-record-chase-first-odi-cricgoals-graphic.jpg",71:"https://cricgoals.online/posts/manchester-city-vs-chelsea-six-goal-thriller-premier-league-cricgoals-graphic.jpg",70:"https://cricgoals.online/posts/sharjah-warriorz-vs-mi-emirates-seifert-walter-third-straight-win-ilt20-cricgoals-graphic.jpg",69:"https://cricgoals.online/posts/south-africa-vs-bangladesh-hermann-brevis-first-t20i-kimberley-cricgoals-graphic.jpg",68:"https://cricgoals.online/posts/dubai-capitals-vs-gulf-giants-janat-last-ball-six-ilt20-cricgoals-graphic.jpg",67:"https://cricgoals.online/posts/arsenal-vs-real-madrid-mbappe-champions-league-cricgoals-graphic.jpg",66:"https://cricgoals.online/posts/sharjah-warriorz-vs-abu-dhabi-knight-riders-vince-mcmullen-ilt20-cricgoals-graphic.jpg",65:"https://cricgoals.online/posts/bayern-munich-vs-slavia-prague-jurasek-champions-league-upset-cricgoals-graphic.jpg",64:"https://cricgoals.online/posts/dubai-capitals-vs-sharjah-warriorz-raza-all-round-ilt20-cricgoals-graphic.jpg",63:"https://cricgoals.online/posts/dubai-capitals-vs-sharjah-warriorz-ilt20-preview-cricgoals-graphic.jpg",62:"https://cricgoals.online/posts/gulf-giants-vs-mi-emirates-mir-klaasen-giants-top-ilt20-table-cricgoals-graphic.jpg",61:"https://cricgoals.online/posts/mi-emirates-vs-sharjah-warriorz-waseem-perera-record-stand-top-ilt20-table-cricgoals-graphic.jpg",60:"https://cricgoals.online/posts/chelsea-vs-liverpool-caicedo-barcola-red-card-stamford-bridge-cricgoals-graphic.jpg",59:"https://cricgoals.online/posts/abu-dhabi-knight-riders-vs-gulf-giants-klaasen-giants-top-ilt20-table-cricgoals-graphic.jpg",58:"https://cricgoals.online/posts/sharjah-warriorz-vs-desert-vipers-pahal-vipers-end-losing-run-cricgoals-graphic.jpg",57:"https://cricgoals.online/posts/chelsea-vs-liverpool-premier-league-preview-cricgoals-graphic.jpg",56:"https://cricgoals.online/posts/sharjah-warriorz-vs-desert-vipers-babar-azam-ilt20-preview-cricgoals-graphic.jpg",55:"https://cricgoals.online/posts/abu-dhabi-knight-riders-vs-gulf-giants-russell-final-over-sixes-cricgoals-graphic.jpg",54:"https://cricgoals.online/posts/mi-emirates-vs-dubai-capitals-rashid-pollard-top-ilt20-table-cricgoals-graphic.jpg",53:"https://cricgoals.online/posts/newcastle-united-vs-manchester-united-barnes-double-pochettino-cricgoals-graphic.jpg",52:"https://cricgoals.online/posts/abu-dhabi-knight-riders-vs-desert-vipers-allen-fifty-ilt20-cricgoals-graphic.jpg",51:"https://cricgoals.online/posts/pakistan-uae-boards-long-term-ilt20-partnership-cricgoals-graphic.jpg",50:"https://cricgoals.online/posts/mi-emirates-vs-abu-dhabi-knight-riders-pollard-t20-record-rashid-750-cricgoals-graphic.jpg",49:"https://cricgoals.online/posts/new-zealand-vs-india-2nd-test-day-5-rain-draw-cricgoals-graphic.jpg",48:"https://cricgoals.online/posts/new-zealand-vs-india-2nd-test-day-4-rahul-fifty-cricgoals-graphic.jpg",47:"https://cricgoals.online/posts/pakistan-shaheens-vs-sri-lanka-a-rising-stars-final-result-cricgoals-graphic.jpg",46:"https://cricgoals.online/posts/manchester-united-vs-brentford-wilson-pochettino-home-debut-cricgoals-graphic.jpg",45:"https://cricgoals.online/posts/new-zealand-vs-india-2nd-test-day-3-jurel-88-cricgoals-graphic.jpg",44:"https://cricgoals.online/posts/pakistan-shaheens-vs-sri-lanka-a-rising-stars-final-preview-cricgoals-graphic.jpg",43:"https://cricgoals.online/posts/nottingham-forest-chelsea-gibbs-white-premier-league-cricgoals-graphic.jpg",42:"https://cricgoals.online/posts/new-zealand-vs-india-2nd-test-day-2-blundell-akash-deep-cricgoals-graphic.jpg",41:"https://cricgoals.online/posts/pakistan-shaheens-beat-bangladesh-a-rising-stars-semi-final-cricgoals-graphic.jpg",40:"https://cricgoals.online/posts/new-zealand-vs-india-2nd-test-day-1-latham-blundell-cricgoals-graphic.jpg",39:"https://cricgoals.online/posts/sri-lanka-a-beat-india-a-rising-stars-semi-final-cricgoals-graphic.jpg",38:"https://cricgoals.online/posts/champions-league-liverpool-club-brugge-manchester-united-sporting-cricgoals-graphic.jpg",37:"https://cricgoals.online/posts/rising-stars-semi-finals-sri-lanka-india-pakistan-bangladesh-preview-cricgoals-graphic.jpg",36:"https://cricgoals.online/posts/rising-stars-nepal-pakistan-shaheens-india-a-uae-results-cricgoals-graphic.jpg",35:"https://cricgoals.online/posts/india-vs-new-zealand-2nd-test-preview-christchurch-cricgoals-graphic.jpg",34:"https://cricgoals.online/posts/pakistan-a-beat-india-a-48-runs-rising-stars-semi-final-cricgoals-graphic.jpg",33:"https://cricgoals.online/posts/liverpool-4-0-manchester-united-pochettino-first-match-defeat-cricgoals-graphic.jpg",32:"https://cricgoals.online/posts/liverpool-vs-manchester-united-pochettino-first-match-preview-cricgoals-graphic.jpg",31:"https://cricgoals.online/posts/pakistan-beat-sri-lanka-8-wickets-win-test-series-rawalpindi-cricgoals-graphic.jpg",30:"https://cricgoals.online/posts/india-vs-new-zealand-1st-test-live-score-cricgoals-graphic.jpg",29:"https://cricgoals.online/posts/pak-vs-sl-2nd-test-day-3-stumps-sri-lanka-lead-82-cricgoals-graphic.jpg",28:"https://cricgoals.online/posts/pochettino-begins-work-man-utd-first-day-cricgoals-graphic.jpg",27:"https://cricgoals.online/posts/pak-vs-sl-2nd-test-day-3-preview-sri-lanka-trail-153-cricgoals-graphic.jpg",26:"https://cricgoals.online/posts/pak-vs-sl-2nd-test-day-2-stumps-pakistan-lead-153-cricgoals-graphic.jpg",25:"https://cricgoals.online/posts/pochettino-usa-farewell-win-haiti-starts-man-utd-today-cricgoals-graphic.jpg",24:"https://cricgoals.online/posts/pak-vs-sl-2nd-test-day-1-stumps-pakistan-lead-23-cricgoals-graphic.jpg",23:"https://cricgoals.online/posts/pochettino-starts-man-utd-job-wednesday-cricgoals-graphic.jpg",22:"https://cricgoals.online/posts/pak-vs-sl-2nd-test-preview-series-decider-cricgoals-graphic.jpg",21:"https://cricgoals.online/posts/ronaldo-cleared-world-cup-opener-fifa-suspends-ban-cricgoals-graphic.jpg",20:"https://cricgoals.online/posts/portugal-vs-armenia-portugal-qualify-world-cup-9-1-cricgoals-graphic.jpg",19:"https://cricgoals.online/posts/new-zealand-vs-india-5th-odi-india-win-series-3-1-cricgoals-graphic.jpg",18:"https://cricgoals.online/posts/portugal-vs-armenia-preview-ronaldo-suspended-cricgoals-graphic.jpg",17:"https://cricgoals.online/posts/ind-vs-pak-u19-asia-cup-final-india-win-1-wicket-cricgoals-graphic.jpg",16:"https://cricgoals.online/posts/portugal-0-2-ireland-ronaldo-first-international-red-card-cricgoals-graphic.jpg",15:"https://cricgoals.online/posts/scotland-vs-denmark-4-2-world-cup-qualify-28-years-cricgoals-graphic.jpg",14:"https://cricgoals.online/posts/pak-vs-sl-day-5-stumps-saud-97-draw-cricgoals-graphic.jpg",13:"https://cricgoals.online/posts/nz-vs-ind-4th-odi-new-zealand-win-244-runs-cricgoals-graphic.jpg",12:"https://cricgoals.online/posts/man-utd-sack-carrick-pochettino-deal-agreed-cricgoals-graphic.jpg",11:"https://cricgoals.online/posts/pak-vs-sl-day-4-stumps-saqib-7-130-cricgoals-graphic.jpg",10:"https://cricgoals.online/posts/rishabh-pant-clears-fitness-test-india-new-zealand-tests-cricgoals-graphic.jpg",9:"https://cricgoals.online/posts/pak-vs-sl-day-4-preview-cricgoals-graphic.jpg",8:"https://cricgoals.online/posts/pochettino-man-utd-deal-agreed-reports-cricgoals-graphic.jpg",7:"https://cricgoals.online/posts/ind-vs-nz-4th-odi-preview-cricgoals-graphic.jpg",6:"https://cricgoals.online/posts/pochettino-man-utd-reports-cricgoals-graphic.jpg",5:"https://cricgoals.online/posts/pak-vs-sl-day-3-stumps-404-4-cricgoals-graphic.jpg",4:"https://cricgoals.online/posts/ind-vs-nz-3rd-odi-abandoned-rain-cricgoals-graphic.jpg",3:"https://cricgoals.online/posts/pakistan-u19-vs-nepal-u19-group-a-cricgoals-graphic.jpg",2:"https://cricgoals.online/posts/man-utd-michael-carrick-reports-cricgoals-graphic.jpg",1:"https://cricgoals.online/posts/pak-vs-sl-1st-test-day-2-stumps-cricgoals-graphic.jpg"};
/* har post ka apna page URL — homepage ke titles, cards aur "See more" inhi real links par jate hain */
var POST_URL = {91:"https://cricgoals.online/pakistan-new-zealand-la28-olympic-qualifier-india-qualify",88:"https://cricgoals.online/ptv-vs-ogdcl-babar-azam-century-vain-presidents-cup-opening-round",85:"https://cricgoals.online/jofra-archer-denies-psl-offer-rajasthan-royals-ipl-2027",83:"https://cricgoals.online/sydney-sixers-vs-melbourne-renegades-fraser-mcgurk-fastest-bbl-century",81:"https://cricgoals.online/australia-vs-new-zealand-adelaide-test-black-caps-historic-win",80:"https://cricgoals.online/arsenal-vs-manchester-united-havertz-winner-united-bottom-christmas",79:"https://cricgoals.online/west-indies-vs-pakistan-women-umm-e-hani-third-odi-series-win-roseau",78:"https://cricgoals.online/india-vs-sri-lanka-gill-kohli-centuries-third-odi-ahmedabad",77:"https://cricgoals.online/west-indies-vs-pakistan-women-henry-maiden-century-second-odi-roseau",76:"https://cricgoals.online/arsenal-vs-manchester-united-premier-league-preview-emirates",75:"https://cricgoals.online/west-indies-vs-pakistan-women-fatima-sana-first-odi-roseau",74:"https://cricgoals.online/australia-vs-new-zealand-adelaide-test-cummins-orourke-injuries",73:"https://cricgoals.online/mitchell-marsh-leaves-ipl-signs-hyderabad-kingsmen-psl",72:"https://cricgoals.online/india-vs-sri-lanka-mendis-rathnayake-record-chase-first-odi",71:"https://cricgoals.online/manchester-city-vs-chelsea-six-goal-thriller-premier-league",70:"https://cricgoals.online/sharjah-warriorz-vs-mi-emirates-seifert-walter-third-straight-win-ilt20",69:"https://cricgoals.online/south-africa-vs-bangladesh-hermann-brevis-first-t20i-kimberley",68:"https://cricgoals.online/dubai-capitals-vs-gulf-giants-janat-last-ball-six-ilt20",67:"https://cricgoals.online/arsenal-vs-real-madrid-mbappe-champions-league",66:"https://cricgoals.online/sharjah-warriorz-vs-abu-dhabi-knight-riders-vince-mcmullen-ilt20",65:"https://cricgoals.online/bayern-munich-vs-slavia-prague-jurasek-champions-league-upset",64:"https://cricgoals.online/dubai-capitals-vs-sharjah-warriorz-raza-all-round-ilt20",63:"https://cricgoals.online/dubai-capitals-vs-sharjah-warriorz-ilt20-preview",62:"https://cricgoals.online/gulf-giants-vs-mi-emirates-mir-klaasen-giants-top-ilt20-table",61:"https://cricgoals.online/mi-emirates-vs-sharjah-warriorz-waseem-perera-record-stand-top-ilt20-table",60:"https://cricgoals.online/chelsea-vs-liverpool-caicedo-barcola-red-card-stamford-bridge",59:"https://cricgoals.online/abu-dhabi-knight-riders-vs-gulf-giants-klaasen-giants-top-ilt20-table",58:"https://cricgoals.online/sharjah-warriorz-vs-desert-vipers-pahal-vipers-end-losing-run",57:"https://cricgoals.online/chelsea-vs-liverpool-premier-league-preview",56:"https://cricgoals.online/sharjah-warriorz-vs-desert-vipers-babar-azam-ilt20-preview",55:"https://cricgoals.online/abu-dhabi-knight-riders-vs-gulf-giants-russell-final-over-sixes",54:"https://cricgoals.online/mi-emirates-vs-dubai-capitals-rashid-pollard-top-ilt20-table",53:"https://cricgoals.online/newcastle-united-vs-manchester-united-barnes-double-pochettino",52:"https://cricgoals.online/abu-dhabi-knight-riders-vs-desert-vipers-allen-fifty-ilt20",51:"https://cricgoals.online/pakistan-uae-boards-long-term-ilt20-partnership",50:"https://cricgoals.online/mi-emirates-vs-abu-dhabi-knight-riders-pollard-t20-record-rashid-750",49:"https://cricgoals.online/new-zealand-vs-india-2nd-test-day-5-rain-draw",48:"https://cricgoals.online/new-zealand-vs-india-2nd-test-day-4-rahul-fifty",47:"https://cricgoals.online/pakistan-shaheens-vs-sri-lanka-a-rising-stars-final-result",46:"https://cricgoals.online/manchester-united-vs-brentford-wilson-pochettino-home-debut",45:"https://cricgoals.online/new-zealand-vs-india-2nd-test-day-3-jurel-88",44:"https://cricgoals.online/pakistan-shaheens-vs-sri-lanka-a-rising-stars-final-preview",43:"https://cricgoals.online/nottingham-forest-chelsea-gibbs-white-premier-league",42:"https://cricgoals.online/new-zealand-vs-india-2nd-test-day-2-blundell-akash-deep",41:"https://cricgoals.online/pakistan-shaheens-beat-bangladesh-a-rising-stars-semi-final",40:"https://cricgoals.online/new-zealand-vs-india-2nd-test-day-1-latham-blundell",39:"https://cricgoals.online/sri-lanka-a-beat-india-a-rising-stars-semi-final",38:"https://cricgoals.online/champions-league-liverpool-club-brugge-manchester-united-sporting",37:"https://cricgoals.online/rising-stars-semi-finals-sri-lanka-india-pakistan-bangladesh-preview",36:"https://cricgoals.online/rising-stars-nepal-pakistan-shaheens-india-a-uae-results",35:"https://cricgoals.online/india-vs-new-zealand-2nd-test-preview-christchurch",34:"https://cricgoals.online/pakistan-a-beat-india-a-48-runs-rising-stars-semi-final",33:"https://cricgoals.online/liverpool-4-0-manchester-united-pochettino-first-match-defeat",32:"https://cricgoals.online/liverpool-vs-manchester-united-pochettino-first-match-preview",31:"https://cricgoals.online/pakistan-beat-sri-lanka-8-wickets-win-test-series-rawalpindi",30:"https://cricgoals.online/india-vs-new-zealand-1st-test-live-score",29:"https://cricgoals.online/pak-vs-sl-2nd-test-day-3-stumps-sri-lanka-lead-82",28:"https://cricgoals.online/pochettino-begins-work-man-utd-first-day",27:"https://cricgoals.online/pak-vs-sl-2nd-test-day-3-preview-sri-lanka-trail-153",26:"https://cricgoals.online/pak-vs-sl-2nd-test-day-2-stumps-pakistan-lead-153",25:"https://cricgoals.online/pochettino-usa-farewell-win-haiti-starts-man-utd-today",24:"https://cricgoals.online/pak-vs-sl-2nd-test-day-1-stumps-pakistan-lead-23",23:"https://cricgoals.online/pochettino-starts-man-utd-job-wednesday",22:"https://cricgoals.online/pak-vs-sl-2nd-test-preview-series-decider",21:"https://cricgoals.online/ronaldo-cleared-world-cup-opener-fifa-suspends-ban",20:"https://cricgoals.online/portugal-vs-armenia-portugal-qualify-world-cup-9-1",19:"https://cricgoals.online/new-zealand-vs-india-5th-odi-india-win-series-3-1",18:"https://cricgoals.online/portugal-vs-armenia-preview-ronaldo-suspended",17:"https://cricgoals.online/ind-vs-pak-u19-asia-cup-final-india-win-1-wicket",16:"https://cricgoals.online/portugal-0-2-ireland-ronaldo-first-international-red-card",15:"https://cricgoals.online/scotland-vs-denmark-4-2-world-cup-qualify-28-years",14:"https://cricgoals.online/pak-vs-sl-day-5-stumps-saud-97-draw",13:"https://cricgoals.online/nz-vs-ind-4th-odi-new-zealand-win-244-runs",12:"https://cricgoals.online/man-utd-sack-carrick-pochettino-deal-agreed",11:"https://cricgoals.online/pak-vs-sl-day-4-stumps-saqib-7-130",10:"https://cricgoals.online/rishabh-pant-clears-fitness-test-india-new-zealand-tests",8:"https://cricgoals.online/pochettino-man-utd-deal-agreed-reports",9:"https://cricgoals.online/pak-vs-sl-day-4-preview",7:"https://cricgoals.online/ind-vs-nz-4th-odi-preview",6:"https://cricgoals.online/pochettino-man-utd-reports",4:"https://cricgoals.online/ind-vs-nz-3rd-odi-abandoned-rain",5:"https://cricgoals.online/pak-vs-sl-day-3-stumps-404-4",1:"https://cricgoals.online/pak-vs-sl-1st-test-day-2-stumps",2:"https://cricgoals.online/man-utd-michael-carrick-reports",3:"https://cricgoals.online/pakistan-u19-vs-nepal-u19-group-a"};
function PURL(p){ return POST_URL[p.id] || "#"; }
var POST_CAP = {6:1,7:1};
var POST_ALT_EN = {91:"Cricgoals graphic: Pakistan and New Zealand face the LA28 Olympic qualifier after India take Asia's direct place.",88:"Cricgoals graphic: Kamran Ghulam, Abdullah Shafique, Babar Azam and Mohammad Basit score hundreds on the President's Cup opening day in Karachi.",85:"Cricgoals graphic: Jofra Archer says no PSL offer arrived and his Rajasthan Royals retention keeps him in the IPL for 2027.",83:"Jake Fraser-McGurk raises his bat after reaching the fastest century in Big Bash League history for Melbourne Renegades against Sydney Sixers at the SCG, with a Sixers player in pink nearby.",81:"Cricgoals graphic: Black Caps end 15-year wait — New Zealand beat Australia by 77 runs in the Adelaide Test.",80:"Cricgoals graphic: Top against bottom at Christmas — Havertz scores the winner as Arsenal beat Manchester United 3-2 at the Emirates.",79:"Cricgoals graphic: Pakistan make history in the Caribbean — Umm-e-Hani takes four wickets as Pakistan defend 209 against West Indies women in Roseau.",78:"Narendra Modi Stadium in Ahmedabad, venue of the India vs Sri Lanka third ODI, in a file photo from 28 July 2023.",77:"West Indies batter Chinelle Henry in a 2020 file photo from the West Indies vs Thailand match in Perth.",76:"Manchester United and Arsenal players contest the ball at Old Trafford on 4 September 2022.",75:"Cricgoals graphic: Pakistan captain Fatima Sana scored an unbeaten 77 and took three wickets as Pakistan beat West Indies by five wickets in the first women's ODI at Roseau, December 2026.",74:"Cricgoals graphic: Australia captain Pat Cummins is out of the Adelaide Test against New Zealand, Steve Smith will captain, and Will O'Rourke and Matt Henry are also missing, December 2026.",73:"Australia all-rounder Mitchell Marsh in a 2018 file photo from the Sydney Ashes Test.",72:"Cricgoals graphic: Sri Lanka 345 for 4 beat India 340 all out by six wickets in the first ODI at Visakhapatnam, 13 December 2026.",71:"Cricgoals graphic: Manchester City drew 3-3 with Chelsea in the Premier League at the Etihad Stadium, 12 December 2026.",70:"Cricgoals scorecard graphic: Sharjah Warriorz 167 for 4 beat MI Emirates 166 for 8 by six wickets in ILT20 Match 26 at Sharjah Cricket Stadium, 11 December 2026.",69:"Cricgoals scorecard graphic: South Africa 214 for 3 beat Bangladesh 208 for 4 by seven wickets in the 1st T20I at the Diamond Oval, Kimberley, 10 December 2026.",68:"Cricgoals scorecard graphic: Dubai Capitals 174 for 6 beat Gulf Giants 168 for 8 by four wickets in ILT20 Match 25 at Dubai International Cricket Stadium, 10 December 2026.",67:"Cricgoals graphic for Arsenal vs Real Madrid: Arsenal 2-4 Real Madrid; Mbappe scored twice.",66:"Cricgoals scorecard graphic: Sharjah Warriorz 183 for 5 beat Abu Dhabi Knight Riders 158 for 5 by 25 runs in ILT20 Match 24 at Sharjah Cricket Stadium, 9 December 2026.",65:"Cricgoals graphic for Bayern Munich vs Slavia Prague: Bayern Munich 3-5 Slavia Prague; Jurasek: 2 goals, 2 assists.",64:"Cricgoals graphic for Dubai Capitals vs Sharjah Warriorz: Dubai Capitals 160/8; Sharjah Warriorz 164/6; Raza 2/11 and 35*.",63:"Cricgoals graphic for Dubai Capitals vs Sharjah Warriorz: Capitals chase playoff place; Warriorz fight to stay alive.",62:"Cricgoals graphic for Gulf Giants vs MI Emirates: MI Emirates 152; Gulf Giants 155/2; Giants won by 8 wickets.",61:"Cricgoals graphic for MI Emirates vs Sharjah Warriorz: Sharjah 168/7; MI Emirates 169/4; Record 163 opening stand.",60:"Cricgoals graphic for Chelsea vs Liverpool: Chelsea 3-0 Liverpool; Caicedo 17 • Emegha 82 • Estevao 87.",59:"Cricgoals graphic for Abu Dhabi Knight Riders vs Gulf Giants: Knight Riders 177/8; Gulf Giants 178/4; Giants won by 6 wickets.",58:"Cricgoals graphic for Sharjah Warriorz vs Desert Vipers: Desert Vipers 164/7; Sharjah Warriorz 150/7; Vipers won by 14 runs.",57:"Cricgoals graphic for Chelsea vs Liverpool: Liverpool third on 25 points; Chelsea on 19 points.",56:"Cricgoals graphic for Sharjah Warriorz vs Desert Vipers: Both teams on 2 points; Babar Azam leads Vipers bid.",55:"Cricgoals graphic for Abu Dhabi Knight Riders vs Gulf Giants: Gulf Giants 154/5; Knight Riders 156/6; Knight Riders won by 4 wickets.",54:"Cricgoals graphic for MI Emirates vs Dubai Capitals: Dubai Capitals 141; MI Emirates 144/4; MI Emirates won by 6 wickets.",53:"Cricgoals graphic: Newcastle United vs Manchester United: Barnes double hands Pochettino third straight defeat",52:"Cricgoals graphic: Abu Dhabi Knight Riders vs Desert Vipers: Allen fifty seals chase as Vipers lose fourth straight",51:"Cricgoals graphic: Pakistan and UAE boards agree long-term ILT20 partnership",50:"Cricgoals graphic: MI Emirates vs Abu Dhabi Knight Riders: Pollard takes T20 runs record as Rashid reaches 750 wickets",49:"Cricgoals graphic: New Zealand vs India 2nd Test Day 5: Rain ends Christchurch Test as series finishes level",48:"Cricgoals graphic: New Zealand vs India 2nd Test Day 4: Rahul fifty keeps record chase alive",47:"Cricgoals graphic: Pakistan Shaheens vs Sri Lanka A: Sri Lanka A lift Rising Stars title after last-wicket thriller in Doha",46:"Cricgoals graphic: Manchester United vs Brentford: Wilson double sinks United in Pochettino's first home match",45:"Cricgoals graphic: New Zealand vs India 2nd Test Day 3: Jurel's 88 in vain as hosts stretch lead",44:"Cricgoals graphic: Pakistan Shaheens vs Sri Lanka A: Rising Stars final preview as unbeaten sides meet in Doha",43:"Cricgoals graphic: Nottingham Forest vs Chelsea: Gibbs-White double sinks Chelsea in Premier League",42:"Cricgoals graphic: New Zealand vs India 2nd Test Day 2: India reeling after Blundell 89, Akash Deep five-for",41:"Cricgoals graphic: Pakistan Shaheens beat Bangladesh A to reach Rising Stars final",40:"Cricgoals graphic: New Zealand vs India 2nd Test Day 1: Latham, Blundell fifties",39:"Cricgoals graphic: Sri Lanka A beat India A to reach Rising Stars final",38:"Cricgoals graphic: Champions League: Isak brace fires Liverpool past Club Brugge, Fernandes double not enough for Manchester United",37:"Cricgoals graphic: Rising Stars semi-finals: unbeaten Sri Lanka A face India A, Shaheens meet Bangladesh A",36:"Cricgoals graphic: Pakistan Shaheens hold off Nepal to top Group B as Sooryavanshi's record 204 fires India A into the semi-finals",35:"Cricgoals graphic: India vs New Zealand 2nd Test preview: Christchurch decider after Wellington draw",34:"Cricgoals graphic: Pakistan A vs India A: Pakistan A reach Asia Cup Rising Stars semi-finals",33:"Cricgoals graphic: Liverpool vs Man Utd: Pochettino's nightmare debut at Anfield",32:"Cricgoals graphic: Liverpool vs Manchester United preview: Pochettino's first game takes United to Anfield",31:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test: Pakistan win series in Rawalpindi",30:"Cricgoals graphic: India vs New Zealand 1st Test ends in a draw: Mitchell and Phillips save New Zealand",29:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test Day 3: Rathnayake leads Sri Lanka fightback in Rawalpindi",28:"Cricgoals graphic: Pochettino begins work at Manchester United: 'No time to think about rest — we must be ready for Anfield'",27:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test Day 3 preview: Sri Lanka trail by 153 with seven wickets left",26:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test Day 2: Ghazi Ghori fifty stretches Pakistan's lead",25:"Cricgoals graphic: Pochettino's USA farewell ends in win over Haiti as he starts Man Utd job today",24:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test Day 1: Azan Awais leads Pakistan in Rawalpindi",23:"Cricgoals graphic: Pochettino starts Man Utd job on Wednesday — first game Liverpool at Anfield on Sunday",22:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test preview: series decider in Rawalpindi after drawn opener",21:"Cricgoals graphic: Cristiano Ronaldo cleared to play Portugal's World Cup opener as FIFA suspends two-match ban",20:"Cricgoals graphic: Portugal vs Armenia: Fernandes and Neves hat-tricks seal Portugal's World Cup place",19:"Cricgoals graphic: New Zealand vs India 5th ODI: Arshdeep stars as India seal series win",18:"Cricgoals graphic: Portugal vs Armenia preview: Portugal must win without suspended Ronaldo to seal World Cup place",17:"Cricgoals graphic: India vs Pakistan U19 Asia Cup Final: India win by 1 wicket off the last ball — Mohit Ulva 49*",16:"Cricgoals graphic: Portugal vs Ireland: Ronaldo sent off as Portugal's World Cup hopes hang in balance",15:"Cricgoals graphic: Scotland vs Denmark: Scotland qualify for the World Cup after 28 years",14:"Cricgoals graphic: Pakistan vs Sri Lanka 1st Test Day 5: Saud Shakeel 97 saves draw in Rawalpindi",13:"Cricgoals graphic: New Zealand vs India 4th ODI: Will Young and Matt Henry lead New Zealand to big win",12:"Cricgoals graphic: Man Utd confirm Mauricio Pochettino as new head coach — starts 18 Nov",11:"Cricgoals graphic: Pakistan vs Sri Lanka 1st Test Day 4: Saqib Khan stars on debut as Pakistan fight back",10:"Cricgoals graphic: Rishabh Pant Passes Fitness Test Ahead of India vs New Zealand Tests",9:"Cricgoals graphic: Pakistan vs Sri Lanka 1st Test Day 4 preview: Sri Lanka close in as rain threatens Rawalpindi",8:"Cricgoals graphic: Man Utd Pochettino deal agreed in principle: Glazer approves appointment, but wait goes on — Reports",7:"Cricgoals graphic: India vs New Zealand 4th ODI preview: India can seal the series at Bay Oval as Shreyas Iyer takes charge",6:"Cricgoals graphic: Pochettino to Man Utd: Manchester United finalising deal to appoint him — Reports",5:"Cricgoals graphic: Pakistan vs Sri Lanka 1st Test Day 3: Dhananjaya and Kusal put Sri Lanka in control",4:"Cricgoals graphic: India vs New Zealand 3rd ODI abandoned: Rain washes out Hamilton match",3:"Cricgoals graphic: Pakistan U19 vs Nepal U19: Farhan leads Pakistan to big win in U19 Asia Cup",2:"Cricgoals graphic: Reports: Man Utd set to sack Michael Carrick — Monaco meeting, Pochettino favourite",1:"Cricgoals graphic: Pakistan vs Sri Lanka 1st Test Day 2: Saud and Minhas put Pakistan in control in Rawalpindi"};
var POST_ALT_RO = {91:"Cricgoals graphic: India ke Asia ki direct jagah lene ke baad Pakistan aur New Zealand ko LA28 Olympic qualifier khelna hoga.",88:"Cricgoals graphic: Kamran Ghulam, Abdullah Shafique, Babar Azam aur Mohammad Basit ne Karachi me President's Cup ke pehle din centuries banayen.",85:"Cricgoals graphic: Jofra Archer kehte hain koi PSL offer nahi aaya aur Rajasthan Royals retention unhe 2027 me IPL me rakhti hai.",83:"Jake Fraser-McGurk SCG par Sydney Sixers ke khilaf Melbourne Renegades ke liye Big Bash League ki tareekh ki tez tareen century ke baad bat uthaye hue, paas Sixers ka khiladi pink kit mein.",81:"Cricgoals graphic: Black Caps ka 15 saal ka intezar khatam — New Zealand ne Adelaide Test mein Australia ko 77 runs se haraya.",80:"Cricgoals graphic: Christmas par top banaam bottom — Havertz ka winner, Arsenal ne Manchester United ko Emirates mein 3-2 haraya.",79:"Cricgoals graphic: Pakistan ne Caribbean mein tareekh bana di — Umm-e-Hani ki chaar wickets, Pakistan ne West Indies women ke khilaf 209 defend kiya.",78:"Ahmedabad ka Narendra Modi Stadium, India vs Sri Lanka teesre ODI ka ground, 28 July 2023 ki file photo.",77:"West Indies ki batter Chinelle Henry, 2020 ki file photo, West Indies vs Thailand match, Perth.",76:"Manchester United aur Arsenal ke players 4 September 2022 ko Old Trafford mein ball ke liye muqabla karte hue.",75:"Cricgoals graphic: Pakistan ki captain Fatima Sana ne 77 not out banaye aur teen wickets leen, jab Pakistan ne Roseau mein pehle women ODI mein West Indies ko paanch wickets se haraya, December 2026.",74:"Cricgoals graphic: Australia ke captain Pat Cummins Adelaide Test se bahar hain, Steve Smith captain honge, aur Will O'Rourke aur Matt Henry bhi bahar hain, December 2026.",73:"Australia ke all-rounder Mitchell Marsh, 2018 ki file photo, Sydney Ashes Test.",72:"Cricgoals graphic: Sri Lanka 345/4 ne India 340 ko pehle ODI mein 6 wickets se haraya, Visakhapatnam, 13 December 2026.",71:"Cricgoals graphic: Manchester City aur Chelsea ka Premier League match Etihad Stadium mein 3-3 barabar raha, 12 December 2026.",70:"Cricgoals scorecard graphic: Sharjah Warriorz 167 for 4 ne MI Emirates 166 for 8 ko ILT20 Match 26 mein 6 wickets se haraya, Sharjah Cricket Stadium, 11 December 2026.",69:"Cricgoals scorecard graphic: South Africa 214 for 3 ne Bangladesh 208 for 4 ko 1st T20I mein 7 wickets se haraya, Diamond Oval, Kimberley, 10 December 2026.",68:"Cricgoals scorecard graphic: Dubai Capitals 174 for 6 ne Gulf Giants 168 for 8 ko ILT20 Match 25 mein 4 wickets se haraya, 10 December 2026.",67:"Arsenal vs Real Madrid ke liye Cricgoals graphic: Arsenal 2-4 Real Madrid; Mbappe ne 2 goals kiye.",66:"Cricgoals scorecard graphic: Sharjah Warriorz 183 for 5 ne Abu Dhabi Knight Riders 158 for 5 ko ILT20 Match 24 mein 25 runs se haraya, 9 December 2026.",65:"Bayern Munich vs Slavia Prague ke liye Cricgoals graphic: Bayern Munich 3-5 Slavia Prague; Jurasek: 2 goals, 2 assists.",64:"Dubai Capitals vs Sharjah Warriorz ke liye Cricgoals graphic: Dubai Capitals 160/8; Sharjah Warriorz 164/6; Raza 2/11 and 35*.",63:"Dubai Capitals vs Sharjah Warriorz ke liye Cricgoals graphic: Capitals chase playoff place; Warriorz fight to stay alive.",62:"Gulf Giants vs MI Emirates ke liye Cricgoals graphic: MI Emirates 152; Gulf Giants 155/2; Giants won by 8 wickets.",61:"MI Emirates vs Sharjah Warriorz ke liye Cricgoals graphic: Sharjah 168/7; MI Emirates 169/4; Record 163 opening stand.",60:"Chelsea vs Liverpool ke liye Cricgoals graphic: Chelsea 3-0 Liverpool; Caicedo 17 • Emegha 82 • Estevao 87.",59:"Abu Dhabi Knight Riders vs Gulf Giants ke liye Cricgoals graphic: Knight Riders 177/8; Gulf Giants 178/4; Giants won by 6 wickets.",58:"Sharjah Warriorz vs Desert Vipers ke liye Cricgoals graphic: Desert Vipers 164/7; Sharjah Warriorz 150/7; Vipers won by 14 runs.",57:"Chelsea vs Liverpool ke liye Cricgoals graphic: Liverpool third on 25 points; Chelsea on 19 points.",56:"Sharjah Warriorz vs Desert Vipers ke liye Cricgoals graphic: Both teams on 2 points; Babar Azam leads Vipers bid.",55:"Abu Dhabi Knight Riders vs Gulf Giants ke liye Cricgoals graphic: Gulf Giants 154/5; Knight Riders 156/6; Knight Riders won by 4 wickets.",54:"MI Emirates vs Dubai Capitals ke liye Cricgoals graphic: Dubai Capitals 141; MI Emirates 144/4; MI Emirates won by 6 wickets.",53:"Cricgoals graphic: Newcastle United vs Manchester United: Barnes double hands Pochettino third straight defeat",52:"Cricgoals graphic: Abu Dhabi Knight Riders vs Desert Vipers: Allen fifty seals chase as Vipers lose fourth straight",51:"Cricgoals graphic: Pakistan and UAE boards agree long-term ILT20 partnership",50:"Cricgoals graphic: MI Emirates vs Abu Dhabi Knight Riders: Pollard takes T20 runs record as Rashid reaches 750 wickets",49:"Cricgoals graphic: New Zealand vs India 2nd Test Day 5: Rain ends Christchurch Test as series finishes level",48:"Cricgoals graphic: New Zealand vs India 2nd Test Day 4: Rahul fifty keeps record chase alive",47:"Cricgoals graphic: Pakistan Shaheens vs Sri Lanka A: Sri Lanka A lift Rising Stars title after last-wicket thriller in Doha",46:"Cricgoals graphic: Manchester United vs Brentford: Wilson double sinks United in Pochettino's first home match",45:"Cricgoals graphic: New Zealand vs India 2nd Test Day 3: Jurel's 88 in vain as hosts stretch lead",44:"Cricgoals graphic: Pakistan Shaheens vs Sri Lanka A: Rising Stars final preview as unbeaten sides meet in Doha",43:"Cricgoals graphic: Nottingham Forest vs Chelsea: Gibbs-White double sinks Chelsea in Premier League",42:"Cricgoals graphic: New Zealand vs India 2nd Test Day 2: India reeling after Blundell 89, Akash Deep five-for",41:"Cricgoals graphic: Pakistan Shaheens beat Bangladesh A to reach Rising Stars final",40:"Cricgoals graphic: New Zealand vs India 2nd Test Day 1: Latham, Blundell fifties",39:"Cricgoals graphic: Sri Lanka A beat India A to reach Rising Stars final",38:"Cricgoals graphic: Champions League: Isak brace fires Liverpool past Club Brugge, Fernandes double not enough for Manchester United",37:"Cricgoals graphic: Rising Stars semi-finals: unbeaten Sri Lanka A face India A, Shaheens meet Bangladesh A",36:"Cricgoals graphic: Pakistan Shaheens hold off Nepal to top Group B as Sooryavanshi's record 204 fires India A into the semi-finals",35:"Cricgoals graphic: India vs New Zealand 2nd Test preview: Christchurch decider after Wellington draw",34:"Cricgoals graphic: Pakistan A vs India A: Pakistan A reach Asia Cup Rising Stars semi-finals",33:"Cricgoals graphic: Liverpool vs Man Utd: Pochettino's nightmare debut at Anfield",32:"Cricgoals graphic: Liverpool vs Manchester United preview: Pochettino's first game takes United to Anfield",31:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test: Pakistan win series in Rawalpindi",30:"Cricgoals graphic: India vs New Zealand 1st Test ends in a draw: Mitchell and Phillips save New Zealand",29:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test Day 3: Rathnayake leads Sri Lanka fightback in Rawalpindi",28:"Cricgoals graphic: Pochettino begins work at Manchester United: 'No time to think about rest — we must be ready for Anfield'",27:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test Day 3 preview: Sri Lanka trail by 153 with seven wickets left",26:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test Day 2: Ghazi Ghori fifty stretches Pakistan's lead",25:"Cricgoals graphic: Pochettino's USA farewell ends in win over Haiti as he starts Man Utd job today",24:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test Day 1: Azan Awais leads Pakistan in Rawalpindi",23:"Cricgoals graphic: Pochettino starts Man Utd job on Wednesday — first game Liverpool at Anfield on Sunday",22:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test preview: series decider in Rawalpindi after drawn opener",21:"Cricgoals graphic: Cristiano Ronaldo cleared to play Portugal's World Cup opener as FIFA suspends two-match ban",20:"Cricgoals graphic: Portugal vs Armenia: Fernandes and Neves hat-tricks seal Portugal's World Cup place",19:"Cricgoals graphic: New Zealand vs India 5th ODI: Arshdeep stars as India seal series win",18:"Cricgoals graphic: Portugal vs Armenia preview: Portugal must win without suspended Ronaldo to seal World Cup place",17:"Cricgoals graphic: India vs Pakistan U19 Asia Cup Final: India win by 1 wicket off the last ball — Mohit Ulva 49*",16:"Cricgoals graphic: Portugal vs Ireland: Ronaldo sent off as Portugal's World Cup hopes hang in balance",15:"Cricgoals graphic: Scotland vs Denmark: Scotland qualify for the World Cup after 28 years",14:"Cricgoals graphic: Pakistan vs Sri Lanka 1st Test Day 5: Saud Shakeel 97 saves draw in Rawalpindi",13:"Cricgoals graphic: New Zealand vs India 4th ODI: Will Young and Matt Henry lead New Zealand to big win",12:"Cricgoals graphic: Man Utd confirm Mauricio Pochettino as new head coach — starts 18 Nov",11:"Cricgoals graphic: Pakistan vs Sri Lanka 1st Test Day 4: Saqib Khan stars on debut as Pakistan fight back",10:"Cricgoals graphic: Rishabh Pant Passes Fitness Test Ahead of India vs New Zealand Tests",9:"Cricgoals graphic: Pakistan vs Sri Lanka 1st Test Day 4 preview: Sri Lanka close in as rain threatens Rawalpindi",8:"Cricgoals graphic: Man Utd Pochettino deal agreed in principle: Glazer approves appointment, but wait goes on — Reports",7:"Cricgoals graphic: India vs New Zealand 4th ODI preview: India can seal the series at Bay Oval as Shreyas Iyer takes charge",6:"Cricgoals graphic: Pochettino to Man Utd: Manchester United finalising deal to appoint him — Reports",5:"Cricgoals graphic: Pakistan vs Sri Lanka 1st Test Day 3: Dhananjaya and Kusal put Sri Lanka in control",4:"Cricgoals graphic: India vs New Zealand 3rd ODI abandoned: Rain washes out Hamilton match",3:"Cricgoals graphic: Pakistan U19 vs Nepal U19: Farhan leads Pakistan to big win in U19 Asia Cup",2:"Cricgoals graphic: Reports: Man Utd set to sack Michael Carrick — Monaco meeting, Pochettino favourite",1:"Cricgoals graphic: Pakistan vs Sri Lanka 1st Test Day 2: Saud and Minhas put Pakistan in control in Rawalpindi"};
var POST_ALT_UR = {91:"کرک گولز گرافک: بھارت کے ایشیا کی براہ راست جگہ لینے کے بعد پاکستان اور نیوزی لینڈ کو LA28 اولمپک کوالیفائر کھیلنا ہوگا۔",88:"کرک گولز گرافک: کامران غلام، عبداللہ شفیق، بابر اعظم اور محمد باسط نے کراچی میں پریذیڈنٹس کپ کے پہلے دن سنچریاں بنائیں۔",85:"کرک گولز گرافک: جوفرا آرچر کہتے ہیں کوئی پی ایس ایل آفر نہیں آیا اور راجستھان رائلز ریٹینشن انہیں 2027 میں آئی پی ایل میں رکھتی ہے۔",83:"جیک فریزر میک گرک ایس سی جی پر سڈنی سکسز کے خلاف میلبورن رینیگیڈز کے لیے بگ بیش لیگ کی تاریخ کی تیز ترین سنچری کے بعد بیٹ اٹھائے ہوئے، پاس سکسز کا کھلاڑی گلابی کٹ میں۔",81:"کرک گولز گرافک: بلیک کیپس کا 15 سال کا انتظار ختم — نیوزی لینڈ نے ایڈیلیڈ ٹیسٹ میں آسٹریلیا کو 77 رنز سے ہرایا۔",80:"کرک گولز گرافک: کرسمس پر ٹاپ بمقابلہ باٹم — ہیورٹز کا ونر، آرسنل نے مانچسٹر یونائیٹڈ کو ایمیریٹس میں 3-2 ہرایا۔",79:"کرک گولز گرافک: پاکستان نے کیریبین میں تاریخ بنا دی — ام ہانی کی چار وکٹیں، پاکستان نے ویسٹ انڈیز ویمن کے خلاف 209 کا دفاع کیا۔",78:"احمد آباد کا نریندر مودی اسٹیڈیم، بھارت بمقابلہ سری لنکا تیسرے ون ڈے کا گراؤنڈ، 28 جولائی 2023 کی فائل تصویر۔",77:"ویسٹ انڈیز کی بیٹر چینیل ہنری، 2020 کی فائل تصویر، ویسٹ انڈیز بمقابلہ تھائی لینڈ میچ، پرتھ۔",76:"مانچسٹر یونائیٹڈ اور آرسنل کے کھلاڑی 4 ستمبر 2022 کو اولڈ ٹریفورڈ میں گیند کے لیے مقابلہ کرتے ہوئے۔",75:"Cricgoals graphic: Pakistan captain Fatima Sana, 77 not out aur teen wickets, Pakistan ne Roseau mein pehle women ODI mein West Indies ko paanch wickets se haraya, December 2026.",74:"Cricgoals graphic: Pat Cummins Adelaide Test se bahar, Steve Smith captain, Will O'Rourke aur Matt Henry bhi bahar, December 2026.",73:"آسٹریلیا کے آل راؤنڈر مچل مارش، 2018 کی فائل تصویر، سڈنی ایشز ٹیسٹ۔",72:"Cricgoals graphic: Sri Lanka 345/4, India 340, Sri Lanka 6 wickets se jeeta, Visakhapatnam, 13 December 2026.",71:"Cricgoals graphic: Manchester City 3, Chelsea 3, Etihad Stadium, 12 December 2026.",70:"Cricgoals scorecard graphic: Sharjah Warriorz 167/4, MI Emirates 166/8, Sharjah 6 wickets se jeeta, 11 December 2026.",69:"Cricgoals scorecard graphic: South Africa 214/3, Bangladesh 208/4, South Africa 7 wickets se jeeta, 10 December 2026.",68:"Cricgoals scorecard graphic: Dubai Capitals 174/6, Gulf Giants 168/8, Dubai 4 wickets se jeeta, 10 December 2026.",67:"Cricgoals graphic: Arsenal 2-4 Real Madrid; Mbappe ne 2 goals kiye.",66:"Cricgoals scorecard graphic: Sharjah Warriorz 183/5, Abu Dhabi Knight Riders 158/5, Sharjah 25 runs se jeeta, 9 December 2026.",65:"Cricgoals graphic: Bayern Munich vs Slavia Prague — Bayern Munich 3-5 Slavia Prague; Jurasek: 2 goals, 2 assists.",64:"Cricgoals graphic: Dubai Capitals vs Sharjah Warriorz — Dubai Capitals 160/8; Sharjah Warriorz 164/6; Raza 2/11 and 35*.",63:"Cricgoals graphic: Dubai Capitals vs Sharjah Warriorz — Capitals chase playoff place; Warriorz fight to stay alive.",62:"Cricgoals graphic: Gulf Giants vs MI Emirates — MI Emirates 152; Gulf Giants 155/2; Giants won by 8 wickets.",61:"Cricgoals graphic: MI Emirates vs Sharjah Warriorz — Sharjah 168/7; MI Emirates 169/4; Record 163 opening stand.",60:"Cricgoals graphic: Chelsea vs Liverpool — Chelsea 3-0 Liverpool; Caicedo 17 • Emegha 82 • Estevao 87.",59:"Cricgoals graphic: Abu Dhabi Knight Riders vs Gulf Giants — Knight Riders 177/8; Gulf Giants 178/4; Giants won by 6 wickets.",58:"Cricgoals graphic: Sharjah Warriorz vs Desert Vipers — Desert Vipers 164/7; Sharjah Warriorz 150/7; Vipers won by 14 runs.",57:"Cricgoals graphic: Chelsea vs Liverpool — Liverpool third on 25 points; Chelsea on 19 points.",56:"Cricgoals graphic: Sharjah Warriorz vs Desert Vipers — Both teams on 2 points; Babar Azam leads Vipers bid.",55:"Cricgoals graphic: Abu Dhabi Knight Riders vs Gulf Giants — Gulf Giants 154/5; Knight Riders 156/6; Knight Riders won by 4 wickets.",54:"Cricgoals graphic: MI Emirates vs Dubai Capitals — Dubai Capitals 141; MI Emirates 144/4; MI Emirates won by 6 wickets.",53:"Cricgoals graphic: Newcastle United vs Manchester United: Barnes double hands Pochettino third straight defeat",52:"Cricgoals graphic: Abu Dhabi Knight Riders vs Desert Vipers: Allen fifty seals chase as Vipers lose fourth straight",51:"Cricgoals graphic: Pakistan and UAE boards agree long-term ILT20 partnership",50:"Cricgoals graphic: MI Emirates vs Abu Dhabi Knight Riders: Pollard takes T20 runs record as Rashid reaches 750 wickets",49:"Cricgoals graphic: New Zealand vs India 2nd Test Day 5: Rain ends Christchurch Test as series finishes level",48:"Cricgoals graphic: New Zealand vs India 2nd Test Day 4: Rahul fifty keeps record chase alive",47:"Cricgoals graphic: Pakistan Shaheens vs Sri Lanka A: Sri Lanka A lift Rising Stars title after last-wicket thriller in Doha",46:"Cricgoals graphic: Manchester United vs Brentford: Wilson double sinks United in Pochettino's first home match",45:"Cricgoals graphic: New Zealand vs India 2nd Test Day 3: Jurel's 88 in vain as hosts stretch lead",44:"Cricgoals graphic: Pakistan Shaheens vs Sri Lanka A: Rising Stars final preview as unbeaten sides meet in Doha",43:"Cricgoals graphic: Nottingham Forest vs Chelsea: Gibbs-White double sinks Chelsea in Premier League",42:"Cricgoals graphic: New Zealand vs India 2nd Test Day 2: India reeling after Blundell 89, Akash Deep five-for",41:"Cricgoals graphic: Pakistan Shaheens beat Bangladesh A to reach Rising Stars final",40:"Cricgoals graphic: New Zealand vs India 2nd Test Day 1: Latham, Blundell fifties",39:"Cricgoals graphic: Sri Lanka A beat India A to reach Rising Stars final",38:"Cricgoals graphic: Champions League: Isak brace fires Liverpool past Club Brugge, Fernandes double not enough for Manchester United",37:"Cricgoals graphic: Rising Stars semi-finals: unbeaten Sri Lanka A face India A, Shaheens meet Bangladesh A",36:"Cricgoals graphic: Pakistan Shaheens hold off Nepal to top Group B as Sooryavanshi's record 204 fires India A into the semi-finals",35:"Cricgoals graphic: India vs New Zealand 2nd Test preview: Christchurch decider after Wellington draw",34:"Cricgoals graphic: Pakistan A vs India A: Pakistan A reach Asia Cup Rising Stars semi-finals",33:"Cricgoals graphic: Liverpool vs Man Utd: Pochettino's nightmare debut at Anfield",32:"Cricgoals graphic: Liverpool vs Manchester United preview: Pochettino's first game takes United to Anfield",31:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test: Pakistan win series in Rawalpindi",30:"Cricgoals graphic: India vs New Zealand 1st Test ends in a draw: Mitchell and Phillips save New Zealand",29:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test Day 3: Rathnayake leads Sri Lanka fightback in Rawalpindi",28:"Cricgoals graphic: Pochettino begins work at Manchester United: 'No time to think about rest — we must be ready for Anfield'",27:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test Day 3 preview: Sri Lanka trail by 153 with seven wickets left",26:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test Day 2: Ghazi Ghori fifty stretches Pakistan's lead",25:"Cricgoals graphic: Pochettino's USA farewell ends in win over Haiti as he starts Man Utd job today",24:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test Day 1: Azan Awais leads Pakistan in Rawalpindi",23:"Cricgoals graphic: Pochettino starts Man Utd job on Wednesday — first game Liverpool at Anfield on Sunday",22:"Cricgoals graphic: Pakistan vs Sri Lanka 2nd Test preview: series decider in Rawalpindi after drawn opener",21:"Cricgoals graphic: Cristiano Ronaldo cleared to play Portugal's World Cup opener as FIFA suspends two-match ban",20:"Cricgoals graphic: Portugal vs Armenia: Fernandes and Neves hat-tricks seal Portugal's World Cup place",19:"Cricgoals graphic: New Zealand vs India 5th ODI: Arshdeep stars as India seal series win",18:"Cricgoals graphic: Portugal vs Armenia preview: Portugal must win without suspended Ronaldo to seal World Cup place",17:"Cricgoals graphic: India vs Pakistan U19 Asia Cup Final: India win by 1 wicket off the last ball — Mohit Ulva 49*",16:"Cricgoals graphic: Portugal vs Ireland: Ronaldo sent off as Portugal's World Cup hopes hang in balance",15:"Cricgoals graphic: Scotland vs Denmark: Scotland qualify for the World Cup after 28 years",14:"Cricgoals graphic: Pakistan vs Sri Lanka 1st Test Day 5: Saud Shakeel 97 saves draw in Rawalpindi",13:"Cricgoals graphic: New Zealand vs India 4th ODI: Will Young and Matt Henry lead New Zealand to big win",12:"Cricgoals graphic: Man Utd confirm Mauricio Pochettino as new head coach — starts 18 Nov",11:"Cricgoals graphic: Pakistan vs Sri Lanka 1st Test Day 4: Saqib Khan stars on debut as Pakistan fight back",10:"Cricgoals graphic: Rishabh Pant Passes Fitness Test Ahead of India vs New Zealand Tests",9:"Cricgoals graphic: Pakistan vs Sri Lanka 1st Test Day 4 preview: Sri Lanka close in as rain threatens Rawalpindi",8:"Cricgoals graphic: Man Utd Pochettino deal agreed in principle: Glazer approves appointment, but wait goes on — Reports",7:"Cricgoals graphic: India vs New Zealand 4th ODI preview: India can seal the series at Bay Oval as Shreyas Iyer takes charge",6:"Cricgoals graphic: Pochettino to Man Utd: Manchester United finalising deal to appoint him — Reports",5:"Cricgoals graphic: Pakistan vs Sri Lanka 1st Test Day 3: Dhananjaya and Kusal put Sri Lanka in control",4:"Cricgoals graphic: India vs New Zealand 3rd ODI abandoned: Rain washes out Hamilton match",3:"Cricgoals graphic: Pakistan U19 vs Nepal U19: Farhan leads Pakistan to big win in U19 Asia Cup",2:"Cricgoals graphic: Reports: Man Utd set to sack Michael Carrick — Monaco meeting, Pochettino favourite",1:"Cricgoals graphic: Pakistan vs Sri Lanka 1st Test Day 2: Saud and Minhas put Pakistan in control in Rawalpindi"};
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

/* lead / hero — hamesha POSTS me pehli CRICKET post (hero cricket-only rule: football post kabhi hero nahi banti, wo Headlines me aati hai) */
function heroPost(){
  for(var i=0;i<POSTS.length;i++){ if(POSTS[i].cat==="cricket") return POSTS[i]; }
  return null;
}
function renderLead(){
  var p = heroPost();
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

/* headlines — newest 8 posts, hero post dobara nahi (hero cricket-only rule ke saath:
   aaj Post 67 pehle, phir 66, 65, 64, 63, 62, 61, 60; purani posts /archive me hain) */
function renderHeadlines(){
  var hero = heroPost();
  var list = POSTS.filter(function(p){ return !hero || p.id !== hero.id; }).slice(0, 8);
  var html = "";
  list.forEach(function(p){
    html += '<div class="hl"><h3><a href="'+PURL(p)+'">'+esc(PT(p))+'</a></h3><p class="hl-meta"><span class="rc">'+esc(SLABEL(sportOf(p.cat)))+'</span> • '+esc(PTIME(p))+'</p><a class="see-more" href="'+PURL(p)+'">'+esc(SEEMORE[LANG])+'<span class="sr-only">: '+esc(PT(p))+'</span></a></div>';
  });
  document.getElementById("hlGrid").innerHTML = html;
}

/* sport sections — har section me newest 6 posts (1 lead card + 5 side items);
   chip filter par bhi zyada se zyada 6, neeche section page ka link. Purani posts
   /cricket, /football aur archive pages par hain, homepage par poori list nahi. */
function renderSections(){
  var html = "";
  SPORTS.forEach(function(s){
    var all = postsOf(s.key);
    if(!all.length) return;
    var f = SPORT_FILTER[s.key] || "all";
    var filtered = f === "all" ? all : all.filter(function(p){ if(f==="fifa") return p.sub==="fifa"||p.sub==="world-cup"||p.sub==="worldcup"; if(f==="t20") return p.sub==="t20"||p.sub==="ilt20"; return p.sub === f; });
    var list = filtered.slice(0, 6);
    var sectionUrl = "/" + s.key;
    var archiveUrl = "/archive/" + s.key;
    var seeAllSport = LANG==="urdu" ? (s.key==="cricket" ? "تمام کرکٹ دیکھیں ←" : "تمام فٹ بال دیکھیں ←") : "See all " + s.key + " →";
    var archiveLabel = LANG==="urdu" ? (s.key==="cricket" ? "کرکٹ آرکائیو ←" : "فٹ بال آرکائیو ←") : (s.label + " archive →");
    var emptyLabel = LANG==="en" ? "No posts yet in this section" : LANG==="urdu" ? "اس سیکشن میں ابھی کوئی پوسٹ نہیں" : "Is section me abhi koi post nahi";
    html += '<section class="sport-sec" id="sec-'+s.key+'">'
      + '<div class="sec-title"><h2>'+esc(SLABEL(s))+'</h2><a href="'+sectionUrl+'">'+SEEALL[LANG]+'</a></div>';
    if(!list.length){
      html += '<p style="color:var(--muted)">'+esc(emptyLabel)+' — <a href="'+archiveUrl+'">'+esc(archiveLabel)+'</a></p></section>';
      return;
    }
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
        + '<span><h4>'+esc(PT(p))+'</h4><p>'+esc(PTIME(p))+'</p></span>'
        + '</a>';
    }
    html += '</div></div>';
    if(f !== "all") html += '<p style="margin:14px 0 0"><a href="'+sectionUrl+'">'+esc(seeAllSport)+'</a></p>';
    html += '</section>';
  });
  document.getElementById("sections").innerHTML = html;
}

/* Editor's Picks — editorial picks, traffic se measured nahi, is liye naam bhi editorial hai:
   Post 65 (Slavia upset), Post 61 (Waseem/Perera record stand), Post 50 (Pollard/Rashid records).
   Links hamesha POST_URL map se (PURL); title se slug kabhi mat banao. */
function renderEditorsPicks(){
  var picks = [65, 61, 50];
  var html = "";
  picks.forEach(function(id, idx){
    var p = byId(id); if(!p) return;
    html += '<a class="pop-item" href="'+PURL(p)+'"><span class="num">'+(idx+1)+'</span><h3>'+esc(PT(p))+'</h3><p>'+esc(SLABEL(sportOf(p.cat)))+'</p></a>';
  });
  document.getElementById("popGrid").innerHTML = html;
}

function renderAll(){
  if(typeof POSTS==="undefined") return;
  renderNav(); renderSubNav(); renderLead(); renderHeadlines(); renderSections(); renderEditorsPicks();
}

/* reader */
function ensureBodies(cb){ if(typeof PB!=="undefined"){ cb(); return; } var s=document.createElement("script"); s.src="https://cricgoals.online/posts-bodies.js?v=20270101a"; s.onload=cb; document.head.appendChild(s); }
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
var SPORT_UR = {cricket:"کرکٹ",football:"فٹ بال"};
var ALT_UR = {cricket:"کرکٹ اسٹیڈیم میں میچ اور ہجوم",football:"بڑا فٹ بال اسٹیڈیم"};
var TIME_UR = {"3 min parhai":"3 منٹ پڑھائی","4 min parhai":"4 منٹ پڑھائی","5 min parhai":"5 منٹ پڑھائی","6 min parhai":"6 منٹ پڑھائی"};
var UI_FWD = {
"Series":"سیریز","Records aur Stats":"ریکارڈز اور اعداد و شمار","Terms aur Disclaimer":"شرائط اور دستبرداری",
"Editor ki Pasand":"ایڈیٹر کی پسند","Archive":"آرکائیو","Home":"ہوم",
"Har wicket. Har goal.":"ہر وکٹ۔ ہر گول۔",
"Cricket aur football ki khabrain, match previews, records aur analysis. Asli reporting, fans ke liye likhi hui.":"کرکٹ اور فٹبال کی خبریں، میچ پری ویوز، ریکارڈز اور تجزیے۔ اصل رپورٹنگ، شائقین کے لیے لکھی گئی۔",
"Sections":"سیکشنز","Company":"کمپنی","Hamare Baare Me":"ہمارے بارے میں","Rabta":"رابطہ","Privacy Policy":"پرائیویسی پالیسی",
"© 2026 CricGoals. Tamam huqooq mehfooz hain.":"© 2026 کرک گولز۔ تمام حقوق محفوظ ہیں۔",
"Cric":"کرک","Goals":"گولز","goals":"گولز","Cricgoals":"کرک گولز",
"✕ Search saaf karen":"✕ تلاش صاف کریں",
"Headlines":"سرخیاں","See all →":"تمام دیکھیں ←",
" — News Desk":" — نیوز ڈیسک"," — News Desk • ":" — نیوز ڈیسک • "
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
  addRec("ILT20 hub", "ILT20 hub", "آئی ایل ٹی 20 حب");
  addRec("Standings, results and the playoff race from the ILT20 matches Cricgoals has covered.", "ILT20 ke un matches ki standings, results aur playoff race jinhen Cricgoals ne cover kiya hai.", "آئی ایل ٹی 20 کے ان میچز کی اسٹینڈنگز، نتائج اور پلے آف دوڑ جنہیں کرک گولز نے کور کیا ہے۔");
  addRec("Test series", "Test series", "ٹیسٹ سیریز");
  addRec("Pakistan vs Sri Lanka and New Zealand vs India — results, key performers and day-by-day reports.", "Pakistan vs Sri Lanka aur New Zealand vs India — results, key performers aur roz-ba-roz reports.", "پاکستان بمقابلہ سری لنکا اور نیوزی لینڈ بمقابلہ بھارت — نتائج، اہم کھلاڑی اور روز بہ روز رپورٹس۔");
  addRec("Records and milestones from matches covered by Cricgoals, each linked to its match report.", "Cricgoals ke cover kiye gaye matches ke records aur milestones, har aik apni match report se linked.", "کرک گولز کے کور کیے گئے میچز کے ریکارڈز اور سنگ میل، ہر ایک اپنی میچ رپورٹ سے منسلک۔");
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
  if(lang==="urdu" && typeof URP==="undefined"){ var _s=document.createElement("script"); _s.src="https://cricgoals.online/posts-ur.js?v=20270101a"; _s.onload=function(){ setLang("urdu"); }; document.head.appendChild(_s); return; }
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
  {title:"Terms & Disclaimer", url:"https://cricgoals.online/terms", keys:"terms disclaimer conditions"},
  {title:"Cricket", url:"https://cricgoals.online/cricket", keys:"cricket ilt20 test series odi"},
  {title:"Football", url:"https://cricgoals.online/football", keys:"football premier league champions league world cup"},
  {title:"Archive", url:"https://cricgoals.online/archive", keys:"archive older posts purani posts"},
  {title:"Records & Stats", url:"https://cricgoals.online/records", keys:"records stats milestones record"},
  {title:"ILT20", url:"https://cricgoals.online/ilt20", keys:"ilt20 standings results playoff"},
  {title:"Test Series", url:"https://cricgoals.online/series", keys:"test series pakistan sri lanka new zealand india"}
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
    L3("<h2>Who We Are</h2><p><strong>Cricgoals</strong> is a cricket and football website. We publish match reports, match previews and analysis, with English as the default language and Roman Urdu and Urdu versions available through the language switcher.</p><p>Articles are published under the byline Sheryar Khan. Our sourcing, checking and corrections approach is set out in our <a href=\"https://cricgoals.online/editorial-policy\">Editorial &amp; Corrections Policy</a>.</p>",
       "<h2>Hum Kaun Hain</h2><p><strong>Cricgoals</strong> cricket aur football ki website hai. Hum match reports, match previews aur analysis publish karte hain; English default language hai aur Roman Urdu aur Urdu versions language switcher se milte hain.</p><p>Articles Sheryar Khan ke byline se publish hote hain. Sources, checking aur corrections ka tareeqa hamari <a href=\"https://cricgoals.online/editorial-policy\">Editorial &amp; Corrections Policy</a> mein hai.</p>",
       "<h2>ہم کون ہیں</h2><p><strong>کرک گولز</strong> کرکٹ اور فٹ بال کی ویب سائٹ ہے۔ ہم میچ رپورٹس، میچ پری ویوز اور تجزیے شائع کرتے ہیں؛ انگریزی بنیادی زبان ہے اور رومن اردو اور اردو ورژن زبان کے سوئچر سے ملتے ہیں۔</p><p>مضامین شیریار خان کے نام سے شائع ہوتے ہیں۔ ذرائع، جانچ اور تصحیح کا طریقہ ہماری <a href=\"https://cricgoals.online/editorial-policy\">ادارتی و تصحیحی پالیسی</a> میں ہے۔</p>"),
    L3("<h2>What We Cover</h2><p>Cricgoals covers cricket and football only. Cricket coverage focuses on selected international series and tournaments, youth and A-team tournaments, and franchise leagues we are actively following, such as the ILT20. Football coverage focuses on selected club and international football, including the Premier League, the UEFA Champions League and World Cup qualifying and tournament coverage.</p><p>We do not cover every match, league or competition, and Cricgoals does not currently provide a live-scores service or a player-profile database.</p>",
       "<h2>Hum Kya Cover Karte Hain</h2><p>Cricgoals sirf cricket aur football cover karta hai. Cricket coverage selected international series aur tournaments, youth aur A-team tournaments, aur un franchise leagues par hai jinhein hum actively follow kar rahe hain, jaise ILT20. Football coverage selected club aur international football par hai, jin mein Premier League, UEFA Champions League aur World Cup qualifying aur tournament coverage shamil hai.</p><p>Hum har match, league ya competition cover nahi karte, aur Cricgoals is waqt live-scores service ya player-profile database faraham nahi karta.</p>",
       "<h2>ہم کیا کور کرتے ہیں</h2><p>کرک گولز صرف کرکٹ اور فٹ بال کور کرتا ہے۔ کرکٹ کوریج منتخب بین الاقوامی سیریز اور ٹورنامنٹس، یوتھ اور اے ٹیم ٹورنامنٹس، اور ان فرنچائز لیگز پر ہے جنہیں ہم فعال طور پر فالو کر رہے ہیں، جیسے آئی ایل ٹی 20۔ فٹ بال کوریج منتخب کلب اور بین الاقوامی فٹ بال پر ہے، جن میں پریمیئر لیگ، یوئیفا چیمپئنز لیگ اور ورلڈ کپ کوالیفائنگ اور ٹورنامنٹ کوریج شامل ہے۔</p><p>ہم ہر میچ، لیگ یا مقابلہ کور نہیں کرتے، اور کرک گولز اس وقت لائیو اسکورز سروس یا کھلاڑی پروفائل ڈیٹا بیس فراہم نہیں کرتا۔</p>"),
    L3("<h2>Our Editorial Standards</h2><p>We check scores, dates, names and other key facts against official or other reputable sources before publication. Unconfirmed news is labelled as a report and the reporting source is named. When we make a material mistake, we correct the article and note the correction.</p>",
       "<h2>Hamare Tahreeri Usool</h2><p>Hum scores, dates, names aur doosre ahem facts publish karne se pehle official ya doosre bharose ke sources se check karte hain. Confirm na hone wali khabar ko report likha jata hai aur reporting source ka naam diya jata hai. Ahem ghalti ho to article durust kar ke correction note kiya jata hai.</p>",
       "<h2>ہمارے ادارتی معیار</h2><p>ہم اسکورز، تاریخیں، نام اور دیگر اہم حقائق شائع کرنے سے پہلے سرکاری یا دیگر قابلِ بھروسا ذرائع سے چیک کرتے ہیں۔ غیر تصدیق شدہ خبر کو رپورٹ لکھا جاتا ہے اور رپورٹنگ ذریعے کا نام دیا جاتا ہے۔ اہم غلطی ہو تو مضمون درست کر کے تصحیح درج کی جاتی ہے۔</p>"),
    L3("<h2>Languages</h2><p>English is the default language on Cricgoals. Roman Urdu and Urdu versions are available through the language switcher at the top of the page. The three versions are translations of the same coverage.</p>",
       "<h2>Zabanen</h2><p>Cricgoals par English default language hai. Roman Urdu aur Urdu versions page ke upar language switcher se milte hain. Teeno versions aik hi coverage ke tarjume hain.</p>",
       "<h2>زبانیں</h2><p>کرک گولز پر انگریزی بنیادی زبان ہے۔ رومن اردو اور اردو ورژن پیج کے اوپر زبان کے سوئچر سے ملتے ہیں۔ تینوں ورژن ایک ہی کوریج کے ترجمے ہیں۔</p>")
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
  return [document.querySelector("main")];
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

