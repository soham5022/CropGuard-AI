/**
 * CropGuard AI - Agricultural Disease Intelligence Database
 * Includes realistic disease profiles, symptom taxonomy, Grad-CAM saliency focal coordinates,
 * and agronomic management advisories for SIH 2026 demonstrations.
 */

// Helper to generate realistic high-resolution SVG Leaf Illustrations for sample presets
export const createLeafSVG = (type, color = '#15803d', spots = []) => {
  const spotElements = spots.map((s, idx) => {
    if (s.type === 'concentric') {
      return `
        <g transform="translate(${s.cx}, ${s.cy})">
          <ellipse rx="${s.rx + 12}" ry="${s.ry + 10}" fill="#eab308" opacity="0.45" />
          <ellipse rx="${s.rx + 6}" ry="${s.ry + 5}" fill="#854d0e" opacity="0.8" />
          <ellipse rx="${s.rx}" ry="${s.ry}" fill="#451a03" />
          <ellipse rx="${s.rx * 0.5}" ry="${s.ry * 0.5}" fill="#78350f" />
          <circle r="${s.rx * 0.2}" fill="#1c1917" />
        </g>
      `;
    }
    if (s.type === 'water_soaked') {
      return `
        <g transform="translate(${s.cx}, ${s.cy})">
          <path d="M -${s.rx} 0 C -${s.rx} -${s.ry}, ${s.rx} -${s.ry}, ${s.rx} 0 C ${s.rx} ${s.ry}, -${s.rx} ${s.ry}, -${s.rx} 0 Z" fill="#2e1065" opacity="0.85" />
          <path d="M -${s.rx + 8} 0 C -${s.rx + 8} -${s.ry + 8}, ${s.rx + 8} -${s.ry + 8}, ${s.rx + 8} 0 C ${s.rx + 8} ${s.ry + 8}, -${s.rx + 8} ${s.ry + 8}, -${s.rx + 8} 0 Z" fill="#ca8a04" opacity="0.3" />
        </g>
      `;
    }
    if (s.type === 'velvety_scab') {
      return `
        <g transform="translate(${s.cx}, ${s.cy})">
          <ellipse rx="${s.rx + 4}" ry="${s.ry + 4}" fill="#365314" opacity="0.9" />
          <ellipse rx="${s.rx}" ry="${s.ry}" fill="#1c1917" opacity="0.95" />
          <circle cx="-3" cy="-2" r="${s.rx * 0.3}" fill="#713f12" />
        </g>
      `;
    }
    return `<circle cx="${s.cx}" cy="${s.cy}" r="${s.r || 15}" fill="#78350f" />`;
  }).join('');

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0f172a" />
          <stop offset="100%" stop-color="#1e293b" />
        </linearGradient>
        <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${color}" />
          <stop offset="60%" stop-color="#166534" />
          <stop offset="100%" stop-color="#14532d" />
        </linearGradient>
        <filter id="shadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="10" stdDeviation="15" flood-color="#000000" flood-opacity="0.5"/>
        </filter>
      </defs>
      <rect width="400" height="400" fill="url(#bgGrad)" />
      <!-- Grid Lines for Agricultural Tech aesthetic -->
      <g opacity="0.08" stroke="#34d399" stroke-width="1">
        <line x1="0" y1="100" x2="400" y2="100" />
        <line x1="0" y1="200" x2="400" y2="200" />
        <line x1="0" y1="300" x2="400" y2="300" />
        <line x1="100" y1="0" x2="100" y2="400" />
        <line x1="200" y1="0" x2="200" y2="400" />
        <line x1="300" y1="0" x2="300" y2="400" />
      </g>
      <!-- Leaf Stem -->
      <path d="M 200 370 Q 200 280 200 60" stroke="#a3e635" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.8" />
      <!-- Main Leaf Body -->
      <g filter="url(#shadow)">
        <path d="M 200 60 C 310 110 350 240 200 360 C 50 240 90 110 200 60 Z" fill="url(#leafGrad)" />
      </g>
      <!-- Leaf Veins -->
      <g stroke="#86efac" stroke-width="2.5" opacity="0.45" stroke-linecap="round" fill="none">
        <path d="M 200 340 Q 200 220 200 70" stroke-width="4" stroke="#bef264" />
        <path d="M 200 300 Q 250 280 290 260" />
        <path d="M 200 300 Q 150 280 110 260" />
        <path d="M 200 250 Q 260 225 310 200" />
        <path d="M 200 250 Q 140 225 90 200" />
        <path d="M 200 200 Q 250 170 295 140" />
        <path d="M 200 200 Q 150 170 105 140" />
        <path d="M 200 150 Q 240 120 270 95" />
        <path d="M 200 150 Q 160 120 130 95" />
      </g>
      <!-- Lesion Spots -->
      ${spotElements}
      <!-- Tech Watermark -->
      <text x="20" y="380" fill="#64748b" font-size="11" font-family="monospace" letter-spacing="1">CROPGUARD AI // OPTICAL SENSOR [V2.6]</text>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const SAMPLE_PRESETS = [
  {
    id: 'preset-tomato-eb',
    title: 'Tomato — Early Blight',
    crop: 'Tomato',
    disease: 'Early Blight',
    pathogen: 'Alternaria solani (Fungus)',
    confidence: 94.8,
    severity: 'Moderate',
    affectedArea: 38,
    description: 'Distinctive concentric ring lesions (target-board appearance) surrounded by yellow chlorotic halos on lower foliage.',
    symptoms: [
      'Concentric dark brown target-board lesions',
      'Chlorotic yellow halos around spots',
      'Lower leaf defoliation',
      'Stem collar rot'
    ],
    heatmapFocalPoints: [
      { x: 0.35, y: 0.42, radius: 0.18, intensity: 0.95 },
      { x: 0.65, y: 0.58, radius: 0.22, intensity: 0.88 },
      { x: 0.48, y: 0.68, radius: 0.15, intensity: 0.76 }
    ],
    explanation: 'The AI model localized primary attention on dark necrotic concentric ring formations and surrounding chlorotic yellow halos on the lateral leaf blade, matching Alternaria solani morphological signatures with 94.8% confidence.',
    immediateActions: [
      'Prune and destroy severely infected lower leaves to minimize spore splash.',
      'Disinfect pruning shears with 70% isopropyl alcohol between plants.',
      'Ensure topsoil around root zone is mulched with clean straw.'
    ],
    culturalPractices: [
      'Switch strictly to drip or furrow irrigation; avoid overhead sprinklers.',
      'Maintain 60cm row spacing to facilitate air circulation throughout canopy.',
      'Implement 3-year crop rotation with non-solanaceous crops (e.g., corn, legumes).'
    ],
    biologicalTreatments: [
      'Foliar spray of Bacillus subtilis (2g/L water) every 7-10 days.',
      'Apply Trichoderma viride soil enrichment during active rooting phase.',
      'Cold-pressed Neem seed oil extract (0.5% v/v) as an organic deterrent.'
    ],
    image: createLeafSVG('tomato_eb', '#22c55e', [
      { type: 'concentric', cx: 145, cy: 175, rx: 28, ry: 24 },
      { type: 'concentric', cx: 255, cy: 235, rx: 32, ry: 28 },
      { type: 'concentric', cx: 185, cy: 275, rx: 22, ry: 18 }
    ])
  },
  {
    id: 'preset-potato-lb',
    title: 'Potato — Late Blight',
    crop: 'Potato',
    disease: 'Late Blight',
    pathogen: 'Phytophthora infestans (Oomycete)',
    confidence: 96.4,
    severity: 'High',
    affectedArea: 54,
    description: 'Rapidly expanding water-soaked dark lesions with pale green borders, prone to rapid field epidemics during cool, humid weather.',
    symptoms: [
      'Water-soaked purplish-brown lesions',
      'White downy fungal growth on leaf undersides in high humidity',
      'Rapid foliar collapse and stem rot',
      'Tuber rot in moist soil'
    ],
    heatmapFocalPoints: [
      { x: 0.38, y: 0.35, radius: 0.25, intensity: 0.98 },
      { x: 0.62, y: 0.65, radius: 0.24, intensity: 0.92 }
    ],
    explanation: 'Model detected extensive irregular water-soaked margins with necrotic center expansion, strongly correlating with Phytophthora infestans foliar devastation.',
    immediateActions: [
      'Remove heavily blighted vines immediately and dispose off-field in sealed bags.',
      'Avoid field entry when foliage is damp to prevent mechanical spore transfer.',
      'Halt overhead irrigation immediately.'
    ],
    culturalPractices: [
      'Plant certified disease-free seed tubers.',
      'Hill up potato rows firmly to create a protective soil barrier over tubers.',
      'Monitor relative humidity; apply preventative measures when RH > 85%.'
    ],
    biologicalTreatments: [
      'Copper hydroxide / Copper oxychloride preventive barrier spray.',
      'Potassium phosphite bio-stimulant to boost systemic acquired resistance (SAR).'
    ],
    image: createLeafSVG('potato_lb', '#16a34a', [
      { type: 'water_soaked', cx: 150, cy: 145, rx: 42, ry: 32 },
      { type: 'water_soaked', cx: 250, cy: 260, rx: 46, ry: 38 }
    ])
  },
  {
    id: 'preset-apple-scab',
    title: 'Apple — Apple Scab',
    crop: 'Apple',
    disease: 'Apple Scab',
    pathogen: 'Venturia inaequalis (Fungus)',
    confidence: 92.1,
    severity: 'Moderate',
    affectedArea: 29,
    description: 'Olive-green to velvety dark brown lesions on leaves and fruit, causing premature defoliation and fruit deformity.',
    symptoms: [
      'Olive-green to dark brown circular velvety spots',
      'Leaf puckering and curling around lesions',
      'Premature summer leaf drop',
      'Cracked, scabby fruit skin'
    ],
    heatmapFocalPoints: [
      { x: 0.45, y: 0.40, radius: 0.16, intensity: 0.94 },
      { x: 0.55, y: 0.62, radius: 0.18, intensity: 0.89 }
    ],
    explanation: 'AI recognized classic olive-black velvety fungal stroma clusters on leaf cuticle, indicating primary Venturia inaequalis ascosporic infection.',
    immediateActions: [
      'Rake and burn/compost fallen autumn leaves to eliminate overwintering ascocarps.',
      'Prune dense canopy branches to maximize sunlight penetration.'
    ],
    culturalPractices: [
      'Select scab-resistant cultivars (e.g., Enterprise, GoldRush, Prima).',
      'Apply 5% urea spray on orchard floor post-harvest to accelerate leaf breakdown.'
    ],
    biologicalTreatments: [
      'Sulfur-based organic protectant sprays prior to predicted rain events.',
      'Lime sulfur application during dormant bud break phase.'
    ],
    image: createLeafSVG('apple_scab', '#4d7c0f', [
      { type: 'velvety_scab', cx: 175, cy: 160, rx: 25, ry: 22 },
      { type: 'velvety_scab', cx: 225, cy: 245, rx: 28, ry: 24 },
      { type: 'velvety_scab', cx: 135, cy: 275, rx: 18, ry: 16 }
    ])
  },
  {
    id: 'preset-corn-healthy',
    title: 'Corn — Healthy Foliage',
    crop: 'Corn (Maize)',
    disease: 'Healthy / No Pathogen Detected',
    pathogen: 'None (Healthy Vigor)',
    confidence: 98.6,
    severity: 'Healthy',
    affectedArea: 0,
    description: 'Clean, vibrant green foliage with uniform chlorophyll distribution, intact cuticle layer, and no necrotic lesions.',
    symptoms: [
      'Uniform emerald-green pigmentation',
      'Intact leaf margins and parallel venation',
      'No fungal stroma, spots, or chlorotic mottling'
    ],
    heatmapFocalPoints: [
      { x: 0.5, y: 0.5, radius: 0.35, intensity: 0.2 }
    ],
    explanation: 'The neural network classified overall leaf area as homogeneous healthy vegetative tissue with no anomalous spectral gradients or necrotic lesion patterns.',
    immediateActions: [
      'Maintain standard agronomic schedule and balanced nitrogen-phosphorus fertilization.',
      'Perform periodic scouting for fall armyworm or early rust.'
    ],
    culturalPractices: [
      'Maintain optimal soil moisture and weed-free perimeter.',
      'Ensure adequate micro-nutrient availability (Zinc, Iron).'
    ],
    biologicalTreatments: [
      'Proactive mycorrhizal fungal soil inoculant for root resilience.'
    ],
    image: createLeafSVG('corn_healthy', '#15803d', [])
  },
  {
    id: 'preset-pepper-bacterial',
    title: 'Bell Pepper — Bacterial Spot',
    crop: 'Bell Pepper',
    disease: 'Bacterial Spot',
    pathogen: 'Xanthomonas campestris pv. vesicatoria',
    confidence: 93.5,
    severity: 'High',
    affectedArea: 42,
    description: 'Small, circular to irregular water-soaked spots turning dark brown with yellow halos, leading to severe leaf shedding.',
    symptoms: [
      'Small, water-soaked circular spots with dark borders',
      'Yellow chlorotic halos around lesions',
      'Premature lower canopy leaf drop',
      'Rough, raised scabs on pepper fruit'
    ],
    heatmapFocalPoints: [
      { x: 0.30, y: 0.35, radius: 0.15, intensity: 0.91 },
      { x: 0.68, y: 0.45, radius: 0.17, intensity: 0.93 },
      { x: 0.45, y: 0.65, radius: 0.20, intensity: 0.85 }
    ],
    explanation: 'Pattern of high-density punctate bacterial lesions with distinct haloing triggered high Xanthomonas classification probabilities across convolutional layers.',
    immediateActions: [
      'Avoid touching or harvesting plants when wet.',
      'Prune infected leaves and discard off-premises.'
    ],
    culturalPractices: [
      'Use certified pathogen-free treated seeds.',
      'Crop rotation for at least 2 years without solanaceous crops.'
    ],
    biologicalTreatments: [
      'Copper-based bactericide combined with mancozeb (if permitted).',
      'Plant growth promoting rhizobacteria (PGPR) soil drench.'
    ],
    image: createLeafSVG('pepper_spot', '#166534', [
      { type: 'concentric', cx: 120, cy: 140, rx: 16, ry: 14 },
      { type: 'concentric', cx: 270, cy: 180, rx: 18, ry: 16 },
      { type: 'concentric', cx: 180, cy: 260, rx: 20, ry: 18 },
      { type: 'concentric', cx: 240, cy: 290, rx: 14, ry: 12 }
    ])
  }
];

export const DISEASE_ENCYCLOPEDIA = [
  ...SAMPLE_PRESETS,
  {
    id: 'disease-tomato-lb',
    title: 'Tomato — Late Blight',
    crop: 'Tomato',
    disease: 'Late Blight',
    pathogen: 'Phytophthora infestans',
    severity: 'High',
    description: 'A destructive disease causing large dark brown lesions on leaves and stems, with white fungal growth underneath during high humidity.',
    symptoms: ['Large olive-green to brown lesions', 'White downy growth on underside', 'Rapid plant collapse'],
    favorableConditions: 'Cool, wet weather (15-20°C, RH > 90%)',
    management: 'Fungicidal protectants, strict removal of infected debris, drip irrigation.'
  },
  {
    id: 'disease-corn-nlb',
    title: 'Corn — Northern Leaf Blight',
    crop: 'Corn (Maize)',
    disease: 'Northern Leaf Blight',
    pathogen: 'Exserohilum turcicum',
    severity: 'Moderate',
    description: 'Characterized by long, elliptical, cigar-shaped grayish-green lesions that turn tan as they mature.',
    symptoms: ['Cigar-shaped tan lesions (2-15 cm long)', 'Premature leaf death', 'Reduced grain filling'],
    favorableConditions: 'Moderate temperatures (18-27°C) and heavy dews',
    management: 'Resistant hybrids, tillage to bury crop residue, strobilurin fungicides if threshold met.'
  },
  {
    id: 'disease-grape-rot',
    title: 'Grape — Black Rot',
    crop: 'Grape',
    disease: 'Black Rot',
    pathogen: 'Guignardia bidwellii',
    severity: 'Moderate',
    description: 'Causes reddish-brown circular spots on leaves with tiny black fruiting bodies (pycnidia), and severe shriveling of grape berries into hard black mummies.',
    symptoms: ['Reddish-brown leaf spots with black dots', 'Fruit rotting and mummification', 'Stem cankers'],
    favorableConditions: 'Warm, humid weather with frequent rain',
    management: 'Canopy pruning, removal of mummified fruit, early season protective bio-fungicide.'
  },
  {
    id: 'disease-rice-blast',
    title: 'Rice — Rice Blast',
    crop: 'Rice (Paddy)',
    disease: 'Rice Blast',
    pathogen: 'Magnaporthe oryzae',
    severity: 'High',
    description: 'One of the most catastrophic cereal diseases globally, producing spindle-shaped lesions with gray/white centers on leaves and neck rot.',
    symptoms: ['Diamond/spindle-shaped lesions', 'Neck rot causing blank panicles', 'Seedling wilting'],
    favorableConditions: 'High nitrogen fertilization, high humidity, overcast days',
    management: 'Avoid excessive nitrogen, maintain proper water depth in paddy, apply Tricyclazole or validamycin.'
  },
  {
    id: 'disease-wheat-rust',
    title: 'Wheat — Yellow (Stripe) Rust',
    crop: 'Wheat',
    disease: 'Yellow Stripe Rust',
    pathogen: 'Puccinia striiformis',
    severity: 'High',
    description: 'Produces bright yellow-orange pustules arranged in linear stripes along the leaf veins of wheat plants.',
    symptoms: ['Parallel yellow/orange pustule stripes', 'Chlorosis and drying of foliage', 'Shriveled grain'],
    favorableConditions: 'Cool weather (10-15°C) with moisture/dew',
    management: 'Planting rust-resistant wheat varieties, early scouting, foliar triazole application.'
  },
  {
    id: 'disease-citrus-greening',
    title: 'Citrus — Citrus Greening (Huanglongbing)',
    crop: 'Citrus (Orange, Lemon)',
    disease: 'Citrus Greening (HLB)',
    pathogen: 'Candidatus Liberibacter asiaticus',
    severity: 'Critical',
    description: 'A devastating bacterial disease vectored by Asian citrus psyllids that blocks nutrient flow, causing asymmetric blotchy leaf mottling and bitter lopsided fruit.',
    symptoms: ['Asymmetric blotchy yellow mottling', 'Yellow shoot symptoms', 'Small, bitter, misshapen fruit', 'Dieback'],
    favorableConditions: 'Presence of Asian citrus psyllid vectors and warm climates',
    management: 'Vector control (psyllid traps/sprays), immediate roguing of infected trees, use of clean nursery stock.'
  }
];

export const REGIONAL_RISK_ZONES = [
  { state: 'Maharashtra', region: 'Nashik / Pune / Vidarbha', topCrop: 'Tomato / Grape / Cotton', riskLevel: 'High', activeThreat: 'Early Blight & Black Rot', weatherCondition: 'High RH (86%), 28°C' },
  { state: 'Punjab', region: 'Ludhiana / Jalandhar', topCrop: 'Wheat / Potato', riskLevel: 'Moderate', activeThreat: 'Late Blight Alert', weatherCondition: 'Foggy, 17°C, 92% RH' },
  { state: 'Karnataka', region: 'Kolar / Belagavi', topCrop: 'Tomato / Maize', riskLevel: 'High', activeThreat: 'Bacterial Wilt & Early Blight', weatherCondition: 'Intermittent Showers, 26°C' },
  { state: 'Uttar Pradesh', region: 'Agra / Varanasi', topCrop: 'Potato / Mustard / Wheat', riskLevel: 'Moderate', activeThreat: 'Potato Late Blight', weatherCondition: 'High Morning Dew, 19°C' },
  { state: 'Gujarat', region: 'Rajkot / Anand', topCrop: 'Cotton / Groundnut / Citrus', riskLevel: 'Low', activeThreat: 'Normal Vigilance', weatherCondition: 'Dry & Sunny, 32°C' },
  { state: 'Andhra Pradesh', region: 'Guntur / Anantapur', topCrop: 'Chilli / Rice', riskLevel: 'High', activeThreat: 'Anthracnose & Blast', weatherCondition: 'High Moisture, 29°C' }
];
