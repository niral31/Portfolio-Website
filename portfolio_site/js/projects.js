/*
 * Central portfolio content.
 * Add a project to the appropriate category's works array.
 * Replace remote placeholder URLs with local ./assets/images/... paths when ready.
 */
window.PORTFOLIO_DATA = {
  categories: [
    {
      id: "graphic-design",
      number: "01",
      title: "Graphic Design",
      tagline: "Visual identities, typography, layouts & print design",
      statement: "A collection of graphic design work exploring visual identity, typography, editorial layouts and printed materials, with a focus on clear communication and thoughtful composition.",
      coverImage: "./assets/images/graphic-design/cover.jpg",
      works: [
        {
          title: "Album Cover Marketing", category: "Graphic Design", year: "2025", discipline: "Graphic Design", medium: "Art Direction & Marketing Design", context: "Music Promotion", ratio: "ratio-16-10",
          shortDescription: "A visual campaign developed around the album's identity, combining cover artwork, promotional graphics, and a consistent visual direction.",
          thumbnail: "./assets/images/graphic-design/y14/album%20cover%20final2.jpg",
          images: [
            { src: "./assets/images/graphic-design/y14/album%20cover%20final2.jpg", caption: "Plate 01 — Cover, inner sleeve and CDs." },
            { src: "./assets/images/graphic-design/y14/album%20cover%20final.jpg", caption: "Plate 02 — Final Album Cover and CD." },
            { src: "./assets/images/graphic-design/y14/poster%20final.jpg", caption: "Plate 03 — Poster for album marketing." },
            { src: "./assets/images/graphic-design/y14/billboard%20final.jpg", caption: "Plate 04 — Billboard design for album promotion." },
            { src: "./assets/images/graphic-design/y14/hoodie%20final.jpg", caption: "Plate 05 — Hoodie merchandise design." },
            { src: "./assets/images/graphic-design/y14/tshirt%20final.jpg", caption: "Plate 06 — T-shirt merchandise design." }
          ]
        },
        {
          title: "Verdant", category: "Graphic Design", year: "2024", discipline: "Graphic Design", medium: "Campaign Design & Visual Communication", context: "Environmental Awareness", ratio: "ratio-4-5",
          shortDescription: "An awareness campaign focused on deforestation, using visual storytelling and graphic communication to highlight environmental issues and encourage action.",
          thumbnail: "./assets/images/graphic-design/y13/poster%20final.jpg",
          images: [
            { src: "./assets/images/graphic-design/y13/poster%20final.jpg", caption: "Plate 01 — Final poster showcasing evocative imagery." },
            { src: "./assets/images/graphic-design/y13/magazine%20final.jpg", caption: "Plate 02 — Magazine spread design to invoke emotional response." },
            { src: "./assets/images/graphic-design/y13/website%20final.jpg", caption: "Plate 03 — Website mockups to showcase the site on different devices." },
            { src: "./assets/images/graphic-design/y13/instagram%20final.jpg", caption: "Plate 04 — Individual instagram tile ads that combine into one cohesive image." },
            { src: "./assets/images/graphic-design/y13/infographic%20final.jpg", caption: "Plate 05 — Infographic design to inform the public of real data." },
            { src: "./assets/images/graphic-design/y13/logo%20final.jpg", caption: "Plate 06 — Final logo of the campaign." }
          ]
        },
        {
          title: "Soar", category: "Graphic Design", year: "2023", discipline: "Graphic Design", medium: "Event Branding & Marketing Design", context: "Aviation Event Promotion", ratio: "ratio-1-1",
          shortDescription: "A promotional identity for an airshow event, bringing together bold graphics, aviation-inspired imagery, and consistent marketing materials.s",
          thumbnail: "./assets/images/graphic-design/y12/logo%20final.jpg",
          images: [
            { src: "./assets/images/graphic-design/y12/logo%20final.jpg", caption: "Plate 01 — Final logo for the event." },
            { src: "./assets/images/graphic-design/y12/poster%20final.jpg", caption: "Plate 02 — Promotional poster design of the event." },
            { src: "./assets/images/graphic-design/y12/magazine%20final.jpg", caption: "Plate 03 — Magazine spread with aviation imagery." },
            { src: "./assets/images/graphic-design/y12/Realistic%20Business%20Cards%20MockUp%206.jpg", caption: "Plate 04 — Business card design for the event." },
            { src: "./assets/images/graphic-design/y12/website%20final.jpg", caption: "Plate 05 — Unique website design with interactive elements." }
          ]
        },
        {
          title: "Nova", category: "Graphic Design", year: "2026", discipline: "Graphic Design", medium: "Brand Identity", context: "Fashion & Apparel", ratio: "ratio-16-10",
          shortDescription: "A clothing brand identity exploring its visual direction through logo design, typography, and graphic elements developed for apparel and brand communication.",
          thumbnail: "./assets/images/graphic-design/nova/tshirt%20mockup.jpg",
          images: [
            { src: "./assets/images/graphic-design/nova/tshirt%20mockup.jpg", caption: "Plate 01 — T-shirt mockup with the brand logo." },
            { src: "./assets/images/graphic-design/nova/hoodie%20mockup.jpg", caption: "Plate 02 — Hoodie design with logo and typography." },
            { src: "./assets/images/graphic-design/nova/sweatshirt%20closeup%20mockup.jpg", caption: "Plate 03 — close-up of the sweatshirt design." },
            { src: "./assets/images/graphic-design/nova/bag%20mockup.jpg", caption: "Plate 04 — Clothing bag merchandise." },
            { src: "./assets/images/graphic-design/nova/hat%20mockup.jpg", caption: "Plate 05 — Bucket hat with logo and tagline." },
            { src: "./assets/images/graphic-design/nova/label%20mockup.jpg", caption: "Plate 06 — Inner T-shirt label design." },
            { src: "./assets/images/graphic-design/nova/tag%20mockup.jpg", caption: "Plate 07 — Clothing tag design." },
          ]
        },
        {
          title: "Cascara", category: "Graphic Design", year: "2026", discipline: "Graphic Design", medium: "Brand Identity & Packaging Design", context: "Hospitality & Coffee", ratio: "ratio-4-5",
          shortDescription: "A visual identity for a coffee shop, combining typography, colour, and supporting graphic elements to create a recognisable and cohesive brand.",
          thumbnail: "./assets/images/graphic-design/cascara/cup%20mockup.jpg",
          images: [
            { src: "./assets/images/graphic-design/cascara/cup%20mockup.jpg", caption: "Plate 01 — Coffee cup design." },
            { src: "./assets/images/graphic-design/cascara/apron%20mockup.jpg", caption: "Plate 02 — Tag and apron design with branding." },
            { src: "./assets/images/graphic-design/cascara/glass%20mockup.jpg", caption: "Plate 03 — Shop front sign ingraved in glass." },
            { src: "./assets/images/graphic-design/cascara/bag%20mockup.jpg", caption: "Plate 04 — Coffee bag design." },
            { src: "./assets/images/graphic-design/cascara/sign%20mockup.jpg", caption: "Plate 05 — Street signage for the shop." },
          ]
        },
        {
          title: "Logofolio", category: "Graphic Design", year: "2026", discipline: "Graphic Design", medium: "Logo Design", context: "Selected Branding Projects", ratio: "ratio-5-4",
          shortDescription: "A collection of logo explorations and identity concepts, showcasing different approaches to typography, symbolism, composition, and visual recognition.",
          thumbnail: "./assets/images/graphic-design/logofolio.jpg",
          images: [{ src: "./assets/images/graphic-design/logofolio.jpg", caption: "Plate 01 — Logofolio." }]
        }
      ]
    },
    {
      id: "photoshop",
      number: "02",
      title: "Artwork",
      tagline: "Digital art, mixed media, illustration & personal experiments",
      statement: "An ongoing collection of creative work across digital and physical mediums, exploring imagery, colour, texture and different ways of making and expressing ideas.",
      coverImage: "./assets/images/photoshop/cover.jpg",
      works: [
        {
          title: "Altered Nature", category: "Photoshop", year: "2024", discipline: "Digital Art", medium: "Photo Manipulation", context: "Surreal Digital Compositions", ratio: "ratio-16-10",
          shortDescription: "A series of surreal compositions combining animals and landscapes into cohesive scenes, using image blending, colour correction, lighting and shadow to create believable yet imaginative environments.",
          thumbnail: "./assets/images/photoshop/manipulation/book_world.jpg",
          images: [
            { src: "./assets/images/photoshop/manipulation/book_world.jpg", caption: "Plate 01 — Biomes Through Pages" },
            { src: "./assets/images/photoshop/manipulation/tortoise-castle.jpg", caption: "Plate 02 — The World Turtle" },
            { src: "./assets/images/photoshop/manipulation/archer_lion.jpg", caption: "Plate 03 — Lunar Roar" },
            { src: "./assets/images/photoshop/manipulation/wolf-forest.jpg", caption: "Plate 04 — Howl in the Woods" },
            { src: "./assets/images/photoshop/manipulation/glow-deer2.jpg", caption: "Plate 05 — The Glowing Deer" },
            { src: "./assets/images/photoshop/manipulation/giant_bear.jpg", caption: "Plate 06 — Ursa Major" }
          ]
        },
        {
          title: "Pokemon Paintings", category: "Photoshop", year: "2026", discipline: "Digital Compositing", medium: "Digital Compositing & Image Editing", context: "Classical Art Reinterpretation", ratio: "ratio-4-5",
          shortDescription: "A series of classical landscape paintings reimagined with Pokémon integrated into the scenes, placing familiar characters naturally within traditional artworks as though they were part of the original paintings.",
          thumbnail: "./assets/images/photoshop/pokepaint/pokepaint1.jpg",
          images: [
            { src: "./assets/images/photoshop/pokepaint/pokepaint1.jpg", caption: "Plate 01 — Ho-oh" },
            { src: "./assets/images/photoshop/pokepaint/pokepaint2.jpg", caption: "Plate 02 — Regigigas" },
            { src: "./assets/images/photoshop/pokepaint/pokepaint3.jpg", caption: "Plate 03 — Rayquaza" },
            { src: "./assets/images/photoshop/pokepaint/pokepaint4.jpg", caption: "Plate 04 — Lunala" },
            { src: "./assets/images/photoshop/pokepaint/pokepaint8.jpg", caption: "Plate 05 — Lapras" },
            { src: "./assets/images/photoshop/pokepaint/pokepaint9.jpg", caption: "Plate 06 — Latios & Latias" },
            { src: "./assets/images/photoshop/pokepaint/pokepaint5.jpg", caption: "Plate 07 — Zoroark" },
            { src: "./assets/images/photoshop/pokepaint/pokepaint10.jpg", caption: "Plate 08 — Gengar" }
          ]
        },
        {
          title: "Microworld", category: "Photoshop", year: "2023", discipline: "Digital Art", medium: "Digital Art & Photo Manipulation", context: "Miniature Landscape Compositions", ratio: "ratio-1-1",
          shortDescription: "A miniature landscape inspired by the Egyptian pyramids, combining photographs and textures to create a compact, self-contained environment that brings an iconic location into a new perspective",
          thumbnail: "./assets/images/photoshop/microworld.jpg",
          images: [{ src: "./assets/images/photoshop/microworld.jpg", caption: "Plate 01 — Egyptian Desert" }]
        },
        {
          title: "The Bubble", category: "Photoshop", year: "2024", discipline: "Photo Manipulation", medium: "Digital Art & Photo Manipulation", context: "Surreal Digital Artwork", ratio: "ratio-16-10",
          shortDescription: "A surreal composition exploring the contrast between ordinary landscapes and unexpected elements, placing a glass sphere within the scene to create an unusual interaction with its surroundings.",
          thumbnail: "./assets/images/photoshop/circle%20glass%20landscape.png",
          images: [{ src: "./assets/images/photoshop/circle%20glass%20landscape.png", caption: "Plate 01 — The Bubble" }]
        },
        {
          title: "Sabertooth Tiger", category: "Photoshop", year: "2023", discipline: "Graphite Drawing", medium: "Graphite, Charcoal & White Pencil", context: "Traditional Drawing & Realism", ratio: "ratio-4-6",
          shortDescription: "A traditional study of a sabertooth tiger, drawn using graphite, charcoal and white pencil to develop realistic texture, tonal contrast and detail through hand-rendered techniques.",
          thumbnail: "./assets/images/photoshop/tiger_1.jpg",
          images: [{ src: "./assets/images/photoshop/tiger_1.jpg", caption: "Plate 01 — Sabertooth Tiger" }]
        },
        {
          title: "Poly Parrot", category: "Photoshop", year: "2024", discipline: "Digital Illustration", medium: "Polygonal Art", context: "Geometric Animal Illustration", ratio: "ratio-1-2",
          shortDescription: "A geometric interpretation of a parrot, using angular shapes, layered polygons and variations in colour to build the form and character of the subject.",
          thumbnail: "./assets/images/photoshop/Parrot.png",
          images: [{ src: "./assets/images/photoshop/Parrot.png", caption: "Plate 01 — Poly Parrot" }]
        }
      ]
    },
    {
      id: "3d-rendering",
      number: "03",
      title: "3D Rendering",
      tagline: "3D visualisation, atmospheric scenes & digital environments",
      statement: "A range of 3D projects exploring spaces, objects, materials and lighting, using digital tools to develop realistic visualisations and experiment with different environments.",
      coverImage: "./assets/images/3d-rendering/cover.jpg",
      works: [
        {
          title: "Piopiotahi Hotel", category: "3D Rendering", year: "2024", discipline: "Architectural Visualisation", medium: "3D Modelling & Rendering", context: "Conceptual Architecture", ratio: "ratio-16-10",
          shortDescription: "A conceptual architectural visualisation exploring the relationship between contemporary design and its natural surroundings, developed through detailed modelling, material selection and environmental lighting.",
          thumbnail: "./assets/images/3d-rendering/piopiotahi/Image4_001.png",
          images: [
            { src: "./assets/images/3d-rendering/piopiotahi/Image4_001.png", caption: "Plate 01 — Exterior render showing landscape." },
            { src: "./assets/images/3d-rendering/piopiotahi/Image5.png", caption: "Plate 02 — Exterior render showing hotel facade." },
            { src: "./assets/images/3d-rendering/piopiotahi/Image4_000.png", caption: "Plate 03 — View of hotel from yacht." },
            { src: "./assets/images/3d-rendering/piopiotahi/Image7_000.png", caption: "Plate 04 — Perspective from hotel car park." },
            { src: "./assets/images/3d-rendering/piopiotahi/Image16.jpg", caption: "Plate 05 — Interior render showing the lobby." },
          ]
        },
        {
          title: "Dark Temple", category: "3D Rendering", year: "2025", discipline: "Environment Design", medium: "3D Modelling & CGI", context: "Fantasy Worldbuilding", ratio: "ratio-4-5",
          shortDescription: "A fantasy-inspired environment developed through atmospheric lighting, detailed architectural forms and environmental composition, exploring the use of contrast, scale and mood to create an immersive visual setting.",
          thumbnail: "./assets/images/3d-rendering/temple/dark%20temple.png",
          images: [
            { src: "./assets/images/3d-rendering/temple/dark%20temple.png", caption: "Plate 01 — View of mysterious levitating core." },
            { src: "./assets/images/3d-rendering/temple/TempleSequence.4.png", caption: "Plate 02 — Perspective showing debris detail." },
            { src: "./assets/images/3d-rendering/temple/TempleSequence.1.png", caption: "Plate 03 — View of bridge leading to temple." },
            { src: "./assets/images/3d-rendering/temple/TempleSequence.3.png", caption: "Plate 04 — Overall temple context scene." },
          ]
        },
        {
          title: "Out of Place", category: "3D Rendering", year: "2025", discipline: "Architectural Visualisation", medium: "3D Modelling & Rendering", context: "Conceptual Residential Architecture", ratio: "ratio-1-1",
          shortDescription: "An architectural visualisation exploring the contrast between contemporary residential design and its surrounding environment, using composition, materiality and scale to create a distinctive visual narrative.",
          thumbnail: "./assets/images/3d-rendering/modern%20house.jpeg",
          images: [{ src: "./assets/images/3d-rendering/modern%20house.jpeg", caption: "Plate 01 — Exterior render of the house." }]
        },
        {
          title: "Ancient Cave", category: "3D Rendering", year: "2026", discipline: "Environment Design", medium: "3D Modelling & CGI", context: "Cinematic Environment", ratio: "ratio-16-10",
          shortDescription: "A cinematic environment study focused on atmosphere, natural lighting and composition, using water, organic forms and architectural elements to create a sense of depth and visual storytelling.",
          thumbnail: "./assets/images/3d-rendering/cave/Sequence.0000.jpeg",
          images: [
            { src: "./assets/images/3d-rendering/cave/Sequence.0000.jpeg", caption: "Plate 01 — Wide shot showing the tree." },
            { src: "./assets/images/3d-rendering/cave/Sequence2.0000.png", caption: "Plate 02 — Low angle shot showing ancient ruins." }
          ]
        },
        {
          title: "Japanese Forest", category: "3D Rendering", year: "2025", discipline: "Environment Design", medium: "3D Modelling & Rendering", context: "Nature-Inspired Environment", ratio: "ratio-4-5",
          shortDescription: "An environment study exploring natural forms, traditional architectural elements and atmospheric lighting, with an emphasis on depth, composition and the relationship between built and natural surroundings.",
          thumbnail: "./assets/images/3d-rendering/Japanese%20Forest.png",
          images: [{ src: "./assets/images/3d-rendering/Japanese%20Forest.png", caption: "Plate 01 — Exterior render showing the gate." }]
        },
        {
          title: "Ski Resort", category: "3D Rendering", year: "2024", discipline: "Architectural Visualisation", medium: "3D Modelling & Rendering", context: "Recreational & Mountain Architecture", ratio: "ratio-1-1.5",
          shortDescription: "A conceptual architectural visualisation drawing on Māori design influences, exploring form, structure and material expression through a contemporary approach to mountain infrastructure.",
          thumbnail: "./assets/images/3d-rendering/ruapehu/Image1.png",
          images: [
            { src: "./assets/images/3d-rendering/ruapehu/Image1.png", caption: "Plate 01 — Foggy render showing the summit station." },
            { src: "./assets/images/3d-rendering/ruapehu/Image3.png", caption: "Plate 02— Snowy render showing cable cart system." },
            { src: "./assets/images/3d-rendering/ruapehu/Image2.png", caption: "Plate 03 — Closeup render of the facade." }
          ]
        }
      ]
    },
    {
      id: "architecture",
      number: "04",
      title: "Architecture",
      tagline: "Architectural design, spatial planning & built form",
      statement: "A collection of architectural projects exploring how people experience space, with an interest in material, natural light, context and the relationship between buildings and their surroundings.",
      coverImage: "./assets/images/architecture/cover.jpg",
      works: [
        {
          title: "Living Neighbourhood", category: "Architecture", year: "2026", discipline: "Architecture", medium: "Urban Architecture & Spatial Planning", context: "Residential Architecture", ratio: "ratio-16-10",
          shortDescription: "A residential precinct exploring the relationship between private living and shared spaces, using connected pathways, communal gardens and landscaped courtyards to encourage movement, interaction and a sense of community.",
          thumbnail: "./assets/images/architecture/gamma/Untitled_7.jpg",
          images: [
            { src: "./assets/images/architecture/gamma/Untitled_7.jpg", caption: "Plate 01 — Isometric perspective of the site." },
            { src: "./assets/images/architecture/gamma/Untitled_1.jpg", caption: "Plate 02 — 1:1000 site analysis." },
            { src: "./assets/images/architecture/gamma/Untitled_2.jpg", caption: "Plate 03 — 1:100 ground floor plan." },
            { src: "./assets/images/architecture/gamma/Untitled_3.jpg", caption: "Plate 04 — 1:100 first floor plan." },
            { src: "./assets/images/architecture/gamma/Untitled_4.jpg", caption: "Plate 05 — 1:100 detail of the Living House." },
            { src: "./assets/images/architecture/gamma/Untitled_5.jpg", caption: "Plate 06 — North to South section of the Living House." },
            { src: "./assets/images/architecture/gamma/Untitled_6.jpg", caption: "Plate 07 — 1:100 elevations of the Living House." },
          ]
        },
        {
          title: "Radiance Pavilion", category: "Architecture", year: "2026", discipline: "Architecture", medium: "Public Design & Representation", context: "Human-Centred Architecture", ratio: "ratio-4-5",
          shortDescription: "A pavilion exploring how spatial design can support comfort and reassurance for someone experiencing PTSD, using open layouts, clear sightlines and gentle transitions to create a sense of safety and control.",
          thumbnail: "./assets/images/architecture/alpha/Untitled_2.jpg",
          images: [
            { src: "./assets/images/architecture/alpha/Untitled_2.jpg", caption: "Plate 01 — Pavilion site plan." },
            { src: "./assets/images/architecture/alpha/Untitled_1.jpg", caption: "Plate 02 — Site analysis of the precinct." },
            { src: "./assets/images/architecture/alpha/Untitled_3.jpg", caption: "Plate 03 — Normal and detailed sections." },
            { src: "./assets/images/architecture/alpha/Untitled_4.jpg", caption: "Plate 04 — Exterior render of the pavilion." },
            { src: "./assets/images/architecture/alpha/Untitled_5.jpg", caption: "Plate 05 — Contour and scale models of the pavilion." },
          ]
        },
        {
          title: "Y House Study", category: "Architecture", year: "2025", discipline: "Architecture", medium: "Architectural Modelling & Analytical Drawing", context: "Architectural Precedent Study", ratio: "ratio-1-1",
          shortDescription: "An analytical study of the Y House by Andrew Simpson Architects, reconstructing its form and spatial organisation through 3D modelling, architectural drawings, computational design and environmental analysis.",
          thumbnail: "./assets/images/architecture/dpt/Untitled_3.jpg",
          images: [
            { src: "./assets/images/architecture/dpt/Untitled_3.jpg", caption: "Plate 01 — Exterior render of the new design." },
            { src: "./assets/images/architecture/dpt/Untitled_4.jpg", caption: "Plate 02 — Interior render of the new design." },
            { src: "./assets/images/architecture/dpt/Untitled_1.jpg", caption: "Plate 03 — Exploded circulation and programmatic diagrams." },
            { src: "./assets/images/architecture/dpt/Untitled_2.jpg", caption: "Plate 04 — Variations of facade louvers." },
            { src: "./assets/images/architecture/dpt/Untitled_5.jpg", caption: "Plate 05 — Physical model showing louver system." },
            { src: "./assets/images/architecture/dpt/Untitled_6.jpg", caption: "Plate 06 — Physical model showing contour and stilt system." },
          ]
        },
        {
          title: "Pleasure Garden", category: "Architecture", year: "2025", discipline: "Architecture", medium: "Landscape Architecture", context: "Ecological Landscape & Play", ratio: "ratio-16-10",
          shortDescription: "A landscape proposal exploring the relationship between play and ecology, using interconnected garden spaces, organic pathways and interactive elements to encourage exploration and connection with the natural environment.",
          thumbnail: "./assets/images/architecture/beta/Untitled_6.jpg",
          images: [
            { src: "./assets/images/architecture/beta/Untitled_6.jpg", caption: "Plate 01 — Interior render showing pavilion framing." },
            { src: "./assets/images/architecture/beta/Untitled_5.jpg", caption: "Plate 02 — Exterior render showing kitchen & dining area." },
            { src: "./assets/images/architecture/beta/Untitled_1.jpg", caption: "Plate 03 — 1:500 site plan." },
            { src: "./assets/images/architecture/beta/Untitled_2.jpg", caption: "Plate 04 — 1:200 ground plan of the garden." },
            { src: "./assets/images/architecture/beta/Untitled_3_1.jpg", caption: "Plate 05 — Normal and detailed sections showing ground level changes." },
            { src: "./assets/images/architecture/beta/Untitled_4.jpg", caption: "Plate 06 — Isometric perspective of the garden." },
          ]
        }
      ]
    }
  ]
};
