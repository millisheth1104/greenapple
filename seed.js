'use strict';
// Initial content, taken from the live landing page. Used once to create data/db.json.
const P = (id, name, category, description, featured) => ({
  id, name, category, description, image: `img/${id}.webp`, featured, published: true
});

module.exports = () => ({
  users: [],
  activity: [],
  enquiries: [],
  products: [
    P('vito', 'Vito', 'HPL', 'Durable 8×4 ft engineered HPL surfaces (3–15 mm).', true),
    P('vita', 'Vita', 'Ultra-slim tiles', 'Lightweight 4×2 ft ultra-slim tiles (3–5 mm).', false),
    P('vero', 'Vero', 'WPC', 'Durable, low-maintenance WPC planks built for outdoors.', true),
    P('uv', 'UV Boards', 'Fibre cement', 'Realistic wood-finish 8×4 ft fibre cement ceilings (6 mm).', false),
    P('stone', 'Stone Boards', 'Dry cladding', 'Featherlight 4 mm stone-resin dry cladding (4×2, 8×4 ft).', true),
    P('colorant', 'Colorant Boards', 'Exterior cladding', 'Through-coloured 9 mm exterior cladding panels (8×4 ft).', false),
    P('aero', 'Aero', 'Soffit', 'Lightweight PVC soffit panels built to last (10 ft).', true),
    P('armor', 'Armor', 'Parking tiles', 'Impact-resistant parking tiles engineered at 9 and 15 mm.', false),
    P('tessora', 'Tessora', 'Pool tiles', 'Architectural swimming pool tiles.', false),
    P('nexclad', 'Nex Clad', 'Facade system', 'Engineered 12 mm and 15 mm facade system tiles (4×2 ft).', true),
    P('thinclad', 'Thin Clad', 'Natural marble', 'Lightweight natural marble reinforced with honeycomb backing.', false),
    P('nardo', 'Nardo Quartz', 'FRP panels', 'Customisable perforated FRP panels for exterior facades.', false),
    P('ecostone', 'Eco Stone', 'Concrete stone', 'Precision-moulded concrete stone blocks curated for seamless wall cladding.', false),
    P('flexiclay', 'Flexi Clay', 'Clay panels', 'Bendable architectural clay panels (4×2 to 10×4 ft).', false),
    P('flexistone', 'Flexi Stone', 'Resin-backed stone', 'Ultra-thin 2.5 mm resin-backed natural stone (4×2, 8×4 ft).', true),
    P('corton', 'Corton Steel', 'Facade panels', 'European-inspired weathered-rust 8×4 ft facade panels.', false),
    P('claybond', 'Clay Bond', 'Adhesive', 'Engineered powder and liquid adhesive system for tiles and Flexi Clay.', false),
    P('ironbond', 'Iron Bond', 'Adhesive', 'High-strength hybrid PU adhesive for universal surface bonding.', false)
  ],
  projects: [
    ['Deltin Casino', 'Goa'], ['Lodha NCP', 'Mumbai'], ['Palladium Mall', 'Lower Parel'], ['Runwal', 'Mumbai'],
    ['Piramal', 'Mahalaxmi'], ['Della Resorts', 'Lonavala'], ['Palais Royal', 'Worli'], ['CJ House', 'Worli'],
    ['Rustom Jee', 'Prabhadevi'], ['Waterfront Tower', 'Colaba'], ['Radisson', 'Goa'], ['Prime Focus', 'Goregaon'],
    ['Tamora Hotel', 'Coimbatore'], ['Marriott Resort', 'Mahabaleshwar']
  ].map((p, i) => ({ id: 'p' + (i + 1), name: p[0], location: p[1], published: true })),
  testimonials: [
    { id: 't-jayendra', name: 'Ar. Jayendra Patel', role: 'Principal Architect', firm: 'Specious Designs Architects Pvt Ltd', photo: 'img/client-jayendra.webp', quote: 'Greenapple has been our trusted partner for innovative, affordable and eco-friendly solutions, consistently delivering quality products and exceptional service.', published: true },
    { id: 't-saurabh', name: 'Ar. Saurabh Chatterjee', role: 'Principal Architect', firm: 'Skyline Architects', photo: 'img/client-saurabh.webp', quote: 'Greenapple offers versatile cladding solutions, innovative design possibilities, and excellent value with easy maintenance.', published: true },
    { id: 't-sunil', name: 'Ar. Sunil Gambhani', role: 'Principal Architect', firm: 'Drishti Architects and Interior Designers', photo: 'img/client-sunil.webp', quote: 'Greenapple offers a versatile range of boards, backed by a capable team that ensures creative possibilities and efficient execution.', published: true },
    { id: 't-vivek', name: 'Ar. Vivek Bhole', role: 'Principal Architect', firm: 'Neo Modern Architects', photo: 'img/client-vivek.webp', quote: "Greenapple's extensive product range, material versatility, and expert guidance make it an ideal partner for innovative and sustainable architectural projects.", published: true }
  ],
  stats: [
    { key: 'projects', label: 'Projects delivered', value: 2000, suffix: '+' },
    { key: 'countries', label: 'Countries', value: 15, suffix: '+' },
    { key: 'categories', label: 'Product categories', value: 18, suffix: '' },
    { key: 'patents', label: 'Patents', value: 18, suffix: '+' },
    { key: 'clients', label: 'Clients', value: 500, suffix: '+' },
    { key: 'team', label: 'Production team', value: 650, suffix: '+' }
  ],
  copy: {
    note: 'Architectural surfaces · since 2010',
    intro: 'Lightweight, durable architectural surfaces — engineered in our own factories and delivered across 2,000+ projects.',
    card1: '18 product categories, 18+ patents, every product tested at NIBL Laboratories.',
    card2: 'Morbi, Jaipur, Gurgaon, Nashik and Ahmedabad — 6,95,000+ sq.ft.',
    card3: 'Wet cladding and ceiling systems fitted by our own technical team.',
    vision: 'To redefine architectural surfaces across India and beyond with innovation, timeless aesthetics and engineered durability.',
    mission: 'To empower architects, designers and builders with lightweight surfaces and precision bonding systems.',
    values: 'Ethical integrity, safety and precision, with a steady commitment to innovation, quality and reliability.',
    projects: 'Hotels, resorts, malls and towers across Mumbai, Goa and beyond.',
    about_lead: 'Greenapple Limited designs and manufactures lightweight, durable architectural surfaces for façades, ceilings and floors. Founded in Mumbai, 2010.',
    story1: 'Greenapple was founded by Mr. Pranav Sanghvi and Mrs. Jeenal Sanghvi with one aim: give architects and builders surfaces that are lighter, more durable and easier to install than the materials they replaced.',
    story2: 'Today we manufacture in five of our own factories, covering 6,95,000+ sq.ft. Every product is tested at NIBL Laboratories, and our own technical team fits wet cladding and overhead ceiling systems.',
    leaders: 'Greenapple was founded in 2010 by Pranav and Jeenal Sanghvi, who still lead the company today.'
  },
  seo: {
    home: { title: 'Greenapple Limited — Architectural Surfaces', description: 'Lightweight, durable architectural surfaces — HPL, WPC, fibre cement, stone resin and bonding systems — engineered in five factories across India.' },
    about: { title: 'About Us — Greenapple Limited', description: 'Greenapple Limited, founded in 2010 in Mumbai, engineers lightweight, durable architectural surfaces in five factories across India.' }
  },
  theme: { lime: '#A8CF45', forest: '#185743', deep: '#0F2A21', paper: '#F3F1EA', panel: '#FBFAF7', ink: '#111A15', mute: '#5C655F' },
  pageUpdated: {},
  settings: {
    email: 'info@greenapple.ltd',
    phone: '+91 98200 80763',
    instagram: '@greenapple.ltd',
    corporate: 'A-164, 1st level, Antophill Warehousing Complex, Next to Vidyalankar College, Wadala, Mumbai 400037',
    display: 'A-140/141, 1st level, Antophill Warehousing Complex, Next to Vidyalankar College, Wadala, Mumbai 400037'
  }
});
