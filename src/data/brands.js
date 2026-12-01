export const partnerBrands = [
  { name: 'Mobil', id: 'mobil', logo: '/assets/Mobil-logo.png', alt: 'Mobil Lubricants' },
  { name: 'IPOL', id: 'ipol', logo: '/assets/ipol-Logo.png', alt: 'IPOL Lubricants' },
  { name: 'Volta', id: 'volta', logo: '/assets/logo-01.png', alt: 'Volta Batteries' },
  { name: 'Eastman', id: 'eastman', logo: '/assets/Eastman Logo.png', alt: 'Eastman Batteries' },
];

export const showcaseBrands = [
  {
    id: 'mobil',
    name: 'Mobil',
    fullName: 'Mobil Lubricants',
    logo: '/assets/Mobil-logo.png',
    category: 'Lubricants',
    heroImage: '/assets/road-scene.webp',
    short: 'Synthetic and conventional lubricants for automotive and industrial applications.',
    about:
      'Mobil is a global leader in lubricant technology, engineered for performance under the most demanding conditions. Reliance Trade International brings the full Mobil range to Nepal — from passenger car synthetics to heavy-duty fleet and industrial lubricants.',
    segments: ['Automotive', 'Commercial fleet', 'Industrial', 'Aviation'],
    productLines: [
      { name: 'Mobil 1', detail: 'Full-synthetic motor oils for passenger cars and performance engines.' },
      { name: 'Mobil Super', detail: 'Conventional and semi-synthetic oils for everyday driving.' },
      { name: 'Mobil Delvac', detail: 'Heavy-duty diesel engine oils for fleets and commercial transport.' },
      { name: 'Mobil Industrial', detail: 'Hydraulic, gear, compressor and circulating oils for plant machinery.' },
    ],
    target: '#/brands/mobil',
  },
  {
    id: 'ipol',
    name: 'IPOL',
    fullName: 'IPOL Lubricants',
    logo: '/assets/ipol-Logo.png',
    category: 'Lubricants',
    heroImage: '/assets/gear-scene.webp',
    short: 'Lubricants designed for diverse industrial and automotive requirements.',
    about:
      'IPOL formulations are developed for the operating realities of Nepali workshops, fleets and factories — reliable protection across temperature swings, dust and varied fuel quality, backed by local technical support from the RTI team.',
    segments: ['Automotive', 'Industrial', 'Marine', 'Specialty'],
    productLines: [
      { name: 'IPOL Automotive', detail: 'Engine oils and greases for cars, bikes and light commercial vehicles.' },
      { name: 'IPOL Industrial', detail: 'Gear oils, hydraulic fluids and metalworking fluids for plant and machinery.' },
      { name: 'IPOL Greases', detail: 'Lithium and complex greases for bearings, chassis and heavy equipment.' },
      { name: 'IPOL Specialty', detail: 'Custom blends for niche applications on request.' },
    ],
    target: '#/brands/ipol',
  },
  {
    id: 'eastman',
    name: 'Eastman',
    fullName: 'Eastman Batteries',
    logo: '/assets/Eastman Logo.png',
    category: 'Energy solutions',
    heroImage: '/assets/cells-scene.webp',
    short: 'Battery technology and power-backup solutions for residential and commercial applications.',
    about:
      'Eastman batteries deliver dependable power backup for homes, offices and industrial sites across Nepal. The range covers inverter batteries, tubular batteries and SMF VRLA units, supported by RTI’s service and warranty network.',
    segments: ['Residential', 'Commercial', 'Industrial', 'Telecom'],
    productLines: [
      { name: 'Eastman Inverter', detail: 'Tubular batteries for home inverters and long backup.' },
      { name: 'Eastman SMF', detail: 'Maintenance-free VRLA batteries for UPS and telecom racks.' },
      { name: 'Eastman Tubular', detail: 'High-cycle tubular plates for frequent power cuts.' },
      { name: 'Eastman Solar', detail: 'Deep-cycle batteries for solar and off-grid installations.' },
    ],
    target: '#/brands/eastman',
  },
  {
    id: 'volta',
    name: 'Volta',
    fullName: 'Volta Batteries',
    logo: '/assets/logo-01.png',
    category: 'Automotive batteries',
    heroImage: '/assets/home-scene.webp',
    short: 'Automotive battery solutions for reliable performance.',
    about:
      'Volta automotive batteries are built for Nepal’s roads — strong cold-crank performance, vibration resistance and long service life for cars, bikes, commercial vehicles and tractors, with nationwide replacement support.',
    segments: ['Passenger cars', 'Two-wheelers', 'Commercial vehicles', 'Tractors'],
    productLines: [
      { name: 'Volta Car', detail: 'MF batteries for petrol and diesel passenger vehicles.' },
      { name: 'Volta Bike', detail: 'Compact high-crank batteries for motorcycles and scooters.' },
      { name: 'Volta Commercial', detail: 'Heavy-plate batteries for trucks, buses and jeeps.' },
      { name: 'Volta Tractor', detail: 'Deep-charge batteries for farm and construction equipment.' },
    ],
    target: '#/brands/volta',
  },
];
