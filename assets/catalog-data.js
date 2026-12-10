/**
 * Shivay Decor — Architectural Surfaces & Hardware Catalog + Trade Journal Data
 * Shared across all pages for dynamic product detail inspection, BOQ quote tray, and journal reading.
 */
window.SHIVAY_DATA = {
  company: {
    name: "shivay DECOR",
    tagline: "Tragad Road · Ahmedabad",
    address: "Nr. Basil The Other Side Cafe, Opp. Dwarkesh Opulence, Nr. Nayra Petrol Pump, Tragad Road, Ahmedabad, Gujarat 382470",
    hours: "Mon – Sat · 9:30 AM – 8:00 PM",
    partners: [
      { name: "Vikas Patoliya", role: "Co-Founder · Laminates & Plywood", phoneDisplay: "+91 97242 29343", phoneRaw: "919724229343", shortPhone: "97242 29343" },
      { name: "Kuldip Patoliya", role: "Co-Founder · Veneers & Hardware", phoneDisplay: "+91 76001 30039", phoneRaw: "917600130039", shortPhone: "76001 30039" }
    ]
  },

  products: [
    {
      id: "sd-hpl-100",
      sku: "SD-HPL-100",
      category: "laminates",
      categoryLabel: "Surfaces & Panels",
      quoteCategory: "Laminates (0.8mm / 1.0mm HPL)",
      title: "Architectural HPL Laminates (1.0mm Matte)",
      shortTitle: "1.0mm Matte HPL Laminates",
      specBadge: "0.8mm & 1.0mm HPL · 8ft × 4ft",
      moq: "10+ Sheets (Mix & Match)",
      moqShort: "MOQ: 10 Sheets",
      unitLabel: "Sheets",
      defaultQty: 25,
      dimensions: "8ft × 4ft (2440 × 1220mm)",
      thickness: "0.8mm · 1.0mm · 1.25mm",
      image: "cat-laminates.jpg",
      summary: "High-pressure decorative laminates engineered for wardrobes, modular kitchens, office partitions, and commercial wall cladding. Available in full 8ft × 4ft sheets at direct wholesale rates.",
      swatches: [
        { name: "Terracotta Suede Matte", sku: "SD-1042-MT", texture: "Zero-gloss anti-fingerprint suede finish", color: "#9B362E" },
        { name: "Smoked Teak Grain", sku: "SD-1088-WG", texture: "Synchronized deep woodgrain texture", color: "#42240D" },
        { name: "Burnished Copper Oak", sku: "SD-1104-CO", texture: "Warm fluted architectural oak finish", color: "#914C18" },
        { name: "Deep Showroom Teal", sku: "SD-1129-ST", texture: "Silk-touch solid architectural laminate", color: "#003236" }
      ],
      specs: [
        ["Standard Compliance", "IS 2046 / EN 438 High-Pressure Decorative Laminate"],
        ["Recommended Backing", "18mm BWP Marine Plywood, MR Blockboard, or HDHMR Board"],
        ["Surface Durability", "Scratch-resistant, heat-tolerant to 180°C, stain & moisture resistant"],
        ["Matching Accessories", "Color-matched 0.8mm & 2.0mm PVC edge banding rolls stocked in-house"]
      ]
    },
    {
      id: "sd-hpl-080",
      sku: "SD-HPL-080",
      category: "laminates",
      categoryLabel: "Surfaces & Panels",
      quoteCategory: "Laminates (0.8mm / 1.0mm HPL)",
      title: "0.8mm Wardrobe Liner Laminates",
      shortTitle: "0.8mm Wardrobe Liners",
      specBadge: "0.8mm Liner · 8ft × 4ft",
      moq: "15+ Sheets (Mix & Match)",
      moqShort: "MOQ: 15 Sheets",
      unitLabel: "Sheets",
      defaultQty: 30,
      dimensions: "8ft × 4ft (2440 × 1220mm)",
      thickness: "0.8mm Calibrated",
      image: "cat-laminates.jpg",
      summary: "Crisp linen, frost white, and light oak interior carcass sheets formulated to balance 1.0mm exterior shutter laminates and prevent wardrobe warping.",
      swatches: [
        { name: "Warm Alabaster Linen", sku: "SD-0812-LN", texture: "Woven textile micro-texture", color: "#EAE1DC" },
        { name: "Natural Ash Liner", sku: "SD-0824-AS", texture: "Soft satin light woodgrain", color: "#C8A98E" },
        { name: "Sandstone Matte", sku: "SD-0839-SM", texture: "Smooth wipeable interior matte", color: "#B8A89E" },
        { name: "Teak Carcass Grain", sku: "SD-0851-TK", texture: "Classic warm teak liner finish", color: "#763802" }
      ],
      specs: [
        ["Standard Compliance", "IS 2046 Interior Grade Decorative Laminate"],
        ["Recommended Use", "Wardrobe interiors, drawer boxes, kitchen carcass & lofts"],
        ["Surface Finish", "Smooth wipeable matte, woven fabric, and subtle woodgrains"],
        ["Moisture Performance", "Non-porous hygienic face resistant to household cleaners"]
      ]
    },
    {
      id: "sd-ven-401",
      sku: "SD-VEN-401",
      category: "veneers",
      categoryLabel: "Surfaces & Panels",
      quoteCategory: "Natural & Recon Veneers",
      title: "Natural Burma Teak Wood Veneers",
      shortTitle: "Natural Teak Veneer",
      specBadge: "3.5mm & 4.0mm · Book-Matched",
      moq: "5+ Sheets (Matched Flitch Lot)",
      moqShort: "MOQ: 5 Sheets",
      unitLabel: "Sheets",
      defaultQty: 12,
      dimensions: "8ft × 4ft (2440 × 1220mm)",
      thickness: "3.5mm · 4.0mm MDF / Gurjan Backed",
      image: "cat-veneers.jpg",
      summary: "Hand-selected Burma teak, quarter-cut and crown-cut natural veneers sequenced in matched flitch lots for living room feature walls, main doors, and executive paneling.",
      swatches: [
        { name: "Royal Burma Teak Crown", sku: "SD-401-BT", texture: "Rich golden-brown natural crown grain", color: "#6D3B16" },
        { name: "Quarter-Cut Straight Teak", sku: "SD-409-QT", texture: "Linear architectural teak grain", color: "#5C3A21" },
        { name: "Smoked Burma Teak", sku: "SD-418-ST", texture: "Fumed dark chocolate teak tone", color: "#342115" },
        { name: "Natural Rustic Sap Teak", sku: "SD-425-RS", texture: "Organic cathedral figure with tonal depth", color: "#914C18" }
      ],
      specs: [
        ["Veneer Cut & Matching", "Sequential book-matched flitch lots inspected at showroom"],
        ["Base Core", "Seasoned Gurjan / hardwood ply backing for zero bubbling"],
        ["Polish Compatibility", "Ready for matte PU, open-pore melamine, or natural oil finish"],
        ["Ideal Applications", "Main entrance doors, double-height foyers, TV walls & ceilings"]
      ]
    },
    {
      id: "sd-ven-352",
      sku: "SD-VEN-352",
      category: "veneers",
      categoryLabel: "Surfaces & Panels",
      quoteCategory: "Natural & Recon Veneers",
      title: "Smoked Walnut & Architectural Oak Veneers",
      shortTitle: "Smoked Walnut Veneer",
      specBadge: "3.5mm · Natural & Recon",
      moq: "5+ Sheets",
      moqShort: "MOQ: 5 Sheets",
      unitLabel: "Sheets",
      defaultQty: 10,
      dimensions: "8ft × 4ft (2440 × 1220mm)",
      thickness: "3.5mm Standard Architectural",
      image: "cat-veneers.jpg",
      summary: "Consistent grain American walnut, fumed oak, and engineered architectural recon veneers curated for modern minimalist residences and hospitality suites.",
      swatches: [
        { name: "American Smoked Walnut", sku: "SD-352-SW", texture: "Deep chocolate straight architectural grain", color: "#42240D" },
        { name: "Nordic White Oak", sku: "SD-358-WO", texture: "Pale rift-cut matte oak veneer", color: "#C9B7A2" },
        { name: "Charred Ash Recon", sku: "SD-364-CA", texture: "Uniform dark charcoal wood texture", color: "#2D2826" },
        { name: "Warm Amber Chestnut", sku: "SD-371-AC", texture: "Medium warm brown linear grain", color: "#82451A" }
      ],
      specs: [
        ["Grain Consistency", "Zero knot-variation recon & hand-graded natural lots available"],
        ["Sheet Size", "Standard 8ft × 4ft; 10ft × 4ft custom height orders available"],
        ["Sanding Grade", "180-grit pre-sanded ready for site PU coating"],
        ["Adhesive Pairing", "Compatible with D3/D4 PVA & contact adhesives"]
      ]
    },
    {
      id: "sd-chr-950",
      sku: "SD-CHR-950",
      category: "charcoal",
      categoryLabel: "Surfaces & Panels",
      quoteCategory: "Charcoal Panels & Louvers",
      title: "Fluted Charcoal & WPC Wall Louvers",
      shortTitle: "Fluted Charcoal Louvers",
      specBadge: "9.5ft × 122mm · Waterproof",
      moq: "12+ Panels",
      moqShort: "MOQ: 12 Panels",
      unitLabel: "Panels",
      defaultQty: 24,
      dimensions: "9.5ft × 122mm / 150mm",
      thickness: "12mm – 24mm Ribbed Profile",
      image: "cat-charcoal.jpg",
      summary: "Termite-proof, moisture-resistant ribbed charcoal and polymer louver panels engineered for TV units, bedroom headboards, foyers, and commercial ceilings.",
      swatches: [
        { name: "Matte Charcoal Black", sku: "SD-950-CB", texture: "Velvet matte deep charcoal flute", color: "#1F1B18" },
        { name: "Brushed Bronze Rib", sku: "SD-954-BZ", texture: "Metallic anodized bronze-black louver", color: "#763802" },
        { name: "Teak Woodgrain WPC", sku: "SD-961-TW", texture: "Warm timber-laminated waterproof rib", color: "#5C3A21" },
        { name: "Showroom Teal Rib", sku: "SD-968-TR", texture: "Architectural slate-teal matte flute", color: "#003236" }
      ],
      specs: [
        ["Material Core", "High-density polystyrene charcoal & extruded WPC polymer"],
        ["Moisture & Termite", "100% waterproof, termite-proof, and damp-wall safe"],
        ["Interlocking System", "Seamless tongue-and-groove concealed clip installation"],
        ["Profile Range", "40+ fluted, wave, slat, and metallic inlay profiles in stock"]
      ]
    },
    {
      id: "sd-ply-710",
      sku: "SD-PLY-710",
      category: "plywood",
      categoryLabel: "Plywood & Timber",
      quoteCategory: "BWP Plywood & Solid Timber",
      title: "IS:710 BWP Marine-Grade Calibrated Plywood",
      shortTitle: "IS:710 BWP Marine Plywood",
      specBadge: "6mm – 19mm · IS:710 & IS:303",
      moq: "10+ Boards (Bundle Pricing)",
      moqShort: "MOQ: 10 Boards",
      unitLabel: "Boards",
      defaultQty: 20,
      dimensions: "8ft × 4ft (2440 × 1220mm)",
      thickness: "6mm · 9mm · 12mm · 16mm · 18mm · 19mm",
      image: "cat-plywood.jpg",
      summary: "Calibrated boiling-water-proof marine hardwood plywood, flush doors, and blockboards bonded with undiluted phenol formaldehyde resin for kitchens, vanities, and structural cabinetry.",
      swatches: [
        { name: "18mm Calibrated BWP", sku: "SD-710-18M", texture: "100% Gurjan/hardwood core, ±0.2mm tolerance", color: "#8C6239" },
        { name: "12mm BWP Partition", sku: "SD-710-12M", texture: "High-density backing & paneling ply", color: "#A07449" },
        { name: "19mm Heavy Blockboard", sku: "SD-303-19B", texture: "Seasoned pine/hardwood batten core for doors", color: "#B88B5D" },
        { name: "6mm & 9mm Backing Ply", sku: "SD-710-06M", texture: "Warp-free drawer base & ceiling ply", color: "#C9A174" }
      ],
      specs: [
        ["Standard Compliance", "IS:710 Boiling Water Proof (72-hr boiling test certified)"],
        ["Calibration", "Double-calibrated uniform thickness for CNC & modular edging"],
        ["Termite Protection", "Glue-line poisoned & vacuum-pressure treated core"],
        ["Available Grades", "IS:710 Marine BWP, IS:303 MR Commercial, & Flush Doors"]
      ]
    },
    {
      id: "sd-tmb-200",
      sku: "SD-TMB-200",
      category: "plywood",
      categoryLabel: "Plywood & Timber",
      quoteCategory: "BWP Plywood & Solid Timber",
      title: "Seasoned Solid Teakwood & Timber Sections",
      shortTitle: "Seasoned Solid Teak Wood",
      specBadge: "Custom Cut-to-Size · Kiln Dried",
      moq: "Order by Cubic Feet / Running Feet",
      moqShort: "Cut-to-Size",
      unitLabel: "Cu. Ft.",
      defaultQty: 15,
      dimensions: "Custom Door Frames & Battens",
      thickness: "Kiln-Seasoned (10–12% Moisture)",
      image: "cat-plywood.jpg",
      summary: "Kiln-dried Valsadi & African teakwood door frames (chaukhat), architectural beadings, louvers, and custom-milled solid timber sections for long-lasting joinery.",
      swatches: [
        { name: "Valsadi Sagwan (Teak)", sku: "SD-200-VS", texture: "Dense golden-brown indigenous teak", color: "#5C3A21" },
        { name: "Ghana / Sudan Teak", sku: "SD-204-GT", texture: "Uniform straight-grain frame timber", color: "#763802" },
        { name: "Teak Beadings & Patti", sku: "SD-209-BP", texture: "Precision-planed edge & moulding profiles", color: "#914C18" },
        { name: "Heavy Main Door Stiles", sku: "SD-215-MD", texture: "Zero-warp seasoned solid planks", color: "#42240D" }
      ],
      specs: [
        ["Moisture Content", "Kiln-seasoned to 10–12% for Ahmedabad climate stability"],
        ["Milling Services", "Planed, grooved, and custom-sized door frames on request"],
        ["Timber Origins", "Valsad Teak, Burma-grade profiles, & imported hardwoods"],
        ["Applications", "Chaukhat door frames, pergola rafters, stair treads & beadings"]
      ]
    },
    {
      id: "sd-res-600",
      sku: "SD-RES-600",
      category: "resin",
      categoryLabel: "Resin & Hardware",
      quoteCategory: "Epoxy Resin Table Slabs",
      title: "Live-Edge Seasoned Teak & Epoxy Resin Tables",
      shortTitle: "Epoxy Resin Table Slabs",
      specBadge: "Custom Slabs · 35mm–50mm",
      moq: "1+ Custom or Ready Slab",
      moqShort: "Ready & Custom",
      unitLabel: "Tables",
      defaultQty: 1,
      dimensions: "6ft to 10ft Dining & Boardroom",
      thickness: "35mm · 45mm · 50mm Cast Slab",
      image: "cat-resin.jpg",
      summary: "Handcrafted live-edge seasoned teak slabs poured with crystal-clear, smoky amber, or deep emerald UV-stable epoxy resin for luxury dining and conference rooms.",
      swatches: [
        { name: "Smoky Amber River", sku: "SD-600-SA", texture: "Translucent warm amber pour + natural teak", color: "#914C18" },
        { name: "Deep Emerald Lagoon", sku: "SD-605-EL", texture: "Showroom signature teal-green translucent resin", color: "#003236" },
        { name: "Crystal Water Clear", sku: "SD-611-CC", texture: "Glass-clear optical pour showing live edge", color: "#8CB6BB" },
        { name: "Obsidian Matte Smoke", sku: "SD-618-OM", texture: "Satin black-smoke metallic swirl inlay", color: "#1F1B18" }
      ],
      specs: [
        ["Resin Chemistry", "Zero-yellowing UV-stabilized deep-pour architectural epoxy"],
        ["Timber Preparation", "Kiln-dried single-slab teak treated against movement"],
        ["Topcoat Options", "High-gloss mirror buff or European matte hardwax oil"],
        ["Base Pairing", "Powder-coated architectural steel or solid teak pedestals"]
      ]
    },
    {
      id: "sd-hrd-304",
      sku: "SD-HRD-304",
      category: "hardware",
      categoryLabel: "Resin & Hardware",
      quoteCategory: "Architectural Hardware & Fittings",
      title: "SS 304 & Solid Brass Architectural Hardware",
      shortTitle: "Architectural Mortise Handles",
      specBadge: "SS 304 & Solid Brass",
      moq: "5+ Door Sets (Wholesale Box Rates)",
      moqShort: "MOQ: 5 Sets",
      unitLabel: "Sets",
      defaultQty: 12,
      dimensions: "150mm to 1200mm Pulls & Mortise",
      thickness: "Heavy-Duty 8mm Spindle / SS 304",
      image: "showroom-hardware-wall.jpg",
      summary: "Designer mortise lever handles, knurled brass main-door pulls, soft-close concealed hinges, and wardrobe profiles—displayed on our live interactive handle wall on Tragad Road.",
      swatches: [
        { name: "PVD Antique Brass", sku: "SD-304-AB", texture: "Knurled solid brass with PVD tarnish shield", color: "#914C18" },
        { name: "Matte Architectural Black", sku: "SD-308-MB", texture: "Powder-coated SS 304 textured black", color: "#1F1B18" },
        { name: "Brushed Copper Rose", sku: "SD-314-BC", texture: "Warm satin copper architectural finish", color: "#9B362E" },
        { name: "Satin Stainless 304", sku: "SD-320-SS", texture: "Grade-304 corrosion-proof brushed steel", color: "#82746C" }
      ],
      specs: [
        ["Metallurgy", "Marine-grade SS 304 & Forged Solid Brass bodies"],
        ["Lock Mechanism", "Heavy-duty silent brass latch mortise with pin cylinder"],
        ["Cycle Rating", "Tested to 200,000+ smooth spring-return cycles"],
        ["Complete Fittings", "Concealed 3D hinges, tandem boxes, tower bolts & stoppers"]
      ]
    }
  ],

  articles: [
    {
      id: "hpl-thickness-guide",
      category: "surfaces",
      categoryLabel: "Laminates & Veneers",
      readTime: "6 min read",
      title: "0.8mm vs 1.0mm HPL Laminates: Choosing the Right Sheet for Kitchens & Wardrobes",
      excerpt: "Why exterior shutters and high-traffic counters demand 1.0mm phenolic sheets while 0.8mm liners keep wardrobe interiors crisp and cost-effective.",
      author: "Vikas Patoliya",
      authorRole: "Showroom Partner, Tragad Road",
      image: "cat-laminates.jpg",
      relatedProductId: "sd-hpl-100",
      intro: "When specifying laminates for a residential project or commercial fit-out, the difference between a 0.8mm sheet and a 1.0mm sheet goes beyond price per sheet—it directly affects edge-chipping resistance, surface flatness over plywood, and long-term wear.",
      sections: [
        {
          heading: "1. Where 1.0mm HPL Laminates Are Essential",
          body: "Use 1.0mm high-pressure laminates on all exterior shutter faces, modular kitchen cabinets, study desks, and commercial reception counters. The thicker kraft-paper core absorbs daily impact, resists edge-delamination around handles, and hides minor undulations in the underlying 18mm BWP plywood."
        },
        {
          heading: "2. Where 0.8mm Laminates Make Practical Sense",
          body: "Inside wardrobe carcasses, drawer boxes, and loft interiors, 0.8mm liner or matte laminates provide a clean, wipeable surface while balancing the structural tension of the 1.0mm exterior face—preventing shutter warping over time."
        },
        {
          heading: "3. Pair With the Right Backing & Edge Banding",
          body: "Always bond exterior 1.0mm sheets onto calibrated IS:710 BWP marine plywood in kitchens and finish exposed edges with matching 2.0mm PVC edge banding for moisture protection."
        }
      ],
      comparisonTitle: "Quick Thickness Comparison (8ft × 4ft Sheet)",
      comparisonHeaders: ["Application", "0.8mm Sheet", "1.0mm Sheet"],
      comparisonRows: [
        ["Best Used For", "Wardrobe interiors & shelves", "Kitchen shutters & main doors"],
        ["Texture Depth", "Smooth matte & fabric", "Deep fluted, suede & stone"],
        ["Impact Resistance", "Light interior wear", "Heavy daily & commercial wear"]
      ]
    },
    {
      id: "book-matching-teak-veneer",
      category: "surfaces",
      categoryLabel: "Laminates & Veneers",
      readTime: "5 min read",
      title: "Book-Matching Natural Teak Veneer for Living Room Feature Walls",
      excerpt: "How to sequence flitch-cut veneer sheets so grain patterns mirror seamlessly across full-height paneling.",
      author: "Kuldip Patoliya",
      authorRole: "Co-Founder · Veneers & Hardware",
      image: "cat-veneers.jpg",
      relatedProductId: "sd-ven-401",
      intro: "Natural Burma teak veneer transforms a flat gypsum or plywood wall into an architectural focal point—but only if the carpenter and designer sequence the flitch sheets properly before pressing.",
      sections: [
        {
          heading: "1. Inspect Sequential Flitch Numbers at the Showroom",
          body: "When logs are sliced into veneer leaves, they are numbered consecutively in a flitch bundle. At our Tragad Road showroom, we pull consecutive sheets side-by-side so you can verify mirror symmetry before dispatch."
        },
        {
          heading: "2. Book-Match vs Slip-Match Layouts",
          body: "Book-matching flips every alternate sheet like opening a book, creating dramatic cathedral symmetry ideal for double-height foyers and TV walls. Slip-matching lays sheets in the same orientation for a calmer, continuous linear rhythm."
        },
        {
          heading: "3. Choosing Open-Pore Matte PU Over High Gloss",
          body: "Modern residences in Ahmedabad increasingly favor dead-matte open-pore PU polish, preserving the tactile grain of Burma teak while protecting against UV fading and monsoon humidity."
        }
      ],
      comparisonTitle: "Veneer Sequencing Reference",
      comparisonHeaders: ["Technique", "Visual Effect", "Best Room Fit"],
      comparisonRows: [
        ["Book-Match", "Symmetrical mirrored figure", "TV feature walls & lobbies"],
        ["Slip-Match", "Repeating linear grain", "Long wardrobes & corridors"],
        ["Quarter-Cut", "Tight, straight architectural lines", "Minimalist executive studies"]
      ]
    },
    {
      id: "fluted-charcoal-louvers",
      category: "surfaces",
      categoryLabel: "Panels & Louvers",
      readTime: "4 min read",
      title: "Installing Fluted Charcoal Louvers Over Damp-Prone Walls",
      excerpt: "Why waterproof polymer charcoal profiles outlast painted MDF battens in monsoon-humid foyers and TV units.",
      author: "Vikas Patoliya",
      authorRole: "Showroom Partner, Tragad Road",
      image: "cat-charcoal.jpg",
      relatedProductId: "sd-chr-950",
      intro: "Exterior-facing interior walls and ground-floor foyers often suffer from seasonal dampness that causes painted MDF grooves to swell. High-density charcoal and WPC louvers eliminate that failure mode.",
      sections: [
        {
          heading: "1. 100% Waterproof & Termite-Proof Polymer Core",
          body: "Unlike raw MDF battens, extruded polystyrene charcoal panels and WPC louvers cannot absorb ambient moisture or attract termites, making them ideal behind wall-mounted TVs and lift lobbies."
        },
        {
          heading: "2. Clean Interlocking Joints Without Visible Nail Heads",
          body: "Every 9.5ft panel features a precision tongue-and-groove flange that accepts concealed screws and polymer construction adhesive—leaving uninterrupted vertical shadow lines."
        },
        {
          heading: "3. Grazing Architectural Light Across Ribbed Profiles",
          body: "Pair matte charcoal or brushed bronze flutes with a 3000K recessed ceiling cove washer 4 inches off the wall to accentuate the depth of the 12mm to 24mm ribs."
        }
      ],
      comparisonTitle: "Charcoal Louver vs Painted MDF Battens",
      comparisonHeaders: ["Factor", "Charcoal / WPC Louver", "Painted MDF Battens"],
      comparisonRows: [
        ["Moisture & Dampness", "100% waterproof polymer", "Prone to swelling at base"],
        ["Site Finishing Time", "Pre-finished, installs in hours", "Requires putty, primer & 3 coats"],
        ["Joint Visibility", "Seamless interlocking flange", "Visible seam caulking over time"]
      ]
    },
    {
      id: "bwp-vs-mr-plywood",
      category: "timber",
      categoryLabel: "Plywood & Timber",
      readTime: "7 min read",
      title: "IS:710 BWP vs IS:303 MR Plywood: Where Each Grade Belongs",
      excerpt: "A contractor checklist for specifying boiling-water-proof marine ply under sinks versus moisture-resistant boards.",
      author: "Vikas Patoliya",
      authorRole: "Showroom Partner, Tragad Road",
      image: "cat-plywood.jpg",
      relatedProductId: "sd-ply-710",
      intro: "The longevity of every 1.0mm laminate and natural veneer depends entirely on the structural core underneath. Knowing where to deploy IS:710 BWP marine ply versus IS:303 MR optimizes both durability and project budget.",
      sections: [
        {
          heading: "1. Mandatory Zones for IS:710 BWP Marine Plywood",
          body: "Every kitchen sink cabinet, bathroom vanity, utility balcony unit, and ground-floor wardrobe backing against an exterior wall must use genuine phenol-bonded IS:710 BWP plywood."
        },
        {
          heading: "2. Smart Use of IS:303 MR & Blockboards",
          body: "Dry bedroom wardrobes on upper floors, study bookshelves, and interior partition paneling perform reliably with high-density IS:303 MR plywood, while tall 7ft+ wardrobe doors benefit from 19mm solid-batten blockboard for rigidity."
        },
        {
          heading: "3. Always Specify Calibrated Boards for Modular Edge Banding",
          body: "Calibrated plywood is thickness-sanded to ±0.2mm tolerance across the entire 8ft × 4ft sheet, ensuring crisp machine-applied 2mm PVC edge banding without adhesive gaps."
        }
      ],
      comparisonTitle: "Plywood Specification Matrix",
      comparisonHeaders: ["Area", "Recommended Grade", "Ideal Thickness"],
      comparisonRows: [
        ["Kitchen Sink & Base Units", "IS:710 BWP Marine Ply", "18mm Calibrated"],
        ["Wardrobe Carcass & Shelves", "IS:710 BWP or IS:303 MR", "18mm Main / 12mm Backing"],
        ["Tall Wardrobe Shutters", "Seasoned Blockboard / BWP", "19mm Flush Core"]
      ]
    },
    {
      id: "custom-epoxy-resin-tables",
      category: "hardware",
      categoryLabel: "Resin & Hardware",
      readTime: "5 min read",
      title: "Commissioning Custom Live-Edge Epoxy Resin Dining Tables",
      excerpt: "Slab seasoning, UV-stable resin pours, and steel base pairing for 6-to-10 seater dining and conference rooms.",
      author: "Kuldip Patoliya",
      authorRole: "Co-Founder · Veneers & Hardware",
      image: "cat-resin.jpg",
      relatedProductId: "sd-res-600",
      intro: "A live-edge teak and epoxy resin table is both functional furniture and sculptural centerpiece. Commissioning one properly begins with timber seasoning well before the first resin pour.",
      sections: [
        {
          heading: "1. Kiln-Seasoned Live-Edge Teak Slabs",
          body: "Raw timber slabs must be dried down to 10–12% moisture content before resin casting. Unseasoned wood continues shrinking, which stresses the epoxy bond."
        },
        {
          heading: "2. Choosing Tints That Complement Interior Surfaces",
          body: "Smoky amber, crystal clear, and deep showroom teal remain timeless choices—pairing effortlessly with brass dining lighting and warm veneer credenzas."
        },
        {
          heading: "3. Matte Hardwax Oil vs High-Gloss Mirror Buff",
          body: "While mirror gloss highlights deep river pours, satin-matte UV topcoats resist daily dining micro-scratches far better in busy family homes."
        }
      ],
      comparisonTitle: "Standard Dining & Boardroom Sizing",
      comparisonHeaders: ["Seating", "Recommended Dimensions", "Slab Thickness"],
      comparisonRows: [
        ["6-Seater Dining", "6ft × 3.25ft (1830 × 990mm)", "38mm – 45mm"],
        ["8-Seater Dining", "8ft × 3.5ft (2440 × 1070mm)", "45mm – 50mm"],
        ["10-Seater Boardroom", "10ft × 4ft (3050 × 1220mm)", "50mm Reinforced"]
      ]
    },
    {
      id: "matching-hardware-to-veneers",
      category: "hardware",
      categoryLabel: "Resin & Hardware",
      readTime: "4 min read",
      title: "Matching SS 304 & Antique Brass Hardware to Veneer Tones",
      excerpt: "Pairing matte black, brushed copper, and satin brass mortise handles with warm teak and smoked oak doors.",
      author: "Kuldip Patoliya",
      authorRole: "Co-Founder · Veneers & Hardware",
      image: "showroom-hardware-wall.jpg",
      relatedProductId: "sd-hrd-304",
      intro: "Hardware is the tactile handshake of an interior. Holding a solid brass lever or testing the spring tension of a mortise lock on a full-size door sample prevents costly spec mismatches.",
      sections: [
        {
          heading: "1. Warm Teak & Walnut Love Antique Brass and Copper",
          body: "Knurled PVD antique brass and brushed copper pulls echo the golden-red undertones of Burma teak and terracotta matte laminates."
        },
        {
          heading: "2. Light Oak & Charcoal Louvers Pair With Matte Black",
          body: "Textured matte black SS 304 handles create crisp architectural contrast on pale Nordic oak veneers and monochrome wardrobes."
        },
        {
          heading: "3. Never Compromise on Concealed Hinge & Channel Ratings",
          body: "Pair heavy 19mm laminated shutters with soft-close 3D-adjustable SS 304 hinges so doors stay aligned year after year."
        }
      ],
      comparisonTitle: "Finish Pairing Cheat Sheet",
      comparisonHeaders: ["Surface Finish", "Recommended Handle Metal", "Showroom Match"],
      comparisonRows: [
        ["Burma Teak Veneer", "PVD Antique Brass / Copper", "Warm heritage luxury"],
        ["Pale Oak / Linen HPL", "Matte Architectural Black", "Crisp contemporary contrast"],
        ["Showroom Teal / Charcoal", "Brushed Satin Brass", "Editorial statement door"]
      ]
    }
  ]
};
