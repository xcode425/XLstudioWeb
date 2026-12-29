export type WorkCategory = 'all' | 'brand' | 'print' | 'digital';

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  cardTitle: string;
  category: Exclude<WorkCategory, 'all'>;
  scope: string;
  deliverables: string;
  location: string;
  year: string;
  summary: string;
  p1: string;
  p2: string;
  heroImage: string;
  heroAlt: string;
  gallery: GalleryImage[];
  nextId: string;
  nextTitle: string;
}

export interface ProductionGalleryItem {
  id: string;
  kind: 'image' | 'motion';
  indexLabel: string;
  title: string;
  year: string;
  src?: string;
  alt?: string;
  aspectClass: string;
  desktopClass: string;
  zBase: number;
  motionId?: 1 | 2;
}

export const ASSETS = {
  monolithTea: '/src/assets/images/work_monolith_tea_1798513982498.jpg',
  voidMonograph: '/src/assets/images/work_void_monograph_1798513981705.jpg',
  kineticCampaign: '/src/assets/images/work_kinetic_campaign_1798513982104.jpg',
  soundMuseum: '/src/assets/images/work_sound_museum_1798513983431.jpg',
  spatialPlinth: '/src/assets/images/prod_spatial_plinth_1798513984237.jpg',
  anodizedObjects: '/src/assets/images/prod_anodized_objects_1798513984117.jpg',
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'monolith-tea',
    title: 'MONOLITH TEA',
    cardTitle: 'MONOLITH TEA — Brand Identity System',
    category: 'brand',
    scope: 'Brand identity',
    deliverables: 'Packaging System',
    location: 'Shanghai',
    year: '2026',
    summary:
      'Complete monochrome packaging and visual identity system for Monolith Tea House, a contemporary tea and object house in Shanghai.',
    p1: 'Rather than relying on ornate botanical illustration, the identity strips tea packaging down to architectural proportion and surface contrast. Uncoated charcoal board meets raw cotton inserts, allowing light and shadow to reveal the blind-debossed wordmark.',
    p2: 'Every secondary label follows a strict typographic grid, pairing harvest elevation, roast profile, and batch numbers in tabular numerals so all twelve SKUs read as a unified archival collection.',
    heroImage: ASSETS.monolithTea,
    heroAlt: 'MONOLITH TEA — Brand Identity System',
    gallery: [
      {
        src: ASSETS.anodizedObjects,
        alt: 'MONOLITH TEA — Anodized Aluminum & Paper Swatch Study',
        caption: '01 / Material & Swatch Archive',
      },
      {
        src: ASSETS.spatialPlinth,
        alt: 'MONOLITH TEA — Spatial Display & Object Study',
        caption: '02 / Monolithic Display Plinths',
      },
      {
        src: ASSETS.monolithTea,
        alt: 'MONOLITH TEA — Matte Black Canister & Cotton Seal',
        caption: '03 / Blind-Debossed Canister Series',
        objectPosition: 'center 35%',
      },
      {
        src: ASSETS.voidMonograph,
        alt: 'MONOLITH TEA — Brand Manual & Grid Documentation',
        caption: '04 / Identity System Manual',
      },
    ],
    nextId: 'void-monograph',
    nextTitle: 'VOID MONOGRAPH',
  },
  {
    id: 'void-monograph',
    title: 'VOID MONOGRAPH',
    cardTitle: 'VOID MONOGRAPH — Architecture Biennale',
    category: 'print',
    scope: 'Art Direction',
    deliverables: 'Wayfinding & Editorial',
    location: 'Shenzhen',
    year: '2025',
    summary:
      'Exhibition visual direction, spatial wayfinding, and a 240-page bilingual exhibition catalogue for the Shenzhen Architecture Biennale.',
    p1: 'Designed as an architectural object in its own right, the monograph balances exposed Smyth-sewn signatures with dense technical drawings printed on uncoated Munken stock.',
    p2: 'Wayfinding monoliths across the concrete pavilion mirror the book’s margin ratios, creating seamless continuity between print typography and physical space.',
    heroImage: ASSETS.voidMonograph,
    heroAlt: 'VOID MONOGRAPH — Architecture Biennale',
    gallery: [
      {
        src: ASSETS.spatialPlinth,
        alt: 'VOID MONOGRAPH — Concrete Pavilion Scale Study',
        caption: '01 / Pavilion Proportion Model',
      },
      {
        src: ASSETS.soundMuseum,
        alt: 'VOID MONOGRAPH — Exhibition Wall Sequence',
        caption: '02 / Concrete Atrium Sequence',
      },
      {
        src: ASSETS.anodizedObjects,
        alt: 'VOID MONOGRAPH — Binding Cloth & Paper Stock',
        caption: '03 / Binding Cloth & Stock Tests',
      },
      {
        src: ASSETS.monolithTea,
        alt: 'VOID MONOGRAPH — Slipcase & Archival Housing',
        caption: '04 / Collector Slipcase Study',
      },
    ],
    nextId: 'brutal-campaign',
    nextTitle: 'KINETIC',
  },
  {
    id: 'brutal-campaign',
    title: 'KINETIC',
    cardTitle: 'KINETIC — Urban Outdoor Campaign',
    category: 'digital',
    scope: 'Creative Direction',
    deliverables: 'Outdoor & Motion KV',
    location: 'Tokyo',
    year: '2025',
    summary:
      'High-contrast monochrome outdoor campaign across dense urban intersections, pairing silver-gelatin photography with bold typographic hierarchy.',
    p1: 'Shot on medium-format silver-gelatin film, the campaign cuts through saturated city signage by committing exclusively to stark black-and-white contrast and oversized Swiss typography.',
    p2: 'Motion adaptations run across Shibuya and Shinjuku LED facades at synchronized 60fps intervals, turning structural transit corridors into a kinetic gallery.',
    heroImage: ASSETS.kineticCampaign,
    heroAlt: 'KINETIC — Urban Outdoor Campaign',
    gallery: [
      {
        src: ASSETS.soundMuseum,
        alt: 'KINETIC — Exhibition Projection Reference',
        caption: '01 / Frame Rhythm Installation',
      },
      {
        src: ASSETS.anodizedObjects,
        alt: 'KINETIC — Brushed Steel Display Hardware',
        caption: '02 / Steel Framing Hardware',
      },
      {
        src: ASSETS.spatialPlinth,
        alt: 'KINETIC — Urban Plinth Lighting Study',
        caption: '03 / Structural Lighting Study',
      },
      {
        src: ASSETS.kineticCampaign,
        alt: 'KINETIC — Transit Plaza Night Exposure',
        caption: '04 / Transit Corridor Monolith',
        objectPosition: 'right center',
      },
    ],
    nextId: 'atelier-posters',
    nextTitle: 'SOUND MUSEUM',
  },
  {
    id: 'atelier-posters',
    title: 'SOUND MUSEUM',
    cardTitle: 'SOUND MUSEUM — Annual Visual System',
    category: 'print',
    scope: 'Visual Identity',
    deliverables: 'Poster Series',
    location: 'Beijing',
    year: '2024',
    summary:
      'Annual graphic identity for an independent sound art museum, unifying six seasonal exhibitions through geometric acoustic abstraction.',
    p1: 'Each exhibition’s acoustic frequency signature is translated into a strict black-and-white geometric composition, hand-pulled in two-pass matte ink on archival rag paper.',
    p2: 'Together, the six posters form a continuous horizontal score across the museum’s concrete atrium wall.',
    heroImage: ASSETS.soundMuseum,
    heroAlt: 'SOUND MUSEUM — Annual Visual System',
    gallery: [
      {
        src: ASSETS.voidMonograph,
        alt: 'SOUND MUSEUM — Seasonal Programme Spread',
        caption: '01 / Programme Catalogue Spread',
      },
      {
        src: ASSETS.spatialPlinth,
        alt: 'SOUND MUSEUM — Acoustic Chamber Plinth Study',
        caption: '02 / Acoustic Chamber Massing',
      },
      {
        src: ASSETS.anodizedObjects,
        alt: 'SOUND MUSEUM — Silkscreen Rag Paper Samples',
        caption: '03 / Rag Paper & Ink Proofs',
      },
      {
        src: ASSETS.kineticCampaign,
        alt: 'SOUND MUSEUM — Exterior Architectural Context',
        caption: '04 / Exterior Night Signage',
      },
    ],
    nextId: 'monolith-tea',
    nextTitle: 'MONOLITH TEA',
  },
];

export const PRODUCTION_ITEMS: ProductionGalleryItem[] = [
  {
    id: 'prod-1',
    kind: 'image',
    indexLabel: '01 / Spatial Plinth Study',
    title: 'Spatial Plinth Study — Monochrome Concrete',
    year: '2026',
    src: ASSETS.spatialPlinth,
    alt: 'Spatial Plinth Study — Monochrome Concrete',
    aspectClass: 'aspect-[3/4]',
    desktopClass: 'sm:left-[30px] sm:top-[20px] sm:w-[29%]',
    zBase: 10,
  },
  {
    id: 'prod-motion-1',
    kind: 'motion',
    indexLabel: 'MOTION 01 — KINETIC GRID',
    title: 'MOTION 01 — KINETIC GRID',
    year: '2026',
    aspectClass: 'aspect-[16/10]',
    desktopClass: 'sm:right-[48px] sm:top-[110px] sm:w-[39%]',
    zBase: 20,
    motionId: 1,
  },
  {
    id: 'prod-2',
    kind: 'image',
    indexLabel: '02 / Tactile Paper System',
    title: 'Monolith Paper & Packaging Prototype',
    year: '2026',
    src: ASSETS.monolithTea,
    alt: 'Monolith Paper & Packaging Prototype',
    aspectClass: 'aspect-[4/3]',
    desktopClass: 'sm:left-[36%] sm:top-[470px] sm:w-[28%]',
    zBase: 30,
  },
  {
    id: 'prod-3',
    kind: 'image',
    indexLabel: '03 / Anodized Object Series',
    title: 'Anodized Aluminum Objects & Swatches',
    year: '2025',
    src: ASSETS.anodizedObjects,
    alt: 'Anodized Aluminum Objects & Swatches',
    aspectClass: 'aspect-[4/3]',
    desktopClass: 'sm:left-[44px] sm:top-[820px] sm:w-[33%]',
    zBase: 20,
  },
  {
    id: 'prod-motion-2',
    kind: 'motion',
    indexLabel: 'MOTION 02 — ACOUSTIC WAVE',
    title: 'MOTION 02 — ACOUSTIC WAVE',
    year: '2025',
    aspectClass: 'aspect-square',
    desktopClass: 'sm:right-[30px] sm:top-[760px] sm:w-[26%]',
    zBase: 10,
    motionId: 2,
  },
  {
    id: 'prod-4',
    kind: 'image',
    indexLabel: '04 / Void Monograph Edition',
    title: 'Void Monograph Spread',
    year: '2025',
    src: ASSETS.voidMonograph,
    alt: 'Void Monograph Spread',
    aspectClass: 'aspect-[16/9]',
    desktopClass: 'sm:left-[18%] sm:top-[1260px] sm:w-[44%]',
    zBase: 20,
  },
  {
    id: 'prod-5',
    kind: 'image',
    indexLabel: '05 / Silkscreen Archive',
    title: 'Sound Museum Silkscreen Series',
    year: '2024',
    src: ASSETS.soundMuseum,
    alt: 'Sound Museum Silkscreen Series',
    aspectClass: 'aspect-[4/3]',
    desktopClass: 'sm:right-[48px] sm:top-[1360px] sm:w-[26%]',
    zBase: 30,
  },
];

export const STUDIO_EMAIL = 'hi@xlstudio.design';
