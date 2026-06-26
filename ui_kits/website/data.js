/* Fraser Burrard Grouting — shared content for the website UI kit */
window.FBG = window.FBG || {};

window.FBG.services = [
  {
    icon: 'waves',
    name: 'Sewer & Storm Mains',
    blurb: 'Chemical grout injection seals infiltration at joints, laterals, and cracks in live mains — no excavation, minimal flow disruption.',
    tags: ['Trenchless', 'Live-flow'],
  },
  {
    icon: 'building-2',
    name: 'Foundation Waterproofing',
    blurb: 'Negative-side polyurethane injection stops active leaks through cracks and cold joints in below-grade walls and slabs.',
    tags: ['Below-grade', 'PU resin'],
  },
  {
    icon: 'arrow-down-to-line',
    name: 'Sumps & Elevator Pits',
    blurb: 'Permanent water cut-off for pits, mechanical rooms, and reservoirs where standing water threatens equipment.',
    tags: ['Acrylate', 'Sealing'],
  },
  {
    icon: 'circle-dot',
    name: 'Manhole & Chamber Rehab',
    blurb: 'Seal leaking structures, benches, and pipe penetrations to restore watertight integrity and stop I&I.',
    tags: ['Rehab', 'I&I control'],
  },
  {
    icon: 'git-merge',
    name: 'Pipe Joint & Lateral Sealing',
    blurb: 'Test-and-seal joint grouting for pressurized and gravity pipe, with CCTV verification on every pass.',
    tags: ['CCTV-verified'],
  },
  {
    icon: 'layers',
    name: 'Curtain & Permeation Grouting',
    blurb: 'Soil stabilization and water cut-off curtains injected behind structures and around penetrations.',
    tags: ['Geotechnical'],
  },
  {
    icon: 'anchor',
    name: 'Marine & Underwater Grouting',
    blurb: 'Backed by Fraser Burrard\u2019s commercial dive teams \u2014 sealing seawalls, intakes, outfalls, and submerged structures from the waterline down.',
    tags: ['Dive-supported', 'Waterfront'],
  },
];

window.FBG.audiences = [
  'Municipal Public Works',
  'City Engineers',
  'Property Managers',
  'Strata Councils',
  'Civil GCs',
  'Site Superintendents',
];

/* Real Fraser Burrard Grouting project photography (compressed to web-ready WebP). */
window.FBG.img = {
  hero: '../../assets/photos/hero-crack-injection.webp',   // wall crack injection, action
  equipment: '../../assets/photos/equipment-cart.webp',    // Graco pump rig + containment
  wall: '../../assets/photos/wall-injection.webp',         // scaffold wall injection
  floor: '../../assets/photos/floor-injection.webp',       // parkade floor / slab injection
  marineDiver: '../../assets/photos/marine-diver.webp',    // diver suiting up, night marine job
  marineWeld: '../../assets/photos/marine-welding.webp',   // waterfront steel welding over river
  foam: '../../assets/photos/foam-injection.webp',         // PU foam curing through shoring
  vault: '../../assets/photos/vault-injection.webp',       // interior vault ceiling/wall injection
};
