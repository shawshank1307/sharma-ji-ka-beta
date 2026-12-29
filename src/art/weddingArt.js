const CHARACTER_STYLES = {
  sweety_bua: {
    skin: '#D69973',
    skinShadow: '#BA7B56',
    outfit: '#9E1946',
    outfitTrim: '#E5C16C',
    outfitStyle: 'saree',
    hair: '#22171A',
    hairStyle: 'gajra_bun',
    facialHair: 'none',
    glasses: 'cat_eye',
    bindi: 'long',
    earrings: 'jhumkas',
    prop: 'chai_cup',
  },
  pammi_mausi: {
    skin: '#DFA882',
    skinShadow: '#C38862',
    outfit: '#D95D14',
    outfitTrim: '#FBF4E4',
    outfitStyle: 'saree',
    hair: '#352220',
    hairStyle: 'puffy_bun',
    facialHair: 'none',
    glasses: 'none',
    bindi: 'round',
    earrings: 'pearl',
    prop: 'laddoo',
  },
  pinky_chachi: {
    skin: '#E3B08E',
    skinShadow: '#C88E6C',
    outfit: '#0F6A52',
    outfitTrim: '#E5C16C',
    outfitStyle: 'saree',
    hair: '#241819',
    hairStyle: 'curls',
    facialHair: 'none',
    glasses: 'round_gold',
    bindi: 'round',
    earrings: 'jhumkas',
    prop: 'phone',
  },
  rakesh_chacha: {
    skin: '#C98A63',
    skinShadow: '#A96D48',
    outfit: '#EFE3C6',
    outfitTrim: '#8A5B14',
    outfitStyle: 'kurta_vest',
    hair: '#4D4749',
    hairStyle: 'salt_pepper',
    facialHair: 'neat_stache',
    glasses: 'thick_square',
    bindi: 'none',
    earrings: 'none',
    prop: 'newspaper',
  },
  kamlesh_fufa: {
    skin: '#BC7C57',
    skinShadow: '#9B5F3D',
    outfit: '#7C291B',
    outfitTrim: '#E5C16C',
    outfitStyle: 'sherwani',
    hair: '#696466',
    hairStyle: 'bald_tufts',
    facialHair: 'walrus',
    glasses: 'half_rim',
    bindi: 'tilak',
    earrings: 'none',
    prop: 'hand_fan',
  },
  mahesh_mama: {
    skin: '#D49872',
    skinShadow: '#B47852',
    outfit: '#1E3C5C',
    outfitTrim: '#E5C16C',
    outfitStyle: 'blazer_kurta',
    hair: '#1D171A',
    hairStyle: 'slick_part',
    facialHair: 'stubble',
    glasses: 'aviator_tint',
    bindi: 'none',
    earrings: 'none',
    prop: 'phone',
  },
  nani_maa: {
    skin: '#DDA684',
    skinShadow: '#BF8664',
    outfit: '#F4DFC2',
    outfitTrim: '#B52B39',
    outfitStyle: 'saree',
    hair: '#CFC7C2',
    hairStyle: 'silver_bun',
    facialHair: 'none',
    glasses: 'round_gold',
    bindi: 'round',
    earrings: 'pearl',
    prop: 'laddoo',
  },
  sushma_mami: {
    skin: '#CE8F6B',
    skinShadow: '#B0724F',
    outfit: '#7A2358',
    outfitTrim: '#F5B81D',
    outfitStyle: 'saree',
    hair: '#24191B',
    hairStyle: 'braid',
    facialHair: 'none',
    glasses: 'none',
    bindi: 'long',
    earrings: 'jhumkas',
    prop: 'plate',
  },
  bhola_tauji: {
    skin: '#BD7E5B',
    skinShadow: '#9B603F',
    outfit: '#C97B1E',
    outfitTrim: '#FBF4E4',
    outfitStyle: 'kurta_vest',
    hair: '#787274',
    hairStyle: 'salt_pepper',
    facialHair: 'handlebar',
    glasses: 'half_rim',
    bindi: 'tilak',
    earrings: 'none',
    prop: 'newspaper',
  },
  rohit_jiju: {
    skin: '#D69974',
    skinShadow: '#B87B56',
    outfit: '#264F45',
    outfitTrim: '#C6922C',
    outfitStyle: 'blazer_kurta',
    hair: '#1A1315',
    hairStyle: 'quiff',
    facialHair: 'stubble',
    glasses: 'thick_square',
    bindi: 'none',
    earrings: 'none',
    prop: 'phone',
  },
  anita_didi: {
    skin: '#E4B391',
    skinShadow: '#C7926E',
    outfit: '#C4384E',
    outfitTrim: '#F5B81D',
    outfitStyle: 'saree',
    hair: '#211517',
    hairStyle: 'long_wavy',
    facialHair: 'none',
    glasses: 'none',
    bindi: 'small',
    earrings: 'jhumkas',
    prop: 'chai_cup',
  },
  vikram_chacha: {
    skin: '#C88964',
    skinShadow: '#A76A47',
    outfit: '#3D2C5E',
    outfitTrim: '#E5C16C',
    outfitStyle: 'kurta_vest',
    hair: '#2D2729',
    hairStyle: 'slick_part',
    facialHair: 'neat_stache',
    glasses: 'aviator_tint',
    bindi: 'none',
    earrings: 'none',
    prop: 'notebook',
  },
  kanta_dadi: {
    skin: '#D59C7A',
    skinShadow: '#B87E5D',
    outfit: '#E8A334',
    outfitTrim: '#8A1C2A',
    outfitStyle: 'saree',
    hair: '#DCD4CE',
    hairStyle: 'silver_bun',
    facialHair: 'none',
    glasses: 'half_rim',
    bindi: 'round',
    earrings: 'pearl',
    prop: 'beads',
  },
  harish_mausa: {
    skin: '#C2825D',
    skinShadow: '#A16341',
    outfit: '#455A3B',
    outfitTrim: '#E5C16C',
    outfitStyle: 'sherwani',
    hair: '#585254',
    hairStyle: 'bald_tufts',
    facialHair: 'neat_stache',
    glasses: 'thick_square',
    bindi: 'none',
    earrings: 'none',
    prop: 'notebook',
  },
  sunita_taiji: {
    skin: '#DFAA87',
    skinShadow: '#C08966',
    outfit: '#8E1D2C',
    outfitTrim: '#F39221',
    outfitStyle: 'saree',
    hair: '#3A2C2B',
    hairStyle: 'gajra_bun',
    facialHair: 'none',
    glasses: 'cat_eye',
    bindi: 'long',
    earrings: 'jhumkas',
    prop: 'beads',
  },
  mohan_kaka: {
    skin: '#C4845E',
    skinShadow: '#A26643',
    outfit: '#DDD0B4',
    outfitTrim: '#5C3A38',
    outfitStyle: 'kurta_vest',
    hair: '#5A5355',
    hairStyle: 'salt_pepper',
    facialHair: 'walrus',
    glasses: 'thick_square',
    bindi: 'none',
    earrings: 'none',
    prop: 'newspaper',
  },
  lucky_cousin: {
    skin: '#D99E79',
    skinShadow: '#B97E5B',
    outfit: '#194B57',
    outfitTrim: '#FFD470',
    outfitStyle: 'blazer_kurta',
    hair: '#1D1518',
    hairStyle: 'quiff',
    facialHair: 'stubble',
    glasses: 'aviator_tint',
    bindi: 'none',
    earrings: 'none',
    prop: 'phone',
  },
  geeta_buaji: {
    skin: '#E1AB87',
    skinShadow: '#C28B68',
    outfit: '#E06019',
    outfitTrim: '#F5B81D',
    outfitStyle: 'saree',
    hair: '#2E1E1D',
    hairStyle: 'puffy_bun',
    facialHair: 'none',
    glasses: 'round_gold',
    bindi: 'round',
    earrings: 'jhumkas',
    prop: 'plate',
  },
  sharma_ji: {
    skin: '#CE8E67',
    skinShadow: '#AD6F4A',
    outfit: '#6D1420',
    outfitTrim: '#FFD470',
    outfitStyle: 'sherwani',
    hair: '#E5DFDA',
    hairStyle: 'safa',
    facialHair: 'handlebar',
    glasses: 'round_gold',
    bindi: 'tilak',
    earrings: 'none',
    prop: 'trophy',
  },
};

export function renderWeddingCanopySVG() {
  const garlandXs = [32, 92, 152, 220, 288, 348, 408];
  const garlands = garlandXs
    .map((x, idx) => {
      const len = idx % 2 === 0 ? 52 : 66;
      const delay = (idx * 0.28).toFixed(2);
      const puffs = [];
      for (let y = 26; y <= len; y += 11) {
        const fill = y % 22 === 4 ? '#E86A17' : '#F5B81D';
        puffs.push(`<circle cx="${x}" cy="${y}" r="5.5" fill="${fill}" stroke="#7D3B08" stroke-width="0.9"/>`);
      }
      return `
        <g class="canopy-garland" style="transform-origin: ${x}px 18px; animation-delay: -${delay}s;">
          <path d="M${x - 6},20 Q${x},12 ${x + 6},20 L${x},25 Z" fill="#136F48" stroke="#0C4A2F" stroke-width="0.8"/>
          <line x1="${x}" y1="22" x2="${x}" y2="${len + 6}" stroke="#7D3B08" stroke-width="1.3"/>
          ${puffs.join('')}
          <circle cx="${x}" cy="${len + 7}" r="3.4" fill="#A81824" stroke="#E5C16C" stroke-width="1"/>
        </g>`;
    })
    .join('');

  const topBulbs = [22, 60, 100, 140, 180, 220, 260, 300, 340, 380, 418]
    .map((x, i) => {
      const y = i % 2 === 0 ? 11 : 17;
      const delay = (i * 0.22).toFixed(2);
      return `<circle class="fairy-bulb" style="animation-delay:-${delay}s" cx="${x}" cy="${y}" r="3.4" fill="#FFD470"/>`;
    })
    .join('');

  return `
    <svg viewBox="0 0 440 96" width="100%" height="100%" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id="toranGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6B1422"/>
          <stop offset="100%" stop-color="#3B0B14"/>
        </linearGradient>
      </defs>
      <g opacity="0.22" stroke="#E5C16C" fill="none" stroke-width="1.2">
        <circle cx="14" cy="14" r="34"/>
        <circle cx="14" cy="14" r="24" stroke-dasharray="3 3"/>
        <circle cx="426" cy="14" r="34"/>
        <circle cx="426" cy="14" r="24" stroke-dasharray="3 3"/>
      </g>
      <path d="M0,0 L440,0 L440,20 Q412,32 385,20 Q357,32 330,20 Q302,32 275,20 Q247,32 220,20 Q192,32 165,20 Q137,32 110,20 Q82,32 55,20 Q27,32 0,20 Z" fill="url(#toranGrad)" stroke="#C6922C" stroke-width="2"/>
      <path d="M0,16 Q220,27 440,16" fill="none" stroke="#E5C16C" stroke-width="1" stroke-dasharray="4 4" opacity="0.7"/>
      ${garlands}
      ${topBulbs}
    </svg>`;
}

export function renderCrestSVG() {
  return `
    <svg viewBox="0 0 128 110" width="116" height="100" aria-hidden="true">
      <defs>
        <radialGradient id="crestGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFD470" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#FFD470" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="64" cy="56" r="50" fill="url(#crestGlow)"/>
      <circle cx="64" cy="56" r="42" fill="#4A121C" stroke="#C6922C" stroke-width="3"/>
      <circle cx="64" cy="56" r="35" fill="none" stroke="#E5C16C" stroke-width="1.2" stroke-dasharray="4 3"/>
      <!-- Marigold wreath dots -->
      <g fill="#F39221" stroke="#7D3B08" stroke-width="0.9">
        <circle cx="64" cy="14" r="5.2"/><circle cx="88" cy="21" r="4.8"/><circle cx="102" cy="42" r="4.8"/>
        <circle cx="102" cy="68" r="4.8"/><circle cx="88" cy="89" r="4.8"/><circle cx="64" cy="96" r="5.2"/>
        <circle cx="40" cy="89" r="4.8"/><circle cx="26" cy="68" r="4.8"/><circle cx="26" cy="42" r="4.8"/>
        <circle cx="40" cy="21" r="4.8"/>
      </g>
      <!-- Festive Kalash & Coconut -->
      <path d="M51,48 Q64,34 77,48" fill="none" stroke="#136F48" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M46,45 Q55,39 60,48 M82,45 Q73,39 68,48" fill="none" stroke="#136F48" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="64" cy="45" rx="8" ry="9" fill="#9E5B28" stroke="#231214" stroke-width="1.6"/>
      <path d="M48,53 C46,72 52,82 64,82 C76,82 82,72 80,53 Z" fill="#F39221" stroke="#231214" stroke-width="2"/>
      <rect x="49" y="50" width="30" height="6" rx="3" fill="#E5C16C" stroke="#231214" stroke-width="1.6"/>
      <!-- Swastik-free sacred lotus/diya emblem -->
      <circle cx="64" cy="67" r="6" fill="#FBF4E4" stroke="#A81824" stroke-width="1.6"/>
      <circle cx="64" cy="67" r="2.5" fill="#A81824"/>
      <circle cx="20" cy="24" r="2.2" fill="#FFD470"/>
      <circle cx="109" cy="26" r="2.2" fill="#FFD470"/>
    </svg>`;
}

function renderHairBack(style, color) {
  if (style === 'gajra_bun' || style === 'puffy_bun' || style === 'silver_bun') {
    const gajra =
      style === 'gajra_bun'
        ? `<g fill="#FBF4E4" stroke="#136F48" stroke-width="0.9">
             <circle cx="98" cy="36" r="4"/><circle cx="105" cy="42" r="4"/><circle cx="106" cy="50" r="4"/>
           </g>`
        : '';
    return `<circle cx="97" cy="46" r="15" fill="${color}" stroke="#231214" stroke-width="2.2"/>${gajra}`;
  }
  if (style === 'braid') {
    return `
      <path d="M51,62 Q43,95 47,125" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round"/>
      <path d="M51,62 Q43,95 47,125" fill="none" stroke="#231214" stroke-width="1.5" stroke-dasharray="6 5"/>
      <circle cx="47" cy="126" r="4.5" fill="#E86A17" stroke="#231214" stroke-width="1.5"/>`;
  }
  if (style === 'long_wavy') {
    return `<path d="M44,54 Q39,90 48,124 L112,124 Q121,90 116,54 Z" fill="${color}" stroke="#231214" stroke-width="2.2"/>`;
  }
  if (style === 'curls') {
    return `
      <g fill="${color}" stroke="#231214" stroke-width="2">
        <circle cx="46" cy="62" r="10"/><circle cx="45" cy="77" r="9"/>
        <circle cx="114" cy="62" r="10"/><circle cx="115" cy="77" r="9"/>
      </g>`;
  }
  return '';
}

function renderHairFront(style, color, isBoss) {
  if (style === 'safa' || isBoss) {
    return `
      <path d="M42,56 Q44,24 80,22 Q116,24 118,56 Q96,46 80,50 Q62,46 42,56 Z" fill="#A81824" stroke="#231214" stroke-width="2.2"/>
      <path d="M46,49 Q80,35 114,49" fill="none" stroke="#FFD470" stroke-width="3.2"/>
      <path d="M52,39 Q82,29 108,41" fill="none" stroke="#E86A17" stroke-width="2.4"/>
      <path d="M88,24 L95,12 L101,25 Z" fill="#FFD470" stroke="#231214" stroke-width="1.8"/>
      <circle cx="95" cy="24" r="4.5" fill="#136F48" stroke="#FFD470" stroke-width="1.4"/>`;
  }
  if (style === 'bald_tufts') {
    return `
      <ellipse cx="80" cy="40" rx="16" ry="5" fill="#FFFFFF" opacity="0.22"/>
      <path d="M46,58 Q43,48 51,48 Q50,58 51,64 Z" fill="${color}" stroke="#231214" stroke-width="1.8"/>
      <path d="M114,58 Q117,48 109,48 Q110,58 109,64 Z" fill="${color}" stroke="#231214" stroke-width="1.8"/>`;
  }
  if (style === 'quiff' || style === 'slick_part') {
    return `<path d="M46,60 Q45,28 82,28 Q114,29 114,59 Q104,44 79,45 Q58,45 46,60 Z" fill="${color}" stroke="#231214" stroke-width="2.2"/>`;
  }
  if (style === 'salt_pepper') {
    return `
      <path d="M47,58 Q49,31 80,31 Q111,31 113,58 Q96,44 80,46 Q62,44 47,58 Z" fill="${color}" stroke="#231214" stroke-width="2.2"/>
      <path d="M62,38 Q78,34 95,40" fill="none" stroke="#DAD2CC" stroke-width="2.2" stroke-linecap="round"/>`;
  }
  return `
    <path d="M47,59 Q48,29 80,29 Q112,29 113,59 Q95,44 80,48 Q64,44 47,59 Z" fill="${color}" stroke="#231214" stroke-width="2.2"/>
    <line x1="80" y1="30" x2="80" y2="47" stroke="#E5C16C" stroke-width="1.3" opacity="0.65"/>`;
}

function renderOutfit(style, color, trim) {
  const baseBody = `<path d="M26,158 C27,120 48,108 80,108 C112,108 133,120 134,158 Z" fill="${color}" stroke="#231214" stroke-width="2.4"/>`;
  if (style === 'saree') {
    return `
      ${baseBody}
      <path d="M36,158 L98,111 L115,116 L60,158 Z" fill="${trim}" stroke="#231214" stroke-width="1.8" opacity="0.92"/>
      <path d="M68,110 Q80,126 92,110" fill="#FBF4E4" opacity="0.25"/>`;
  }
  if (style === 'kurta_vest' || style === 'blazer_kurta') {
    return `
      ${baseBody}
      <path d="M68,109 L80,145 L92,109" fill="#FBF4E4" stroke="#231214" stroke-width="1.8"/>
      <line x1="80" y1="122" x2="80" y2="154" stroke="${trim}" stroke-width="2.2"/>
      <circle cx="80" cy="128" r="2" fill="#231214"/>
      <circle cx="80" cy="138" r="2" fill="#231214"/>`;
  }
  return `
    ${baseBody}
    <path d="M68,108 L80,130 L92,108" fill="${trim}" stroke="#231214" stroke-width="1.8"/>
    <path d="M40,158 Q55,126 55,112" fill="none" stroke="${trim}" stroke-width="3" stroke-linecap="round"/>`;
}

function renderFacialFeatures(mood, skinShadow) {
  if (mood === 'fooled') {
    return `
      <!-- Happy raised brows -->
      <path d="M56,60 Q64,53 72,60" fill="none" stroke="#231214" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M88,60 Q96,53 104,60" fill="none" stroke="#231214" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Delighted crescent ^ ^ eyes -->
      <path d="M58,74 Q65,65 72,74" fill="none" stroke="#231214" stroke-width="2.7" stroke-linecap="round"/>
      <path d="M88,74 Q95,65 102,74" fill="none" stroke="#231214" stroke-width="2.7" stroke-linecap="round"/>
      <!-- Rosy delighted flush -->
      <ellipse cx="56" cy="82" rx="6.5" ry="3.6" fill="#E86A17" opacity="0.32"/>
      <ellipse cx="104" cy="82" rx="6.5" ry="3.6" fill="#E86A17" opacity="0.32"/>
      <!-- Nose -->
      <path d="M80,73 Q83,81 78,84" fill="none" stroke="${skinShadow}" stroke-width="2" stroke-linecap="round"/>
      <!-- Wide impressed beaming grin -->
      <path d="M66,91 Q80,104 94,91 Z" fill="#8E222E" stroke="#231214" stroke-width="2" stroke-linejoin="round"/>
      <path d="M70,92 Q80,95 90,92" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Golden charm sparkles -->
      <g transform="translate(123,24)">
        <circle cx="0" cy="0" r="10" fill="#136F48" stroke="#FFD470" stroke-width="1.8"/>
        <path d="M0,-6 L1.8,-1.8 L6,0 L1.8,1.8 L0,6 L-1.8,1.8 L-6,0 L-1.8,-1.8 Z" fill="#FFD470"/>
      </g>`;
  }
  if (mood === 'caught') {
    return `
      <!-- Narrowed suspicious glare brows -->
      <path d="M55,61 L73,67" fill="none" stroke="#231214" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M105,61 L87,67" fill="none" stroke="#231214" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Sharp squinting side-eye -->
      <ellipse cx="65" cy="73" rx="6.2" ry="4.4" fill="#FFFFFF" stroke="#231214" stroke-width="2"/>
      <ellipse cx="95" cy="73" rx="6.2" ry="4.4" fill="#FFFFFF" stroke="#231214" stroke-width="2"/>
      <circle cx="67" cy="73" r="2.6" fill="#A81824"/>
      <circle cx="97" cy="73" r="2.6" fill="#A81824"/>
      <!-- Nose -->
      <path d="M80,73 Q83,81 78,84" fill="none" stroke="${skinShadow}" stroke-width="2" stroke-linecap="round"/>
      <!-- Caught smirk / scold -->
      <path d="M68,94 Q80,88 92,94" fill="none" stroke="#231214" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Exclamation badge -->
      <g transform="translate(122,22)">
        <circle cx="0" cy="0" r="11" fill="#A81824" stroke="#231214" stroke-width="2"/>
        <text x="0" y="4.5" text-anchor="middle" fill="#FBF4E4" font-size="14" font-weight="900">!</text>
      </g>`;
  }
  // Default: 'asking'
  return `
    <!-- Inquisitive raised eyebrow -->
    <path d="M56,64 Q64,59 72,63" fill="none" stroke="#231214" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M88,61 Q96,55 104,61" fill="none" stroke="#231214" stroke-width="2.4" stroke-linecap="round"/>
    <!-- Curious eyes -->
    <circle cx="65" cy="72" r="5.6" fill="#FFFFFF" stroke="#231214" stroke-width="2"/>
    <circle cx="95" cy="72" r="5.6" fill="#FFFFFF" stroke="#231214" stroke-width="2"/>
    <circle cx="66" cy="72" r="2.6" fill="#231214"/>
    <circle cx="96" cy="72" r="2.6" fill="#231214"/>
    <circle cx="67" cy="70.6" r="0.9" fill="#FFFFFF"/>
    <circle cx="97" cy="70.6" r="0.9" fill="#FFFFFF"/>
    <!-- Nose -->
    <path d="M80,73 Q83,81 78,84" fill="none" stroke="${skinShadow}" stroke-width="2" stroke-linecap="round"/>
    <!-- Probing half-smile -->
    <path d="M71,92 Q82,97 91,90" fill="none" stroke="#231214" stroke-width="2.3" stroke-linecap="round"/>
    <g transform="translate(124,25)">
      <circle cx="0" cy="0" r="10" fill="#F5B81D" stroke="#231214" stroke-width="1.8"/>
      <text x="0" y="4" text-anchor="middle" fill="#231214" font-size="12" font-weight="900">?</text>
    </g>`;
}

function renderGlasses(type) {
  if (type === 'round_gold') {
    return `
      <g stroke="#C6922C" stroke-width="2" fill="none">
        <circle cx="65" cy="72" r="9.5"/><circle cx="95" cy="72" r="9.5"/>
        <line x1="74.5" y1="72" x2="85.5" y2="72"/>
      </g>`;
  }
  if (type === 'thick_square') {
    return `
      <g stroke="#231214" stroke-width="2.2" fill="none">
        <rect x="54" y="64" width="21" height="15" rx="3.5"/>
        <rect x="85" y="64" width="21" height="15" rx="3.5"/>
        <line x1="75" y1="70" x2="85" y2="70"/>
      </g>`;
  }
  if (type === 'cat_eye') {
    return `
      <g stroke="#7A1830" stroke-width="2.1" fill="none">
        <path d="M52,65 L75,67 L73,79 Q62,81 55,75 Z"/>
        <path d="M108,65 L85,67 L87,79 Q98,81 105,75 Z"/>
        <line x1="75" y1="68" x2="85" y2="68"/>
      </g>`;
  }
  if (type === 'aviator_tint') {
    return `
      <g stroke="#231214" stroke-width="1.9">
        <path d="M54,66 H75 Q74,80 64,80 Q54,80 54,66 Z" fill="#2B5278" fill-opacity="0.32"/>
        <path d="M85,66 H106 Q106,80 96,80 Q86,80 85,66 Z" fill="#2B5278" fill-opacity="0.32"/>
        <line x1="75" y1="67" x2="85" y2="67"/>
      </g>`;
  }
  if (type === 'half_rim') {
    return `
      <g stroke="#5C3A38" stroke-width="1.8" fill="none">
        <path d="M55,72 Q55,80 65,80 Q74,80 74,72"/>
        <path d="M86,72 Q86,80 95,80 Q105,80 105,72"/>
        <line x1="74" y1="72" x2="86" y2="72"/>
      </g>`;
  }
  return '';
}

function renderFacialHair(type, hairColor) {
  if (type === 'handlebar') {
    return `<path d="M62,88 Q72,82 80,87 Q88,82 98,88 Q91,92 80,88 Q69,92 62,88 Z" fill="${hairColor}" stroke="#231214" stroke-width="1.5"/>`;
  }
  if (type === 'walrus') {
    return `<path d="M65,86 Q80,82 95,86 Q93,93 80,90 Q67,93 65,86 Z" fill="${hairColor}" stroke="#231214" stroke-width="1.5"/>`;
  }
  if (type === 'neat_stache') {
    return `<path d="M68,87 Q80,84 92,87 Q86,90 80,88 Q74,90 68,87 Z" fill="${hairColor}" stroke="#231214" stroke-width="1.3"/>`;
  }
  if (type === 'stubble') {
    return `<path d="M53,84 Q56,105 80,107 Q104,105 107,84" fill="none" stroke="#231214" stroke-width="2" stroke-dasharray="1.5 3" opacity="0.35"/>`;
  }
  return '';
}

function renderProp(prop) {
  if (prop === 'chai_cup') {
    return `
      <g transform="translate(115,112)">
        <path d="M0,4 Q6,-2 3,-8 M8,4 Q14,-2 11,-8" fill="none" stroke="#7A5A48" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
        <rect x="-2" y="6" width="20" height="19" rx="4" fill="#FBF4E4" stroke="#231214" stroke-width="2"/>
        <path d="M18,10 Q24,10 24,15 Q24,20 18,20" fill="none" stroke="#231214" stroke-width="2"/>
        <rect x="0" y="7" width="16" height="4" rx="2" fill="#B66B2B"/>
      </g>`;
  }
  if (prop === 'laddoo') {
    return `
      <g transform="translate(120,122)">
        <ellipse cx="7" cy="17" rx="14" ry="5" fill="#E5C16C" stroke="#231214" stroke-width="1.8"/>
        <circle cx="3" cy="11" r="6" fill="#F39221" stroke="#231214" stroke-width="1.7"/>
        <circle cx="12" cy="11" r="6" fill="#E86A17" stroke="#231214" stroke-width="1.7"/>
        <circle cx="7" cy="4" r="5.5" fill="#F5B81D" stroke="#231214" stroke-width="1.7"/>
      </g>`;
  }
  if (prop === 'phone') {
    return `
      <g transform="translate(116,112) rotate(-10)">
        <rect x="0" y="0" width="19" height="30" rx="4" fill="#231214" stroke="#C6922C" stroke-width="1.6"/>
        <rect x="2.5" y="3" width="14" height="22" rx="2" fill="#8CD7C6"/>
        <line x1="5" y1="8" x2="14" y2="8" stroke="#231214" stroke-width="1.4"/>
        <line x1="5" y1="13" x2="12" y2="13" stroke="#231214" stroke-width="1.4"/>
      </g>`;
  }
  if (prop === 'newspaper' || prop === 'notebook') {
    const cover = prop === 'newspaper' ? '#FBF4E4' : '#136F48';
    return `
      <g transform="translate(112,115) rotate(6)">
        <rect x="0" y="0" width="24" height="26" rx="2.5" fill="${cover}" stroke="#231214" stroke-width="1.8"/>
        <line x1="4" y1="6" x2="20" y2="6" stroke="#231214" stroke-width="2"/>
        <line x1="4" y1="12" x2="19" y2="12" stroke="#5C3A38" stroke-width="1.5"/>
        <line x1="4" y1="17" x2="16" y2="17" stroke="#5C3A38" stroke-width="1.5"/>
      </g>`;
  }
  if (prop === 'plate') {
    return `
      <g transform="translate(115,123)">
        <ellipse cx="10" cy="14" rx="16" ry="7" fill="#FBF4E4" stroke="#231214" stroke-width="2"/>
        <circle cx="5" cy="12" r="4" fill="#A81824"/>
        <circle cx="14" cy="12" r="4" fill="#F39221"/>
      </g>`;
  }
  if (prop === 'beads') {
    return `
      <g transform="translate(120,122)" fill="#8A4B23" stroke="#231214" stroke-width="1.2">
        <circle cx="6" cy="4" r="3.5"/><circle cx="12" cy="8" r="3.5"/><circle cx="12" cy="16" r="3.5"/>
        <circle cx="6" cy="20" r="3.5"/><circle cx="0" cy="16" r="3.5"/><circle cx="0" cy="8" r="3.5"/>
      </g>`;
  }
  if (prop === 'hand_fan') {
    return `
      <g transform="translate(118,118)">
        <path d="M12,24 L2,8 Q12,-2 22,8 Z" fill="#E86A17" stroke="#231214" stroke-width="1.8"/>
        <line x1="12" y1="24" x2="12" y2="33" stroke="#7D3B08" stroke-width="2.4"/>
      </g>`;
  }
  if (prop === 'trophy') {
    return `
      <g transform="translate(115,112)">
        <path d="M4,4 H20 L17,18 Q12,23 7,18 Z" fill="#FFD470" stroke="#231214" stroke-width="1.8"/>
        <rect x="10" y="20" width="4" height="6" fill="#C6922C" stroke="#231214" stroke-width="1.4"/>
        <rect x="6" y="26" width="12" height="5" rx="1.5" fill="#7D3B08" stroke="#231214" stroke-width="1.5"/>
      </g>`;
  }
  return '';
}

export function renderRelativeFaceSVG(relativeId, mood = 'asking', isBoss = false) {
  const cfg = CHARACTER_STYLES[relativeId] || CHARACTER_STYLES.sweety_bua;
  const bgHalo = isBoss
    ? `<circle cx="80" cy="80" r="74" fill="#4A121C" stroke="#FFD470" stroke-width="3.5"/>
       <circle cx="80" cy="80" r="66" fill="none" stroke="#F5B81D" stroke-width="2" stroke-dasharray="6 4"/>`
    : `<circle cx="80" cy="80" r="74" fill="#F2E4C8" stroke="#C6922C" stroke-width="3"/>
       <circle cx="80" cy="80" r="68" fill="none" stroke="#E5C16C" stroke-width="1" stroke-dasharray="4 4"/>`;

  const earringSvg =
    cfg.earrings === 'jhumkas'
      ? `<g fill="#E5C16C" stroke="#231214" stroke-width="1.5">
           <path d="M44,81 L40,91 L48,91 Z"/><circle cx="44" cy="93" r="2.2" fill="#A81824"/>
           <path d="M116,81 L112,91 L120,91 Z"/><circle cx="116" cy="93" r="2.2" fill="#A81824"/>
         </g>`
      : cfg.earrings === 'pearl'
        ? `<circle cx="44" cy="82" r="3" fill="#FBF4E4" stroke="#231214" stroke-width="1.4"/>
           <circle cx="116" cy="82" r="3" fill="#FBF4E4" stroke="#231214" stroke-width="1.4"/>`
        : '';

  const bindiSvg =
    cfg.bindi === 'round'
      ? `<circle cx="80" cy="56" r="2.8" fill="#A81824"/>`
      : cfg.bindi === 'long'
        ? `<rect x="78.6" y="51" width="2.8" height="8" rx="1.4" fill="#A81824"/>`
        : cfg.bindi === 'small'
          ? `<circle cx="80" cy="57" r="2" fill="#A81824"/>`
          : cfg.bindi === 'tilak'
            ? `<path d="M80,50 L82,59 L78,59 Z" fill="#F39221" stroke="#A81824" stroke-width="0.6"/>`
            : '';

  return `
    <svg viewBox="0 0 160 160" width="100%" height="100%" role="img" aria-label="${relativeId.replace(/_/g, ' ')} portrait (${mood})">
      <defs>
        <clipPath id="portraitClip-${relativeId}-${mood}">
          <circle cx="80" cy="80" r="71"/>
        </clipPath>
      </defs>
      ${bgHalo}
      <g clip-path="url(#portraitClip-${relativeId}-${mood})">
        ${renderHairBack(cfg.hairStyle, cfg.hair)}
        ${renderOutfit(cfg.outfitStyle, cfg.outfit, cfg.outfitTrim)}
        <!-- Neck -->
        <rect x="70" y="99" width="20" height="17" rx="6" fill="${cfg.skinShadow}" stroke="#231214" stroke-width="2"/>
        <!-- Ears -->
        <circle cx="47" cy="75" r="7.5" fill="${cfg.skin}" stroke="#231214" stroke-width="2"/>
        <circle cx="113" cy="75" r="7.5" fill="${cfg.skin}" stroke="#231214" stroke-width="2"/>
        ${earringSvg}
        <!-- Head -->
        <rect x="49" y="42" width="62" height="66" rx="28" fill="${cfg.skin}" stroke="#231214" stroke-width="2.4"/>
        <!-- Warm cheek blush -->
        <ellipse cx="58" cy="82" rx="6" ry="3.2" fill="#E06D68" opacity="0.28"/>
        <ellipse cx="102" cy="82" rx="6" ry="3.2" fill="#E06D68" opacity="0.28"/>
        ${bindiSvg}
        ${renderFacialFeatures(mood, cfg.skinShadow)}
        ${renderFacialHair(cfg.facialHair, cfg.hair)}
        ${renderGlasses(cfg.glasses)}
        ${renderHairFront(cfg.hairStyle, cfg.hair, isBoss)}
        ${renderProp(cfg.prop)}
      </g>
    </svg>`;
}

export function renderBuffetStallSVG() {
  return `
    <svg viewBox="0 0 240 156" width="220" height="142" role="img" aria-label="Festive Chaat and Gulab Jamun buffet counter open">
      <!-- Warm backdrop glow -->
      <ellipse cx="120" cy="86" rx="108" ry="62" fill="#FFD470" fill-opacity="0.18"/>
      <!-- Rising steam curls -->
      <path d="M68,68 Q62,56 70,46 M95,64 Q102,52 94,42 M148,66 Q142,54 150,44 M176,68 Q182,56 174,46" fill="none" stroke="#FBF4E4" stroke-width="2.2" stroke-linecap="round" opacity="0.72"/>
      <!-- Poles -->
      <rect x="26" y="42" width="6" height="96" fill="#C6922C" stroke="#231214" stroke-width="1.8"/>
      <rect x="208" y="42" width="6" height="96" fill="#C6922C" stroke="#231214" stroke-width="1.8"/>
      <!-- Striped Awning -->
      <path d="M16,44 L28,16 H212 L224,44 Z" fill="#A81824" stroke="#231214" stroke-width="2.2"/>
      <path d="M44,16 L38,44 H62 L66,16 Z M92,16 L88,44 H112 L114,16 Z M138,16 L138,44 H162 L160,16 Z M184,16 L188,44 H212 L202,16 Z" fill="#F39221" stroke="#231214" stroke-width="1.4"/>
      <rect x="42" y="13" width="156" height="17" rx="5" fill="#4A121C" stroke="#E5C16C" stroke-width="1.6"/>
      <text x="120" y="25" text-anchor="middle" fill="#FFD470" font-size="8.6" font-weight="800" letter-spacing="0.9">SHAADI CHAAT COUNTER</text>
      <!-- Buffet Table & Platters -->
      <rect x="22" y="88" width="196" height="52" rx="6" fill="#4A121C" stroke="#231214" stroke-width="2.2"/>
      <rect x="18" y="82" width="204" height="11" rx="4" fill="#E5C16C" stroke="#231214" stroke-width="2"/>
      <!-- Decorative Table Drape -->
      <path d="M24,94 Q56,118 88,94 Q120,118 152,94 Q184,118 216,94" fill="none" stroke="#F5B81D" stroke-width="2.5"/>
      <!-- Golgappa Platter -->
      <ellipse cx="64" cy="80" rx="26" ry="6" fill="#FBF4E4" stroke="#231214" stroke-width="1.8"/>
      <circle cx="52" cy="75" r="5.5" fill="#E89A3C" stroke="#231214" stroke-width="1.4"/>
      <circle cx="64" cy="73" r="6" fill="#F39221" stroke="#231214" stroke-width="1.4"/>
      <circle cx="76" cy="75" r="5.5" fill="#E89A3C" stroke="#231214" stroke-width="1.4"/>
      <circle cx="64" cy="67" r="5.5" fill="#F5B81D" stroke="#231214" stroke-width="1.4"/>
      <!-- Mint Chutney Bowl -->
      <path d="M104,76 H134 L129,84 H109 Z" fill="#136F48" stroke="#231214" stroke-width="1.8"/>
      <ellipse cx="119" cy="76" rx="14" ry="3.5" fill="#32B275" stroke="#231214" stroke-width="1.4"/>
      <!-- Gulab Jamun Chafing Bowl -->
      <ellipse cx="174" cy="80" rx="27" ry="6.5" fill="#C6922C" stroke="#231214" stroke-width="1.8"/>
      <circle cx="163" cy="75" r="5.5" fill="#632613" stroke="#231214" stroke-width="1.4"/>
      <circle cx="174" cy="74" r="5.8" fill="#7D3219" stroke="#231214" stroke-width="1.4"/>
      <circle cx="185" cy="75" r="5.5" fill="#632613" stroke="#231214" stroke-width="1.4"/>
      <circle cx="174" cy="68" r="5.2" fill="#8B391E" stroke="#231214" stroke-width="1.4"/>
      <!-- OPEN Sign -->
      <rect x="72" y="106" width="96" height="22" rx="6" fill="#136F48" stroke="#FFD470" stroke-width="1.8"/>
      <text x="120" y="120.5" text-anchor="middle" fill="#FBF4E4" font-size="10" font-weight="900">CHAAT OPEN!</text>
    </svg>`;
}
