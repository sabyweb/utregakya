'use strict';

// Shared stations use one key across all services. Keep the original nine IDs first.
const stationNames = {
  CCG: 'Churchgate',
  BCL: 'Mumbai Central',
  DR: 'Dadar',
  BA: 'Bandra',
  ADH: 'Andheri',
  GMN: 'Goregaon',
  MDD: 'Malad',
  KILE: 'Kandivali',
  BVI: 'Borivali',
  MEL: 'Marine Lines',
  CYR: 'Charni Road',
  GTR: 'Grant Road',
  MX: 'Mahalaxmi',
  PL: 'Lower Parel',
  PBHD: 'Prabhadevi',
  MRU: 'Matunga Road',
  MM: 'Mahim',
  KHAR: 'Khar Road',
  STC: 'Santacruz',
  VLP: 'Vile Parle',
  JOS: 'Jogeshwari',
  RMAR: 'Ram Mandir',
  DIC: 'Dahisar',
  MIRA: 'Mira Road',
  BYR: 'Bhayandar',
  NIG: 'Naigaon',
  BSR: 'Vasai Road',
  NSP: 'Nalasopara',
  VR: 'Virar',
  VTN: 'Vaitarna',
  SAH: 'Saphale',
  KLV: 'Kelva Road',
  PLG: 'Palghar',
  UOI: 'Umroli',
  BOR: 'Boisar',
  VGN: 'Vangaon',
  DRD: 'Dahanu Road',
  CSMT: 'CSMT',
  MSD: 'Masjid',
  SNRD: 'Sandhurst Road',
  BY: 'Byculla',
  CHG: 'Chinchpokli',
  CRD: 'Currey Road',
  PR: 'Parel',
  MTN: 'Matunga',
  SION: 'Sion',
  CLA: 'Kurla',
  VVH: 'Vidyavihar',
  GC: 'Ghatkopar',
  VK: 'Vikhroli',
  KJRD: 'Kanjurmarg',
  BND: 'Bhandup',
  NHU: 'Nahur',
  MLND: 'Mulund',
  TNA: 'Thane',
  KLVA: 'Kalva',
  MBQ: 'Mumbra',
  DIVA: 'Diva',
  KOPR: 'Kopar',
  DI: 'Dombivli',
  THK: 'Thakurli',
  KYN: 'Kalyan',
  VLDI: 'Vithalwadi',
  ULNR: 'Ulhasnagar',
  ABH: 'Ambernath',
  BUD: 'Badlapur',
  VGI: 'Vangani',
  SHLU: 'Shelu',
  NRL: 'Neral',
  BVS: 'Bhivpuri Road',
  KJT: 'Karjat',
  PDI: 'Palasdari',
  KLY: 'Kelavli',
  DLV: 'Dolavali',
  LWJ: 'Lowjee',
  KHPI: 'Khopoli',
  SHAD: 'Shahad',
  ABY: 'Ambivli',
  TLA: 'Titwala',
  KDV: 'Khadavli',
  VSD: 'Vasind',
  ASO: 'Asangaon',
  ATG: 'Atgaon',
  THS: 'Thansit',
  KE: 'Khardi',
  OMB: 'Umbermali',
  KSRA: 'Kasara',
  DKRD: 'Dockyard Road',
  RRD: 'Reay Road',
  CTGN: 'Cotton Green',
  SVE: 'Sewri',
  VDLR: 'Wadala Road',
  GTBN: 'GTB Nagar',
  CHF: 'Chunabhatti',
  TKNG: 'Tilak Nagar',
  CMBR: 'Chembur',
  GV: 'Govandi',
  MNKD: 'Mankhurd',
  VSH: 'Vashi',
  SNCR: 'Sanpada',
  JNJ: 'Juinagar',
  NEU: 'Nerul',
  SWDK: 'Seawoods Darave',
  BEPR: 'CBD Belapur',
  KHAG: 'Kharghar',
  MANR: 'Mansarovar',
  KNDS: 'Khandeshwar',
  PNVL: 'Panvel',
  KCE: 'King’s Circle',
  DIGH: 'Digha Gaon',
  AIRL: 'Airoli',
  RABE: 'Rabale',
  GNSL: 'Ghansoli',
  KPHN: 'Kopar Khairane',
  TUH: 'Turbhe',
  TRGR: 'Targhar',
  BMDR: 'Bamandongri',
  KARP: 'Kharkopar',
  GAVN: 'Gavhan',
  SEMK: 'Shemtikhar',
  NESA: 'Nhava Sheva',
  DRGI: 'Dronagiri',
  URAN: 'Uran'
};

// Elapsed minutes at each stop of a single train, in travel order. See SOURCES.md.
const westernRailway = {
  90576: 'BVI:0 KILE:6 MDD:9 GMN:12 ADH:21 BA:34 DR:44 BCL:55 CCG:65',
  90578: 'BVI:0 KILE:6 MDD:9 GMN:12 ADH:21 BA:34 DR:44 BCL:55 CCG:66',
  90582: 'BVI:0 ADH:15 BA:25 DR:31 BCL:38 CCG:50',
  90588: 'BVI:0 ADH:14 BA:22 DR:27 BCL:34 CCG:44',
  90594: 'BVI:0 KILE:6 MDD:9 GMN:12 ADH:22 BA:31 DR:36 BCL:43 CCG:53',
  90833: 'CCG:0 BCL:10 DR:21 BA:30 ADH:44 GMN:53 MDD:57 KILE:60 BVI:67',
  90837: 'CCG:0 BCL:10 DR:17 BA:22 ADH:31 BVI:46',
  90839: 'CCG:0 BCL:10 DR:21 BA:30 ADH:45 GMN:54 MDD:58 KILE:61 BVI:68',
  90841: 'CCG:0 BCL:10 DR:21 BA:30 ADH:45 GMN:54 MDD:58 KILE:61 BVI:67',
  90843: 'CCG:0 BCL:10 DR:17 BA:23 ADH:33 BVI:48',
  90849: 'CCG:0 BCL:10 DR:21 BA:30 ADH:45 GMN:53 MDD:57 KILE:60 BVI:68',
};

const timetable = {
  'Western': {
    91093: 'CCG:0 MEL:3 CYR:5 GTR:8 BCL:10 MX:13 PL:16 PBHD:19 DR:21 MRU:23 MM:26 BA:30 KHAR:34 STC:37 VLP:40 ADH:44 JOS:48 RMAR:51 GMN:53 MDD:57 KILE:60 BVI:66 DIC:70 MIRA:75 BYR:80 NIG:86 BSR:91 NSP:96 VR:104',
    90172: 'VR:0 NSP:6 BSR:11 NIG:16 BYR:22 MIRA:27 DIC:31 BVI:35 KILE:40 MDD:43 GMN:46 RMAR:48 JOS:51 ADH:56 VLP:59 STC:62 KHAR:65 BA:69 MM:72 MRU:75 DR:79 PBHD:81 PL:84 MX:87 BCL:90 GTR:92 CYR:94 MEL:97 CCG:101',
    90127: 'CCG:0 MEL:4 CYR:6 GTR:9 BCL:11 DR:18 BA:23 ADH:32 BVI:46 DIC:51 MIRA:56 BYR:61 NIG:67 BSR:72 NSP:78 VR:85',
    92026: 'VR:0 NSP:6 BSR:11 NIG:15 BYR:21 MIRA:26 DIC:30 BVI:35 ADH:49 BA:58 DR:64 BCL:71 CCG:81',
    93007: 'CCG:0 MEL:4 CYR:7 GTR:10 BCL:13 DR:22 BA:26 ADH:35 BVI:48 BYR:55 BSR:62 VR:72 VTN:82 SAH:90 KLV:96 PLG:105 UOI:122 BOR:128 VGN:139 DRD:164',
    93026: 'DRD:0 VGN:15 BOR:35 UOI:41 PLG:47 KLV:55 SAH:61 VTN:69 VR:79 BSR:90 BYR:98 BVI:111 ADH:127 BA:137 DR:141 BCL:150 GTR:153 CYR:157 MEL:159 CCG:162',
    93027: 'VR:0 VTN:10 SAH:18 KLV:24 PLG:32 UOI:38 BOR:44 VGN:59 DRD:85',
    93006: 'DRD:0 VGN:14 BOR:22 UOI:28 PLG:34 KLV:42 SAH:48 VTN:55 VR:70'
  },
  'Central': {
    97011: 'CSMT:0 MSD:3 SNRD:5 BY:8 CHG:10 CRD:12 PR:15 DR:18 MTN:21 SION:24 CLA:28 VVH:31 GC:34 VK:38 KJRD:41 BND:44 NHU:47 MLND:50 TNA:55 KLVA:59 MBQ:65 DIVA:69 KOPR:74 DI:78 THK:82 KYN:89',
    97004: 'KYN:0 THK:7 DI:10 KOPR:13 DIVA:18 MBQ:22 KLVA:28 TNA:32 MLND:36 NHU:39 BND:42 KJRD:45 VK:48 GC:52 VVH:55 CLA:58 SION:62 MTN:65 DR:69 PR:72 CRD:75 CHG:77 BY:79 SNRD:82 MSD:85 CSMT:88',
    95003: 'CSMT:0 BY:8 DR:13 CLA:20 GC:24 MLND:36 TNA:40 DI:56 KYN:65 VLDI:69 ULNR:72 ABH:76 BUD:83 VGI:91 SHLU:95 NRL:99 BVS:106 KJT:116 PDI:121 KLY:128 DLV:131 LWJ:135 KHPI:141',
    95002: 'KHPI:0 LWJ:4 DLV:8 KLY:11 PDI:18 KJT:30 BVS:39 NRL:46 SHLU:50 VGI:54 BUD:62 ABH:69 ULNR:73 VLDI:76 KYN:82 DI:88 DIVA:93 TNA:104 MLND:108 GC:119 CLA:123 DR:131 BY:138 CSMT:148',
    95403: 'CSMT:0 BY:9 DR:15 CLA:22 GC:26 MLND:38 TNA:42 DI:54 KYN:62 SHAD:67 ABY:70 TLA:76 KDV:83 VSD:90 ASO:96 ATG:105 THS:110 KE:115 OMB:121 KSRA:132',
    95406: 'KSRA:0 OMB:11 KE:17 THS:22 ATG:27 ASO:37 VSD:43 KDV:50 TLA:57 ABY:63 SHAD:66 KYN:75 DI:82 TNA:94 MLND:98 VK:106 CLA:114 DR:122 BY:128 CSMT:136'
  },
  'Harbour': {
    98037: 'CSMT:0 MSD:3 SNRD:6 DKRD:8 RRD:10 CTGN:12 SVE:15 VDLR:18 GTBN:23 CHF:26 CLA:29 TKNG:32 CMBR:34 GV:37 MNKD:40 VSH:49 SNCR:51 JNJ:54 NEU:58 SWDK:62 BEPR:66 KHAG:70 MANR:73 KNDS:76 PNVL:81',
    98026: 'PNVL:0 KNDS:6 MANR:9 KHAG:12 BEPR:16 SWDK:20 NEU:23 JNJ:26 SNCR:29 VSH:31 MNKD:39 GV:42 CMBR:44 TKNG:47 CLA:50 CHF:53 GTBN:56 VDLR:62 SVE:65 CTGN:68 RRD:70 DKRD:73 SNRD:75 MSD:77 CSMT:79',
    98719: 'CSMT:0 MSD:3 SNRD:6 DKRD:8 RRD:10 CTGN:12 SVE:15 VDLR:18 KCE:22 MM:25 BA:29 KHAR:33 STC:36 VLP:39 ADH:43 JOS:47 RMAR:50 GMN:54',
    98726: 'GMN:0 RMAR:4 JOS:7 ADH:11 VLP:15 STC:18 KHAR:21 BA:25 MM:28 KCE:31 VDLR:37 SVE:40 CTGN:43 RRD:45 DKRD:48 SNRD:50 MSD:52 CSMT:56',
    98914: 'GMN:0 RMAR:5 JOS:8 ADH:12 VLP:16 STC:19 KHAR:22 BA:27 MM:30 KCE:33 VDLR:47 GTBN:53 CHF:56 CLA:59 TKNG:62 CMBR:64 GV:67 MNKD:70 VSH:79 SNCR:81 JNJ:84 NEU:88 SWDK:91 BEPR:95 KHAG:99 MANR:102 KNDS:105 PNVL:109',
    98901: 'PNVL:0 KNDS:5 MANR:8 KHAG:11 BEPR:15 SWDK:19 NEU:22 JNJ:25 SNCR:28 VSH:30 MNKD:38 GV:41 CMBR:43 TKNG:46 CLA:49 CHF:52 GTBN:55 VDLR:64 KCE:69 MM:72 BA:76 KHAR:80 STC:83 VLP:86 ADH:90 JOS:94 RMAR:97 GMN:101'
  },
  'Trans-Harbour': {
    99011: 'TNA:0 DIGH:6 AIRL:8 RABE:11 GNSL:14 KPHN:17 TUH:21 JNJ:25 NEU:29 SWDK:33 BEPR:37 KHAG:41 MANR:44 KNDS:47 PNVL:52',
    99008: 'PNVL:0 KNDS:6 MANR:9 KHAG:12 BEPR:16 SWDK:20 NEU:24 JNJ:28 TUH:32 KPHN:36 GNSL:39 RABE:42 AIRL:45 DIGH:48 TNA:54',
    99443: 'TNA:0 DIGH:6 AIRL:8 RABE:11 GNSL:14 KPHN:17 TUH:21 SNCR:25 VSH:29',
    99402: 'VSH:0 SNCR:4 TUH:8 KPHN:12 GNSL:15 RABE:18 AIRL:21 DIGH:24 TNA:29'
  },
  'Uran': {
    99609: 'NEU:0 SWDK:5 TRGR:11 BMDR:14 KARP:18 GAVN:22 SEMK:26 NESA:29 DRGI:32 URAN:34',
    99610: 'URAN:0 DRGI:3 NESA:6 SEMK:9 GAVN:13 KARP:17 BMDR:21 TRGR:24 SWDK:29 NEU:34',
    99705: 'BEPR:0 TRGR:10 BMDR:13 KARP:17 GAVN:21 SEMK:25 NESA:28 DRGI:31 URAN:33',
    99706: 'URAN:0 DRGI:3 NESA:6 SEMK:9 GAVN:13 KARP:17 BMDR:21 TRGR:24 BEPR:33'
  },
};

const codes = Object.keys(stationNames);
const stations = Object.values(stationNames);
const stationLines = stations.map(() => new Set());
const direct = stations.map(() => new Map());

// Count a direct trip only if both stops appear on the same train.
function indexServices(line, trains, network) {
  for (const row of Object.values(trains)) {
    const stops = row.split(' ').map(stop => {
      const [code, minute] = stop.split(':');
      const id = codes.indexOf(code);
      stationLines[id].add(line);
      return {id, minute: Number(minute)};
    });
    for (let i = 0; i < stops.length; i++) {
      const start = stops[i];
      const legs = network[start.id];
      for (let j = i + 1; j < stops.length; j++) {
        const end = stops[j];
        const minutes = end.minute - start.minute;
        if (minutes < (legs.get(end.id) ?? Infinity)) legs.set(end.id, minutes);
      }
    }
  }
}

for (const [line, trains] of Object.entries(timetable)) indexServices(line, trains, direct);

// Prefer the official sample for the original 36 pairs so earlier tickets stay comparable.
const original = stations.map(() => new Map());
indexServices('Western', westernRailway, original);
original.forEach((legs, from) => {
  for (const [to, minutes] of legs) direct[from].set(to, minutes);
});

const interchanges = new Set([
  'DR', 'MM', 'BA', 'ADH', 'GMN', 'BVI', 'VR', 'CSMT', 'SNRD', 'CLA',
  'TNA', 'KYN', 'VDLR', 'VSH', 'SNCR', 'JNJ', 'NEU', 'SWDK', 'BEPR', 'TUH', 'TRGR'
].map(code => codes.indexOf(code)));

function journey(from, to) {
  if (!direct[from] || !direct[to] || from === to) return null;
  if (direct[from].has(to)) return {minutes: direct[from].get(to), via: []};

  // Each layer adds one change. Compare times within a layer before advancing.
  const visited = new Set();
  let frontier = new Map([[from, {minutes: 0, via: []}]]);
  while (frontier.size) {
    const next = new Map();
    for (const [at, route] of frontier) {
      visited.add(at);
      for (const [end, ride] of direct[at]) {
        if (end !== to && !interchanges.has(end)) continue;
        if (visited.has(end) || frontier.has(end)) continue;
        const minutes = route.minutes + ride;
        if (minutes >= (next.get(end)?.minutes ?? Infinity)) continue;
        next.set(end, {minutes, via: end === to ? route.via : [...route.via, end]});
      }
    }
    if (next.has(to)) return next.get(to);
    frontier = next;
  }
  return null;
}

function duration(from, to) {
  return journey(from, to)?.minutes;
}

const aliases = {
  CCG: ['CCG'], BCL: ['Bombay Central', 'MMCT', 'BCT'], DR: ['Dadar Central', 'Dadar Western'],
  KILE: ['Kandivli'], BVI: ['Borivli', 'BVI'], ADH: ['ADH'], GMN: ['GMN'],
  VLP: ['Ville Parle'], PBHD: ['Elphinstone Road', 'Elphinston Road'],
  MX: ['Mahalakshmi'], MRU: ['Matunga Rd'], MM: ['Mahim Junction'],
  MIRA: ['Mira Rd'], BYR: ['Bhayander'], BSR: ['Bassein Road', 'Vasai Rd'],
  NSP: ['Nallasopara', 'Nallasupara', 'Nala Supara'],
  KLV: ['Kelve Road'], DRD: ['Dahanu Rd'], SAH: ['Safale'],
  CSMT: ['CST', 'VT', 'Mumbai CST', 'Mumbai CSMT', 'Mumbai VT', 'Bombay VT',
    'Victoria Terminus', 'Chhatrapati Shivaji Maharaj Terminus', 'Chhatrapati Shivaji Terminus', 'CSTM'],
  MSD: ['Masjid Bunder', 'Masjid Bandar'], SNRD: ['Sandhurst Rd'], CHG: ['Chinchpokali'],
  CRD: ['Curry Road'], CLA: ['Kurla Junction'], VK: ['Vikroli'],
  KLVA: ['Kalwa'], KYN: ['Kalyan Junction', 'KYN'], DI: ['Dombivali', 'Dombivili'],
  VLDI: ['Vitthalwadi'], ABH: ['Ambarnath'], KJT: ['Karjat Junction'],
  ABY: ['Ambivali'], TLA: ['Titvala'], VSD: ['Washind', 'Vashind'], OMB: ['Oombermali', 'Umbarmali'],
  VDLR: ['Vadala Road', 'Wadala Rd'], SVE: ['Shivdi', 'Sewree'],
  GTBN: ['Guru Tegh Bahadur Nagar', 'Guru Teg Bahadur Nagar', 'GTBN'],
  BEPR: ['Belapur', 'Belapur CBD'], SWDK: ['Seawoods Darave Karave', 'Seawoods Darawe'],
  PNVL: ['Panvel Junction', 'PNVL'], DIGH: ['Dighe', 'Digha'],
  KPHN: ['Kopar Khairne'], SEMK: ['Shematikhar'], NESA: ['Nava Sheva']
};

function searchKey(value) {
  return value.toLowerCase().replace(/[\s.'’\-]/g, '');
}

const stationIndex = stations.map((name, id) => ({
  id, name: searchKey(name), aliases: (aliases[codes[id]] || []).map(searchKey)
})).sort((a, b) => a.name.localeCompare(b.name, 'en'));

function stationMatches(query) {
  const key = searchKey(query);
  const primary = [], alternate = [];
  for (const entry of stationIndex) {
    if (entry.name.startsWith(key)) primary.push(entry.id);
    else if (entry.aliases.some(alias => alias.startsWith(key))) alternate.push(entry.id);
  }
  return primary.concat(alternate);
}

function stationId(value) {
  const key = searchKey(value);
  return stationIndex.find(entry => entry.name === key || entry.aliases.includes(key))?.id;
}

function hoursFor(a,b,days,months) {
  return Math.floor((duration(a,b)+duration(b,a))*days*months*4/60*10)/10;
}

// An annual board carries its calendar cutoff in its link, so all riders count the same period.
function indiaDate(date = new Date()) {
  return new Date(date.getTime() + 330 * 60000).toISOString().slice(0, 10);
}
function annualDate(date = new Date()) {
  const today = indiaDate(date);
  return today > '2026-12-31' ? '2026-12-31' : today;
}
function monthWeights(cutoff) {
  if (!/^2026-\d{2}-\d{2}$/.test(cutoff)) return [];
  const date = new Date(cutoff+'T00:00:00Z');
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0,10)!==cutoff) return [];
  const last = date.getUTCMonth();
  const daysInMonth = new Date(Date.UTC(2026,last+1,0)).getUTCDate();
  return Array.from({length:last+1}, (_,m)=>m===last ? date.getUTCDate()/daysInMonth : 1);
}
function boardCutoff(id) {
  const match = /^y(2026-\d{2}-\d{2})-[a-f0-9]{32}$/.exec(id || '');
  return match && monthWeights(match[1]).length ? match[1] : null;
}

'use strict';
const $=id=>document.getElementById(id);
const apiEndpoint = document.documentElement.dataset.api || '/api';
const lang='en';
const frag=new URLSearchParams(location.hash.slice(1));
const qa=frag.get('qa')==='1' || new URLSearchParams(location.search).get('qa')==='1';
const localName=k=>qa?'qa-'+k:k;
function localGet(k) {
  try { return localStorage.getItem(localName(k)); } catch { return null; }
}
function localSet(k,v) {
  const name=localName(k);
  try {
    if (v==null) localStorage.removeItem(name);
    else localStorage.setItem(name,v);
  } catch {}
}
const uuid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
async function digest(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(b).slice(0,16),v=>v.toString(16).padStart(2,'0')).join('')}
// Static Pages always serves the root. Only the API sees the short code.
const session=(()=>{
  const name=localName('uk-tab');
  try {
    const id=sessionStorage.getItem(name) || uuid();
    sessionStorage.setItem(name,id);
    return id;
  } catch { return uuid(); }
})();
function armFor(id) { return parseInt(id[0],16)<8?'a':'b'; }
let transfer=null;
let unavailable=false;
const shortCode=frag.get('t') || frag.get('s');
if (shortCode) {
  const notice=$('inviteMsg');
  notice.hidden=false;
  notice.textContent='Opening ticket…';
  $('journey').inert=true;
  try {
    const ticket=await api({op:'resolve',code:shortCode});
    frag.set('b',ticket.board);
    if (frag.has('s')) {
      if (!localGet('lh-edit-'+ticket.board)) transfer=ticket;
    } else {
      frag.set('r',ticket.id);
      frag.set('c',armFor(ticket.id));
    }
  } catch(error) {
    if (error.status===404) frag.set('expired','1');
    else unavailable=true;
  } finally {
    $('journey').inert=false;
    notice.hidden=true;
  }
}
const validId=v=>typeof v==='string'&&/^[a-f0-9]{32}$/.test(v);
const parentStudy=validId(frag.get('p'))?frag.get('p'):null;
const incoming=transfer?.board || frag.get('b');
let boardId=validId(incoming)||boardCutoff(incoming)?incoming:null;
const cutoff=boardCutoff(boardId)||annualDate();
const matchesPeriod = () => !boardId || Boolean(boardCutoff(boardId)) === annual;
let annual=boardId?!!boardCutoff(boardId):indiaDate().startsWith('2026-12');
const activeMonths=new Set();
const monthNames=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dateLabel=()=>new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(cutoff+'T00:00:00Z'));
const periodLabel=()=>annual?'2026':'Lifetime';
const inviter=frag.get('r');
const ctaArm = armFor;
const prompts = {a:'Guess yours before you tap', b:'Tera kitna hua?'};
// Only tagged caption links qualify. Exclude our own and legacy invites.
const incomingArm = frag.get('c');
const invited = boardId && validId(inviter) && incomingArm === ctaArm(inviter)
  && !localGet('lh-edit-'+boardId) && !localGet('lh-previous-'+boardId+'-'+inviter);
let receipt;
let inviteOpened = false;
let inviteFinished = false;
let longCommute = false;
let step=0,days=0,unit='y',result=null,rows=[],joined=null,boardGone=false,started=false,busy=false,studyId=null;
let key=(boardId&&localGet('lh-edit-'+boardId))||uuid(),studyKey=uuid();
let previousStudy=null;
try{previousStudy=JSON.parse(localGet('lh-study'))}catch{}
if(previousStudy?.expires>Date.now()&&validId(previousStudy.key)&&validId(previousStudy.id)){studyKey=previousStudy.key;studyId=previousStudy.id;$('study').checked=true}else localSet('lh-study',null);
const ownStored=()=>{try{return JSON.parse(localGet('lh-entry-'+boardId))}catch{return null}};
if (transfer) {
  joined={...transfer,line:frag.get('line')};
  result=transfer.hours;
  step=3;
} else if (boardId) {
  joined=ownStored();
  if (joined && localGet('lh-edit-'+boardId)) {
    result=joined.hours;
    step=3;
  } else joined=null;
}
const num=v=>new Intl.NumberFormat('en-IN',{maximumFractionDigits:1}).format(v);
const show=(id,on)=>{$(id).hidden=!on};
const humanHours=h=>num(h)+(h===1?' hour':' hours');
function tell(msg){$('feedback').textContent=msg;show('feedback',!!msg)}
// The punchline belongs to the personal result. Remember it across edits.
const recentTickets = new Map();
const ticketCache=qa?'qa-lh-lines-v2':'lh-lines-v2';
const storyCache=qa?'qa-uk-stories':'uk-stories';
try {
  const saved = JSON.parse(sessionStorage.getItem(ticketCache));
  if (Array.isArray(saved)) {
    for (const entry of saved.slice(-40)) {
      if (Array.isArray(entry)) recentTickets.set(entry[0], entry[1]);
    }
  }
} catch {
  // In private browsers the in-memory history still works.
}

// A fresh draw for each new result. Only story names persist between tabs.
function chooseStory(names, recent) {
  const last=recent.at(-1);
  const unseen=names.filter(name=>!recent.includes(name));
  const pool=unseen.length ? unseen : names.filter(name=>!recent.slice(-Math.floor(names.length/2)).includes(name));
  const fresh=pool.filter(name=>!themes[last] || themes[last]!==themes[name]);
  const choices=fresh.length ? fresh : pool;
  return choices[Math.floor(Math.random()*choices.length)];
}

function ticketLine(hours,names,key) {
  const restored=matchesPeriod() && joined?.hours===hours;
  const saved=restored && names.includes(joined.line) ? joined.line : null;
  const known=recentTickets.get(key);
  if (names.includes(known) && (!saved || known===saved)) return known;

  let recent=[...recentTickets.values()];
  try {
    const history=JSON.parse(localStorage.getItem(storyCache));
    if (Array.isArray(history)) recent=history.slice(-16).filter(name=>Object.hasOwn(stories,name));
  } catch {}
  const legacy=restored && names.includes(highlights[hours]) ? highlights[hours] : null;
  const pick=saved || legacy || chooseStory(names,recent);
  recentTickets.set(key,pick);
  if (recentTickets.size>40) recentTickets.delete(recentTickets.keys().next().value);
  try { sessionStorage.setItem(ticketCache,JSON.stringify([...recentTickets])); } catch {}
  try { localStorage.setItem(storyCache,JSON.stringify([...recent,pick].slice(-16))); } catch {}
  return pick;
}

const stories = {
  fourth: 'Funny how you can only see the fourth seat when you’re standing.',
  adjust: 'When you’re standing, it’s “Thoda adjust karo na.” When you’re sitting, it’s “Kidhar?”',
  doorway: '“Nahi, aap baitho.” Easy to be generous when you’ve got that spot by the door.',
  side: 'You used to ask, “Kaun se side?” Now people ask you.',
  friends: 'Somewhere along the way, “Kaunsa station?” became “Kal kidhar the?”',
  kindness: 'Forget “I love you.” Have you ever heard “Agla mera hai, aap baith jaana”?',
  bag: 'You’ve trusted complete strangers with your bag on the strength of two words. “Idhar do.”',
  years: 'You’ve known some people for years. You’re still on a “Kaunsa station?” basis.',
  space: '“Thoda andar chalo” has taught you that space is a matter of opinion.',
  birthday: 'You’ve heard “Rukne ke baad utrega kya?” more times than you’ve heard “Happy birthday.”',
  regulars: 'You never learnt some of their names. But you always noticed when they were missing.',
  affair: 'Nearly 18 days together. You can already hear Karan Johar asking, “So, does the fast local know about the slow one?”',
  gossip: 'You saved someone a seat once. Three Karan Johars immediately wanted to know, “Kab se chal raha hai?”',
  seat: 'One seat. Twelve interested parties. Possession at the next station.',
  newspaper: 'You know the difference between a “next page” fold and an “agla mera hai” fold.',
  estate: 'Someone said “Thoda sarakna” and Mumbai created another square foot of real estate.',
  headphones: 'The entire compartment has voted. “Bigg Boss chahte hain ki aap earphones laga lein.”'
};
const themes = {
  fourth:'adjust', adjust:'adjust', seat:'property', estate:'property',
  friends:'regulars', years:'regulars', regulars:'regulars',
  affair:'johar', gossip:'johar'
};
const highlights = {66:'headphones', 216:'gossip', 428:'affair', 2400:'side', 4800:'friends'};

function eligibleStories(hours) {
  const savedYears = matchesPeriod() && joined?.hours === hours && joined.line === 'years';
  return Object.keys(stories).filter(name => {
    if (name === 'affair') return hours >= 420 && hours < 432;
    if (name === 'years') return !annual && (longCommute || savedYears);
    if (themes[name] === 'regulars' || name === 'side' || name === 'birthday') return hours >= 24;
    return true;
  });
}

let currentCopy;
function comparison(hours) {
  const ticket = (annual ? '2026:' : 'life:') + hours;
  const names = eligibleStories(hours);
  if (currentCopy?.ticket !== ticket || !names.includes(currentCopy.line)) {
    currentCopy = {ticket, line:ticketLine(hours, names, ticket)};
  }
  return stories[currentCopy.line];
}
function scoreParts(first = false) {
  const start = first ? 'I’ve spent at least' : 'You’ve spent at least';
  const end = annual ? 'on Mumbai locals in 2026.' : 'on Mumbai locals.';
  return [start, humanHours(result), end];
}
async function api(body, keepalive = false) {
 const res = await fetch(apiEndpoint, {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({...body, lang, qa, session}),
  cache: 'no-store', keepalive,
  signal: AbortSignal.timeout?.(9000)
 });
 if (!res.ok) {
  const error = new Error('request');
  error.status = res.status;
  throw error;
 }
 return res.json();
}
// One row per visible page load. Replayed snapshots merge on the server.
const visit = uuid();
const steps = new Set();
const campaign = new URLSearchParams(location.search).get('utm_source')?.toLowerCase();
const source = joined ? 'return' : boardId ? 'invite' :
  ['instagram','whatsapp','facebook','office','train','family'].includes(campaign) ? campaign : 'other';
const device = /Android/i.test(navigator.userAgent) ? 'android' :
  /iPhone|iPod|iPad/i.test(navigator.userAgent) ? 'ios' : 'other';
let visitor;
let snapshotTimer;
function mark(stepName) {
  if (steps.has(stepName)) return;
  steps.add(stepName);
  if (steps.has('opened') && !snapshotTimer) snapshotTimer=setTimeout(sendSnapshot,450);
}
function beginVisit() {
  if (document.hidden || visitor) return;
  const [id, expiry]= (localGet('uk-visitor') || '').split('.');
  visitor=validId(id) && Number(expiry)>Date.now() ? id : uuid();
  if (visitor!==id) {
    localSet('uk-visitor',visitor+'.'+(Date.now()+7*86400000));
    if (!localGet('uk-visitor')) mark('storage_unavailable');
  }
  mark('opened');
  if (joined) mark('return_ticket');
}
let pendingSnapshot=false;
function sendSnapshot() {
  clearTimeout(snapshotTimer);
  snapshotTimer=null;
  if (!visitor) return;
  pendingSnapshot=false;
  api({op:'visit',visit,visitor,source,device,receipt,steps:[...steps]},true)
    .catch(()=>{pendingSnapshot=true});
}
window.addEventListener('online',()=>{if(pendingSnapshot) sendSnapshot()});
function log(e){
  mark(e);
  if (e==='card') mark('saved');
}
document.addEventListener('visibilitychange',()=>{
  if (document.hidden) {
    if(snapshotTimer || pendingSnapshot) sendSnapshot();
  } else beginVisit();
});
function inviteLink(arm) {
  if (arm && /^[0-9a-f]{24}$/.test(joined.code)) {
    const ticket=new URLSearchParams({t:joined.code});
    if (studyId) ticket.set('p',studyId);
    if (qa) ticket.set('qa','1');
    return location.origin + '/#' + ticket;
  }
  const fields = new URLSearchParams({b:boardId, r:joined.id, l:lang});
  if (studyId) fields.set('p',studyId);
  if (arm) fields.set('c',arm);
  if (qa) fields.set('qa','1');
  return location.origin + '/#' + fields;
}

function inviteParts() {
  const arm = ctaArm(joined.id);
  return {text:prompts[arm] + ' 🚆', url:inviteLink(arm)};
}

function caption(withCard = false) {
  const {text,url} = inviteParts();
  const intro = withCard ? '' : scoreParts(true).join(' ') + '\n\n';
  return intro + text + '\n' + url;
}
// All CTA stages are idempotent. Retry a lost acknowledgement once.
async function sendStage(event) {
  try {
    await api(event,true);
  } catch (error) {
    if (error.status && error.status<500) return;
    setTimeout(()=>api(event,true).catch(()=>{}),900);
  }
}
function shareAttempt() {
  log('share_tap');
  if (transfer) return;
  sendStage({op:'cta1',stage:'share',board:boardId,id:joined.id,arm:ctaArm(joined.id),key});
}
const referral = validId(inviter) && incoming && !localGet('lh-edit-'+incoming)
  && !localGet('lh-previous-'+incoming+'-'+inviter);
function recordInvite(stage) {
  if (!referral || boardId!==incoming || joined || boardGone || document.hidden) return;
  if (stage==='finish' && !matchesPeriod()) return;
  if (!rows.some(r=>r.id===inviter)) return;
  if (stage==='open') {
    if (inviteOpened) return;
    inviteOpened=true;
    mark('invite');
  } else {
    if (inviteFinished) return;
    inviteFinished=true;
    mark('invite_finish');
  }
  if (invited && receipt) sendStage({op:'cta1', stage, visit, receipt, board:incoming, id:inviter, arm:incomingArm});
}
document.addEventListener('visibilitychange',()=>recordInvite('open'));

let directJoins;
let lastBoardRead=0;
let openBoardFirst=joined && (frag.get('view')==='group' || (validId(inviter) && inviter!==joined.id));
function rememberBoard() {
  if (!joined || !localGet('lh-edit-'+boardId)) return;
  localSet('uk-recent-board',boardId);
  localSet('uk-seen-'+boardId,rows.map(r=>r.id).join(','));
}
function forgetBoard(id) {
  if (localGet('uk-recent-board')===id) localSet('uk-recent-board',null);
  localSet('uk-seen-'+id,null);
  $('resume').removeAttribute('href');
}
async function recentBoard() {
  const id=localGet('uk-recent-board');
  if (boardId || !id || !localGet('lh-edit-'+id) || !(validId(id)||boardCutoff(id))) return;
  const entry=localGet('lh-entry-'+id);
  if (!entry) return;
  try {
    const self=JSON.parse(entry);
    const period=boardCutoff(id)?'2026':'Lifetime';
    $('resume').href='#b='+id+'&r='+self.id+'&l=en&view=group'+(qa?'&qa=1':'');
    $('resumeLabel').textContent=period+' · '+humanHours(self.hours);
    show('resume',step===0);
    const {rows:members}=await api({op:'read',board:id});
    if (boardId || localGet('uk-recent-board')!==id) return;
    if (!members.some(r=>r.id===self.id)) {
      forgetBoard(id);
      show('resume',false);
      return;
    }
    const seen=(localGet('uk-seen-'+id)||'').split(',');
    const added=members.filter(r=>r.id!==self.id && !seen.includes(r.id)).length;
    $('resumeAction').textContent=added ? added+' new · See group' : 'See your group';
  } catch (error) {
    if (error.status===404 && !boardId) {
      forgetBoard(id);
      show('resume',false);
    }
  }
}
// A fragment navigation alone would leave the old calculator state in place.
$('resume').onclick=e=>{
  if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  history.pushState(null,'',$('resume').href);
  location.reload();
};
window.addEventListener('hashchange',()=>location.reload());
function chip(parent,value,label,active,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('aria-pressed',String(active));b.addEventListener('click',()=>fn(value));parent.append(b)}
function drawBoard(){const list=$('rows');list.replaceChildren();let rank=0,last=null;
 rows.forEach((r,i)=>{if(r.hours!==last)rank=i+1;last=r.hours;const li=document.createElement('li'),nm=document.createElement('span'),n=document.createElement('b');
 const who=joined?.id===r.id?'You':(r.nickname||'Rider'+' '+r.id.slice(0,3).toUpperCase());
 nm.textContent=rank+'. '+who+(r.id===inviter&&r.id!==joined?.id?' · '+'Invited you':'');n.textContent=humanHours(r.hours);li.append(nm,n);
 const otherKey=localGet('lh-previous-'+boardId+'-'+r.id);
 if(otherKey){const manage=document.createElement('button');manage.type='button';manage.className='textbtn';manage.textContent='Manage';manage.onclick=()=>{if(joined)localSet('lh-previous-'+boardId+'-'+joined.id,key);key=otherKey;joined={id:r.id,hours:r.hours};localSet('lh-previous-'+boardId+'-'+r.id,null);localSet('lh-edit-'+boardId,key);localSet('lh-entry-'+boardId,JSON.stringify(joined));result=r.hours;step=3;$('nick').value=r.nickname;render();refresh()};li.append(manage)}list.append(li)});
 const sender=rows.find(r=>r.id===inviter);
 const active=boardId && matchesPeriod();
 if (active && sender && !joined && step===0) {
   const period=annual?' in 2026':'';
   $('inviteMsg').textContent=(sender.nickname || 'Your friend')+' spent '+
     humanHours(sender.hours)+' on the local'+period+'.';
   show('inviteMsg',true);
 } else if (active && boardGone) {
   $('inviteMsg').textContent='This board has expired. You can still calculate.';
   show('inviteMsg',true);
 } else if (active && !joined && step===0) {
   $('inviteMsg').textContent='Your friend invited you to compare hours.';
   show('inviteMsg',true);
 } else show('inviteMsg',false);
 show('board',Boolean(active && rows.length && (!joined || rows.length>1) && (joined || result!==null ||
   rows.some(v=>localGet('lh-previous-'+boardId+'-'+v.id)))));
 show('refresh',Boolean(joined || rows.length>1));
 show('remove',Boolean(active && joined && !transfer));
 const member=active && joined && rows.some(row=>row.id===joined.id);
 show('activity',Boolean(member && rows.length>1));
 if (member && rows.length>1) {
   const rank=1+rows.filter(row=>row.hours>joined.hours).length;
   const tied=rows.some(row=>row.id!==joined.id && row.hours===joined.hours);
   const joinedText=directJoins ? ' · '+directJoins+' joined through your link' : '';
   $('activity').textContent=(tied?'Tied at #':'#')+rank+' of '+rows.length+joinedText;
 }
}
function render() {
  document.body.dataset.stage = step;
  show('journey', step !== 3);
  show('resume',step===0 && !boardId && $('resume').hasAttribute('href'));
  const liveYear = cutoff < '2026-12-31';
  $('annual').textContent = liveYear ? '2026 so far' : '2026';
  show('periods', step === 0 && monthWeights(cutoff).length > 0);
  $('routeLead').textContent = annual ? 'Your 2026' : 'How many hours';
  $('routeEnd').textContent = annual ? 'on the local' : 'on the local?';
  show('periodNote',step === 1 || step === 2);
  $('periodNote').textContent=annual ? $('annual').textContent : 'Lifetime';
  $('annual').setAttribute('aria-pressed', annual);
  $('lifetime').setAttribute('aria-pressed', !annual);
  $('stepText').textContent = (step+1) + ' of 3';
  $('next').textContent = step === 2 ? 'Show my hours' : 'Continue';
  for (let i = 0; i < 3; i++) show('step'+i, i===step);
  show('form', step<3);
  show('back', step>0 && step<3);
  show('result', step===3);
  $('from').required = $('to').required = step===0;
  $('length').disabled = annual || step!==2;
  $('length').required = !annual && step===2;
  $('spanTitle').innerHTML = annual ? 'Which months did you <em>take the local?</em>' : 'For <em>how long?</em>';
  show('lifeSpan', !annual);
  show('annualSpan', annual);
  if (step === 1) {
    $('days').replaceChildren();
    for (let i=1; i<=7; i++) chip($('days'), i, i, i===days, value=>{
      days=value;
      render();
      $('days').children[value-1].focus();
    });
  }
  if (step===2 && annual) {
    const weights=monthWeights(cutoff);
    $('allMonths').textContent = activeMonths.size===weights.length ? 'Clear all' : liveYear ? 'Every month so far' : 'All 12 months';
    $('months').replaceChildren();
    weights.forEach((_,i)=>chip($('months'), i, monthNames[i], activeMonths.has(i), value=>{
      if (activeMonths.has(value)) activeMonths.delete(value);
      else activeMonths.add(value);
      render();
      $('months').children[value].focus();
    }));
    $('asOf').textContent='Through '+dateLabel()+'.';
  }
  if (step===2 && !annual) {
    $('units').replaceChildren();
    for (const [key,label] of [['y','Years'],['m','Months']]) {
      chip($('units'), key, label, unit===key, value=>{
        unit=value;
        render();
        $('units').children[value==='y'?0:1].focus();
      });
    }
  }
  $('boardTitle').textContent='Our hours · '+periodLabel();
  let explanation = 'We use sample timetables and four travel weeks per month. We favour direct trains, then the fewest changes. We count time on the train. Waiting, walks and detours are extra.';
  if (step === 3) {
    const from = stationId($('from').value);
    const to = stationId($('to').value);
    if (from !== undefined && to !== undefined && from !== to) {
      const describe = trip => {
        const changes = trip.via.map(id => stations[id]);
        return trip.minutes + ' min' + (changes.length ? ' via ' + changes.join(' and ') : '');
      };
      explanation += ' Outbound takes about ' + describe(journey(from, to)) +
        '. The return takes about ' + describe(journey(to, from)) + '.';
    }
  }
  if (annual) explanation+=' Only the selected months count. We include the part of the current month through '+dateLabel()+'.';
  $('math').textContent=explanation;
  show('studyBox',!qa && !transfer && (step===3||!!studyId));
  show('edit',!transfer);
  show('reset',!transfer);
  if (step===3) {
    $('edition').textContent=annual?'2026':'Lifetime';
    const [pre,hours,post]=scoreParts();
    if ($('score').textContent !== pre + ' ' + hours + ' ' + post) {
      const strong=document.createElement('strong');
      const amount=document.createElement('span');
      amount.textContent=num(result);
      const unitLabel=document.createElement('small');
      unitLabel.textContent=result === 1 ? 'hour' : 'hours';
      strong.append(amount,' ',unitLabel);
      strong.classList.toggle('long', result >= 10000);
      $('score').replaceChildren(pre + ' ',strong,' ' + post);
    }
    $('equiv').textContent=comparison(result);
    $('estimateLabel').textContent=annual?'Estimate · '+dateLabel():'Commute estimate';
    prepareShare();
    updateAction();
  }
  drawBoard();
  // Returning members came for the standings. Keep the ticket close by.
  if (openBoardFirst && joined && step===3) {
    if ($('board').nextElementSibling!==$('result')) $('result').before($('board'));
  } else if ($('board').nextElementSibling===$('result')) {
    $('feedback').after($('board'));
  }
}
function setPeriod(value) {
  if (busy || annual === value) return;
  annual = value;
  result = null;
  tell('');
  render();
}
$('annual').onclick=()=>setPeriod(true);$('lifetime').onclick=()=>setPeriod(false);
$('allMonths').onclick=()=>{const weights=monthWeights(cutoff),clear=activeMonths.size===weights.length;activeMonths.clear();if(!clear)weights.forEach((_,i)=>activeMonths.add(i));render()};

function clearRouteErrors() {
  $('from').setCustomValidity('');
  $('to').setCustomValidity('');
}

// Leave room for suggestions when a phone's keyboard opens.
function fitStationMenu() {
  const input = document.activeElement;
  if (input !== $('from') && input !== $('to')) return;
  const menu = $(input.id + 'Menu');
  if (menu.hidden) return;
  const height = window.visualViewport?.height ?? window.innerHeight;
  const list = menu.querySelector('[role=listbox]');
  list.style.maxHeight = Math.min(244, Math.max(96, height - 140)) + 'px';
  menu.scrollIntoView({block: 'nearest'});
}
window.visualViewport?.addEventListener('resize', fitStationMenu);

function setupStationSearch(input) {
  const menu = $(input.id + 'Menu');
  const list = $(input.getAttribute('aria-controls'));
  const status = menu.querySelector('[role=status]');
  let matches = [];
  let active = -1;

  function close() {
    menu.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    active = -1;
  }

  function open() {
    active = -1;
    input.removeAttribute('aria-activedescendant');
    matches = stationMatches(input.value);
    list.replaceChildren(...matches.map(id => {
      const item = document.createElement('div');
      item.id = input.id + '-' + id;
      item.dataset.station = id;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', 'false');
      const name = document.createElement('strong');
      name.textContent = stations[id];
      const lines = document.createElement('small');
      lines.textContent = [...stationLines[id]].join(' · ');
      item.append(name, lines);
      return item;
    }));
    status.textContent = matches.length ? '' : 'No station found. Try fewer letters.';
    menu.hidden = false;
    list.scrollTop = 0;
    input.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(fitStationMenu);
  }

  function choose(id) {
    input.value = stations[id];
    clearRouteErrors();
    start();
    close();
    if (input.id === 'from' && !$('to').value) $('to').focus();
    else input.blur();
  }

  input.addEventListener('focus', () => {
    input.select();
    open();
  });
  input.addEventListener('click', () => {
    if (menu.hidden) open();
  });
  input.addEventListener('input', () => {
    clearRouteErrors();
    tell('');
    open();
  });
  input.addEventListener('blur', () => {
    const id = stationId(input.value);
    if (id !== undefined) input.value = stations[id];
    close();
  });
  input.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      close();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (menu.hidden) open();
      if (!matches.length) return;
      if (active >= 0) list.children[active].setAttribute('aria-selected', 'false');
      if (event.key === 'ArrowDown') active = (active + 1) % matches.length;
      else active = active <= 0 ? matches.length - 1 : active - 1;
      const option = list.children[active];
      option.setAttribute('aria-selected', 'true');
      input.setAttribute('aria-activedescendant', option.id);
      option.scrollIntoView({block: 'nearest'});
    } else if (event.key === 'Enter' && !menu.hidden) {
      event.preventDefault();
      const exact = stationId(input.value);
      if (active >= 0) choose(matches[active]);
      else if (exact !== undefined) choose(exact);
      else if (matches.length === 1) choose(matches[0]);
    }
  });

  // Keep focus in the input until a tap has selected its option.
  menu.addEventListener('pointerdown', event => event.preventDefault());
  list.addEventListener('click', event => {
    const item = event.target.closest('[role=option]');
    if (item) choose(Number(item.dataset.station));
  });
}

$('coverage').textContent = stations.length + ' stations across ' + Object.keys(timetable).length + ' lines';
setupStationSearch($('from'));
setupStationSearch($('to'));

function checkRoute() {
  for (const input of [$('from'), $('to')]) {
    const id = stationId(input.value);
    if (id === undefined) {
      input.setCustomValidity('Choose a station from the list.');
      input.reportValidity();
      return false;
    }
    input.value = stations[id];
  }
  if ($('from').value === $('to').value) {
    $('to').setCustomValidity('Choose two different stations.');
    $('to').reportValidity();
    return false;
  }
  return true;
}
function announce() {
  const title = [$('routeTitle'), $('daysTitle'), $('spanTitle'), $('score')][step];
  title.tabIndex = -1;
  title.focus({preventScroll:true});
  window.scrollTo(0, 0);
}
function start(){if(!started){started=true;log('start');if(boardId)log('invite_start')}}
$('form').addEventListener('change',start);$('back').onclick=()=>{step--;tell('');render();announce()};
$('form').onsubmit=e=>{e.preventDefault();start();tell('');
 if(step===0){if(!checkRoute())return;log('route_done')}
 if(step===1){if(!days)return tell('Choose how many days you travelled.');log('days_done')}
 if(step===2){const weights=monthWeights(cutoff);const months=annual?[...activeMonths].reduce((sum,i)=>sum+weights[i],0):Number($('length').value)*(unit==='y'?12:1);
 if(annual&&!months)return tell('Choose at least one month.');
 if(!annual&&!(months>=1&&months<=1200))return tell('Enter a duration between 1 month and 100 years.');
 longCommute = !annual && months >= 24;
 const h=hoursFor(stationId($('from').value),stationId($('to').value),days,months);
 result=h>=1?Math.floor(h):Math.max(.1,h);
 log('finish');
 recordInvite('finish');
 }
 step++;render();announce();};
const options=$('ticketOptions');
options.addEventListener('click',event=>{
  if (event.target.closest('button')) options.open=false;
});
document.addEventListener('click',event=>{
  if (options.open && !options.contains(event.target)) options.open=false;
});
options.addEventListener('keydown',event=>{
  if (event.key!=='Escape') return;
  options.open=false;
  options.querySelector('summary').focus();
});
$('nick').oninput=updateAction;
$('edit').onclick=()=>{
  if (busy) return;
  step=0;
  openBoardFirst=false;
  $('shareHelp').textContent='';
  show('copyText',false);
  tell('');
  render();
  announce();
};
$('reset').onclick=()=>{if(busy)return;if(boardId&&joined){forgetBoard(boardId);localSet('lh-previous-'+boardId+'-'+joined.id,key);localSet('lh-edit-'+boardId,null);localSet('lh-entry-'+boardId,null)}localSet('lh-study',null);try{sessionStorage.removeItem(ticketCache)}catch{}location.reload()};
let boardRequest=0;
async function refresh() {
  const target=boardId;
  if (!target || busy || transfer) return;
  const request=++boardRequest;
  try {
    const referralInfo=referral && target===incoming && !joined ? {visit,inviter,arm:invited?incomingArm:null} : {};
    const r=await api({op:'read',board:target,key:joined?key:undefined,...referralInfo});
    if (boardId!==target || busy || request!==boardRequest) return;
    if (r.receipt) receipt=r.receipt;
    rows=r.rows;
    directJoins=r.direct;
    if (joined && r.code && joined.code!==r.code) {
      joined.code=r.code;
      localSet('lh-entry-'+target,JSON.stringify(joined));
    }
    if (joined && ticketPublished() && !options.open) {
      const mine=rows.find(row=>row.id===joined.id);
      if (mine) $('nick').value=mine.nickname;
    }
    lastBoardRead=Date.now();
    boardGone=false;
    if (joined && !rows.some(v=>v.id===joined.id)) {
      joined=null;
      forgetBoard(target);
    }
    if (joined && step===3 && matchesPeriod()) {
      rememberBoard();
      mark('board_view');
      if (openBoardFirst && frag.get('view')==='group' && !steps.has('resume_group')) {
        mark('resume_group');
        history.replaceState(null,'',inviteLink());
      }
    }
    render();
    recordInvite('open');
    if (steps.has('finish')) recordInvite('finish');
  } catch (e) {
    if (boardId!==target || busy || request!==boardRequest) return;
    if (e.status===404) {
      boardGone=true;
      forgetBoard(target);
      rows=[];
      joined=null;
      render();
    } else tell('Board unavailable. Your calculator still works.');
  }
}
document.addEventListener('visibilitychange',()=>{
  if (document.hidden || Date.now()-lastBoardRead<15000) return;
  if (joined && step===3) refresh();
  else if (!boardId && step===0) recentBoard();
});
$('refresh').onclick=refresh;
let alternateKey;
async function publishTicket() {
  // An alternate period gets its own board only after the rider opts in.
  const separate = boardGone || !matchesPeriod();
  const editKey = separate ? (alternateKey ??= uuid()) : key;
  const target = !boardId || separate
    ? (annual ? 'y'+cutoff+'-' : '') + await digest('board:'+editKey)
    : boardId;
  openBoardFirst=false;
  boardRequest++;
  const parent=target===incoming && referral && !separate ? inviter : undefined;
  const r=await api({op:'publish',board:target,key:editKey,inviter:parent,period:annual?'2026':'life',
    hours:result,nickname:$('nick').value.trim(),agreed:true});
  boardId=target;
  key=editKey;
  alternateKey=null;
  boardGone=false;
  joined={id:r.id,code:r.code,hours:result,line:currentCopy.line};
  rows=r.rows;
  localSet('lh-edit-'+boardId,key);
  localSet('lh-entry-'+boardId,JSON.stringify(joined));
  directJoins=r.direct;
  rememberBoard();
  mark('joined');
  history.replaceState(null,'',inviteLink());
  render();
}
$('rotate').onclick=async()=>{
  if (busy || !joined?.code || transfer) return;
  if (!confirm('Replace your short invite link? The old short link will stop working. Current members keep access.')) return;
  busy=true;
  boardRequest++;
  updateAction();
  try {
    const next=await api({op:'rotate',board:boardId,key,code:joined.code});
    joined.code=next.code;
    localSet('lh-entry-'+boardId,JSON.stringify(joined));
    show('copyText',false);
    $('copyText').value='';
    history.replaceState(null,'',inviteLink());
    tell('Link replaced. Share your ticket to send the new link.');
  } catch (error) {
    tell(error.status===429 ? 'Please wait a minute and try again.' : 'Couldn’t confirm the new link. Try again.');
  } finally {
    busy=false;
    updateAction();
  }
};
$('remove').onclick=async()=>{
  if (busy || !joined) return;
  busy=true;
  boardRequest++;
  try {
    await api({op:'remove',board:boardId,key});
    localSet('lh-entry-'+boardId,null);
    localSet('lh-edit-'+boardId,null);
    forgetBoard(boardId);
    joined=null;
    rows=[];
    key=uuid();
    directJoins=undefined;
    $('nick').value='';
    $('shareHelp').textContent='';
    show('copyText',false);
    render();
    tell('Your entry was removed.');
  } catch {
    tell('Couldn’t remove the entry. Try again.');
    return;
  } finally {
    busy=false;
    updateAction();
  }
  await refresh();
};
function whatsAppUrl() {
  return 'https://wa.me/?text='+encodeURIComponent(caption());
}
$('textInvite').onclick=()=>{
  mark('share_interest');
  mark('native_unavailable');
  mark('whatsapp_text');
  shareAttempt();
  options.open=false;
  // Keep the rider's own ticket available in the host's Open in browser menu.
  // Only the group invitation goes to WhatsApp.
  if (!transfer && joined.code && device==='android' && /;\s*wv\)/i.test(navigator.userAgent)) {
    const line=joined.line || currentCopy?.line;
    history.replaceState(null,'','/#s='+joined.code+(line ? '&line='+encodeURIComponent(line) : '')+(qa ? '&qa=1' : ''));
  }
};
async function copyCaption(message) {
  try {
    await navigator.clipboard.writeText(message);
    return true;
  } catch {
    return false;
  }
}
$('copy').onclick=async()=>{
  if (!joined || result!==joined.hours || !matchesPeriod()) return;
  const file=prepared?.file;
  const help=$('shareHelp');
  show('copyText',false);
  const message=caption(Boolean(file));
  const copied=copyCaption(message);
  let saved=false;
  if (file) {
    try {
      downloadCard(file,'png');
      saved=true;
    } catch {
      // The invite is still usable if downloads are blocked.
    }
  }
  shareAttempt();
  if (await copied) {
    mark('copy_link');
    log('copy');
    help.textContent=saved ? 'Invite copied. Paste it with your ticket.' : 'Invite copied.';
  } else {
    const manual=$('copyText');
    manual.value=message;
    show('copyText',true);
    manual.focus();
    manual.select();
    help.textContent='Copy the selected invite.';
  }
};
$('study').onchange=async()=>{const checked=$('study').checked;$('study').disabled=true;
 try{const response=await api({op:checked?'study':'untrack',key:studyKey,adultOptIn:checked,parent:parentStudy});studyId=checked?response.id:null;localSet('lh-study',checked?JSON.stringify({id:studyId,key:studyKey,expires:Date.now()+7*86400000}):null);render()}
 catch{$('study').checked=!checked;tell('Could not update this choice. Try again.')}finally{$('study').disabled=false}};
const cardPhoto = new Image();
async function prepareCard() {
  if (!cardPhoto.src || (cardPhoto.complete && !cardPhoto.naturalWidth)) {
    cardPhoto.src = '/local-print.webp';
  }
  await cardPhoto.decode();
  if (step !== 3) throw Error('Result changed');
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1080;
  const ctx = canvas.getContext('2d', {alpha:false});
  const [pre, , post] = scoreParts(true);
  const estimate = annual ? 'Estimate · ' + dateLabel() : 'Commute estimate';
  const number = num(result);
  const units = result === 1 ? 'hour' : 'hours';
  const draw = (progress = 1) => {
    const ink = '#163d43';
    const rust = '#a53f2e';
    const paper = '#fff4dd';
    const sky = '#dfeae6';
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1080, 1080);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(40, 44, 1000, 992, 16);
    ctx.clip();
    ctx.fillStyle = paper;
    ctx.fillRect(40, 44, 1000, 992);
    ctx.fillStyle = ink;
    ctx.textAlign = 'left';
    ctx.font = 'bold 29px monospace';
    ctx.fillText('MUMBAI LOCAL', 86, 122);
    ctx.fillStyle = rust;
    ctx.textAlign = 'right';
    ctx.fillText(annual ? (cutoff < '2026-12-31' ? '2026 SO FAR' : '2026') : 'LIFETIME', 994, 122);
    ctx.strokeStyle = '#bab59f';
    ctx.lineWidth = 2;
    ctx.beginPath();ctx.moveTo(86, 147);ctx.lineTo(994, 147);ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = ink;
    ctx.font = '50px sans-serif';
    ctx.fillText(pre, 540, 244);
    const rise = 1 - Math.pow(1 - Math.min(progress * 3, 1), 3);
    const baseline = 447 + (1 - rise) * 13;
    ctx.globalAlpha = .6 + .4 * rise;
    let size = 220;
    ctx.font = size + 'px Georgia,serif';
    const unitFont = 'italic 83px Georgia,serif';
    ctx.font = unitFont;
    const unitWidth = ctx.measureText(units).width;
    ctx.font = size + 'px Georgia,serif';
    size = Math.min(size, size * (895 - unitWidth - 20) / ctx.measureText(number).width);
    ctx.font = size + 'px Georgia,serif';
    const numberWidth = ctx.measureText(number).width;
    const left = (1080 - numberWidth - unitWidth - 20) / 2;
    ctx.textAlign = 'left';
    ctx.fillText(number, left, baseline);
    ctx.fillStyle = rust;ctx.font = unitFont;
    ctx.fillText(units, left + numberWidth + 20, baseline);
    ctx.globalAlpha = 1;
    ctx.textAlign = 'center';
    ctx.fillStyle = ink;
    ctx.font = '50px sans-serif';
    ctx.fillText(post, 540, 540);
    const zoom = 1 + .055 * (1 - progress);
    const width = cardPhoto.naturalWidth / zoom;
    const height = width * .324;
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(cardPhoto, (cardPhoto.naturalWidth - width) * .6, (cardPhoto.naturalHeight - height) / 2, width, height, 40, 624, 1000, 324);
    ctx.globalCompositeOperation = 'source-over';
    ctx.setLineDash([11, 9]);ctx.strokeStyle = '#a6a28f';ctx.lineWidth = 2;
    ctx.beginPath();ctx.moveTo(40, 950);ctx.lineTo(1040, 950);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle = sky;
    for (const side of [40, 1040]) {ctx.beginPath();ctx.arc(side, 950, 17, 0, Math.PI * 2);ctx.fill();}
    ctx.textAlign = 'left';ctx.fillStyle = ink;ctx.font = 'bold 35px sans-serif';
    ctx.fillText('Utrega Kya?', 86, 1006);
    ctx.font='26px monospace';
    ctx.fillStyle='#455e60';
    ctx.fillText('utregakya.xyz',352,1005);
    ctx.textAlign = 'right';
    ctx.font = '29px monospace';
    ctx.fillStyle = '#455e60';
    ctx.fillText(estimate,994,1005,400);
    ctx.restore();
  };
  draw();
  return {canvas, draw};
}
async function blobCard() {
  const {canvas} = await prepareCard();
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(Error('card')), 'image/png');
  });
}
function downloadCard(blob, extension) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'utrega-kya-' + (annual ? '2026-' : '') + result + 'h.' + extension;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  log('card');
}
$('save').onclick = async () => {
  try {
    downloadCard(await blobCard(), 'png');
  } catch {
    tell('Couldn’t save the card. Please try again.');
  }
};
const videoType = window.MediaRecorder?.isTypeSupported && HTMLCanvasElement.prototype.captureStream
  ? ['video/mp4;codecs=avc1.420028', 'video/mp4', 'video/webm;codecs=vp8'].find(type => MediaRecorder.isTypeSupported(type))
  : null;
show('movie', !!videoType);
async function recordCard() {
  const {canvas, draw} = await prepareCard();
  draw(0);
  const stream = canvas.captureStream(24);
  try {
    const recorder = new MediaRecorder(stream, {mimeType:videoType, videoBitsPerSecond:2600000});
    const chunks = [];
    const recording = new Promise((resolve, reject) => {
      recorder.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      recorder.onerror = () => reject(Error('Video failed'));
      recorder.onstop = () => {
        if (chunks.length) resolve(new Blob(chunks, {type:videoType.split(';')[0]}));
        else reject(Error('Empty video'));
      };
    });
    recorder.start();
    const start = performance.now();
    const frame = () => {
      if (recorder.state !== 'recording') return;
      const progress = Math.min((performance.now() - start) / 3500, 1);
      draw(progress);
      if (progress < 1) requestAnimationFrame(frame);
    };
    frame();
    const stop = setTimeout(() => {
      if (recorder.state === 'recording') recorder.stop();
    }, 4000);
    try { return await recording; }
    finally { clearTimeout(stop); }
  } finally {
    stream.getTracks().forEach(track => track.stop());
  }
}
$('movie').onclick = async () => {
  const button = $('movie');
  const original = result;
  button.disabled = true;
  button.textContent = 'Making video…';
  tell('');
  try {
    const video = await recordCard();
    if (step === 3 && original === result) downloadCard(video, video.type === 'video/mp4' ? 'mp4' : 'webm');
  } catch {
    tell('Video is unavailable here. You can still save the image.');
  } finally {
    button.disabled = false;
    button.textContent = 'Save video';
  }
};
// Prepare the image locally while the rider reads the result. A group is
// created only after an explicit tap, never just for viewing the ticket.
let prepared;
function prepareShare() {
  const id=periodLabel()+'-'+result;
  if (prepared?.id===id) return;
  const current={id,ready:false};
  prepared=current;
  blobCard().then(blob=>{
    if (current!==prepared) return;
    current.file=new File([blob],'utrega-kya.png',{type:'image/png'});
    current.native=Boolean(ticketPayload(current.file,{text:'Ticket',url:location.origin+'/'}));
  }).catch(()=>{
    current.native=false;
  }).finally(()=>{
    if (current!==prepared) return;
    if (step!==3) {
      prepared=null;
      return;
    }
    current.ready=true;
    updateAction();
  });
}

function ticketPublished() {
  return matchesPeriod() && joined?.hours===result && !boardGone;
}

// An invitee joins voluntarily. Joining alone never launches the share sheet.
function joiningGroup() {
  return boardId && matchesPeriod() && !boardGone && !ticketPublished();
}

function updateAction() {
  const published=ticketPublished();
  const join=joiningGroup();
  const share=$('sendCard');
  const linkOnly=prepared.ready && !prepared.native;
  const directLink=published && linkOnly;
  show('sendCard',!directLink);
  show('textInvite',directLink);
  if (directLink) $('textInvite').href=whatsAppUrl();
  share.disabled=busy || (!join && !prepared.ready);
  share.classList.toggle('join',Boolean(join));
  let label=linkOnly ? 'Share on WhatsApp' : 'Share my ticket';
  if (join) label=joined ? 'Update my hours' : 'Join group';
  $('actionLabel').textContent=label;
  show('nickname',!published);
  show('copy',published && prepared.ready);
  show('rotate',published && !transfer && Boolean(joined?.code));
  $('copy').textContent=prepared.file ? 'Save ticket & copy invite' : 'Copy invite';
  const note=$('audience');
  const details=$('nick').value.trim() ? 'hours and nickname' : 'hours';
  const disclosure=published ? '' : 'Anyone with the link sees your '+details+'.';
  let hint='';
  if (linkOnly && !join) {
    hint=device==='android' && prepared.file
      ? 'Link only here. Open in Chrome or Brave to include the image.'
      : 'Shares your hours and link only.';
  }
  note.textContent=[disclosure,hint].filter(Boolean).join(' ');
  show('audience',Boolean(note.textContent));
}
function ticketPayload(file,{text,url}) {
  if (!navigator.share || !navigator.canShare) return null;
  const files=[file];
  try {
    if (!navigator.canShare({files})) return null;
    const full={files,text,url};
    if (navigator.canShare(full)) return full;
    const combined={files,text:text+'\n'+url};
    return navigator.canShare(combined) ? combined : null;
  } catch {
    return null;
  }
}

async function shareTicket() {
  const data=prepared.file && ticketPayload(prepared.file,inviteParts());
  if (!data) {
    prepared.native=false;
    updateAction();
    // The saved ticket has a real WhatsApp link even if the first save
    // took too long to open a new window directly from the tap.
    if (navigator.userActivation?.isActive!==false) $('textInvite').click();
    return;
  }
  // A slow first save can outlast the browser's permission to open sharing.
  // Keep the confirmed link and reuse it synchronously on the next tap.
  if (navigator.userActivation?.isActive===false) {
    tell('Your ticket is ready. Tap Share again.');
    return;
  }
  try {
    mark('native_attempt');
    shareAttempt();
    await navigator.share(data);
    mark('native_handoff');
  } catch (error) {
    if (error.name==='AbortError') {
      mark('native_cancel');
      return;
    }
    mark('native_failure');
    if (error.name==='NotAllowedError' && !prepared.retried) {
      prepared.retried=true;
      tell('Your ticket is ready. Tap Share again.');
      return;
    }
    prepared.native=false;
    tell('Couldn’t share the image. You can share the link instead.');
  }
}

$('sendCard').onclick=async()=>{
  if (busy || step!==3) return;
  const join=joiningGroup();
  if (!join && !prepared?.ready) return;
  busy=true;
  options.open=false;
  $('sendCard').disabled=true;
  $('nick').disabled=true;
  $('shareHelp').textContent='';
  show('copyText',false);
  tell('');
  if (!join) mark('share_interest');
  try {
    if (!ticketPublished()) {
      $('actionLabel').textContent=join ? 'Saving…' : 'Preparing…';
      await publishTicket();
    }
    if (join) {
      $('board').scrollIntoView({block:'nearest'});
    } else {
      await shareTicket();
    }
  } catch (error) {
    if (error.status===429) tell('Please wait a minute and try again.');
    else if (error.status===409) tell('This group is full. You can still save your ticket.');
    else if (error.status===404) {
      boardGone=true;
      rows=[];
      joined=null;
      render();
      tell('This group has expired. You can share a new ticket.');
    } else tell('Couldn’t prepare your ticket. Tap again to retry.');
  } finally {
    busy=false;
    $('nick').disabled=false;
    updateAction();
  }
};
let announcement = null;
let voiceTimeout;
function setAudio(active) {
  const label = active ? 'Stop announcement' : 'Play announcement';
  $('listenLabel').textContent = active ? 'Stop' : 'Listen';
  $('listen').title = label;
  $('listen').setAttribute('aria-label', label);
  $('listen').setAttribute('aria-pressed', String(active));
}
function finishSpeech(utterance, failed = false) {
  if (utterance !== announcement) return;
  clearTimeout(voiceTimeout);
  announcement = null;
  setAudio(false);
  show('audioHelp', failed);
}
function stopSpeech(failed = false) {
  if (!announcement) return;
  finishSpeech(announcement, failed);
  window.speechSynthesis.cancel();
}
$('listen').onclick = () => {
  if (announcement) return stopSpeech();
  show('audioHelp', false);
  try {
    const synth = window.speechSynthesis;
    const voices = synth.getVoices();
    const hindi = voices.filter(voice => /^hi([-_]|$)/i.test(voice.lang));
    if (voices.length && !hindi.length) return show('audioHelp', true);
    const line = new SpeechSynthesisUtterance('यात्रीगण, कृपया ध्यान दें।');
    line.lang = 'hi-IN';
    line.rate = 0.9;
    if (hindi.length) line.voice = hindi.find(voice => voice.localService) || hindi[0];
    line.onend = () => finishSpeech(line);
    line.onerror = () => finishSpeech(line, true);
    announcement = line;
    setAudio(true);
    voiceTimeout = setTimeout(() => stopSpeech(true), 9000);
    synth.speak(line);
  } catch {
    if (announcement) finishSpeech(announcement, true);
    else show('audioHelp', true);
  }
};
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopSpeech();
});
render();refresh();
if(frag.has('expired') || unavailable) {
  const notice=$('inviteMsg');
  notice.textContent=unavailable ? 'Couldn’t load this invite. ' : 'This invite expired. You can still calculate your hours.';
  if (unavailable) {
    const retry=document.createElement('button');
    retry.className='textbtn';
    retry.textContent='Try again';
    retry.onclick=()=>location.reload();
    notice.append(retry);
  }
  notice.hidden=false;
}
beginVisit();
recentBoard();
recordInvite('open');
