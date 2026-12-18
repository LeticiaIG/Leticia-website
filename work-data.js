/* ═══════════════════════════════════════════════════════════
   PROJECTS + TEACHING
   ───────────────────────────────────────────────────────────
   PROJECTS is the curated list that opens the grid. It mirrors
   media.mit.edu/people/leticiai (titles, one-line teasers and
   cover images come from each project's own MIT page) and is
   followed by the projects marked with an X in the Google Sheet.

     { title, description, link, image, year, place, tags, aka }

   · image  — a file in Images/ or a full URL. Leave '' for a
              text tile.
   · focus  — (optional) which part of the image stays in view when the
              tile crops it, e.g. '100% 50%' = the right side.
   · tags   — the tabs it appears under: 'Cities', 'Design',
              'Research', 'Exhibits & Events'
   · aka    — other names the same project has in the sheet, so
              it is not shown twice.
   · id + story — the project gets a page of its own (project.html?id=…):
              story: { subtitle, intro, chapters: [{ title, text, image | video, caption }], credits, more }
              a chapter with several images or videos lists them in
              media: [{ image | video, poster, loop, caption }]

   TEACHING is one list, shown by date (newest first, whatever the order here):
     { date, title, detail, where, link }   — all optional but title.
     date can be '25 Sep 2026', 'Jul 2026', 'Fall 2026', '2026–27'…
   ═══════════════════════════════════════════════════════════ */

const MIT = slug => 'https://www.media.mit.edu/projects/' + slug + '/overview/';
const MIT_IMG = (path, ext) => 'https://dam-prod.media.mit.edu/' + path + '.800x800.' + (ext || 'png');

const CLASS = file => 'https://mitmedialab.github.io/agents2026-leticia/' + file;   // MAS.S60 weekly builds

const PROJECTS = [
  {
    title: 'Chaal',
    year: 2025, place: 'Dubai, AE',
    description: 'Chaal is our proposal for the public space of Ghaf Woods, Dubai’s first car-free forest community.',
    image: 'Images/Ghafs.jpg',
    link: MIT('chaal'),
    tags: ['Cities'],
    aka: ['Ghaf Woods Experience Centre']
  },
  {
    title: 'AI Matching for Fashion Brands and Creators',   // La Complice: its name is in the description and behind the link
    year: '2021–2022', place: 'New York, US',
    description: 'AI that matches fashion brand catalogs with creator content, in both directions, using computer vision. Built at La Complice, a Harvard-incubated startup, where I was the first technical hire and tech lead.',
    image: 'Images/projects/la-complice.jpg',
    link: 'https://www.lacomplice.tech/blog/how-ai-generated-campaigns-are-redefining-the-fashion-marketing-industry',
    tags: ['Design'],
    aka: ['La Complice', 'AI for E-commerce Fashion Content', 'How Can AI Improve the Experience in Retail?']
  },
  /* Parked for now — to bring it back, take it out of this comment
     (and out of HIDDEN_PROJECTS below):
  {
    title: 'San Francisco Lab (in development)',
    place: 'San Francisco, US',
    description: 'City Science @ San Francisco (CS@SF), under development, is a civic initiative actively seeking support to launch the lab.',
    image: 'Images/projects/cs-lab-sf.jpg',
    link: MIT('city-science-lab-san-francisco'),
    tags: ['Cities'],
    aka: ['City Science Lab @ San Francisco (in development)', 'City Science Lab @ San Francisco']
  },
  */
  {
    title: 'The Community Carbon Impact',
    year: 2025, place: 'Boston, US',
    description: 'A data visualization installation for the Boston Museum of Science: visitors play with a bubble of emissions that shrinks and expands as changes are made to the city.',
    image: 'Images/20241116_NAHM_AM_146.png',
    link: MIT('the-community-carbon-impact'),
    tags: ['Cities', 'Research'],
    aka: ['Community Carbon Impact']
  },
  {
    title: 'Immersive Scope: A Conversational Framework for Collaborative Design',
    year: 2023, place: 'Cambridge, US',
    description: 'Immersive Scope is an immersive environment designed to help people visualize complex urban designs in a more engaging and accessible way.',
    image: 'Images/projects/immersive-scope-centered.jpg',   // cropped so the two people sit in the middle
    link: MIT('an-immersive-user-interface-experience-for-urban-exploration'),
    tags: ['Cities', 'Research'],
    aka: ['Immersive Scope']
  },
  {
    title: 'Safe Cities: Modeling Urban Mobility and Perceived Safety through Agent-Based Simulations',
    year: 2024, place: 'Guadalajara, MX',
    description: 'Walking is the most essential and human way to move through a city.',
    image: 'Images/projects/safe-cities.jpg',
    link: MIT('safety-perception-in-public-spaces'),
    tags: ['Cities', 'Research'],
    aka: ['Agent Based Modelling for Safer Mobility']
  },
  {
    title: 'ICT Tools for Planning: Pradolongo Park',
    year: '2016–2018', place: 'Madrid, ES',
    description: 'Exploratory walks and workshops with women from Usera brought a gender perspective to the regeneration of Pradolongo park, one of the main open spaces of the district. With the UNESCO Chair on Gender Equality Policies in Science, Technology and Innovation (UPM).',
    image: 'Images/projects/pradolongo-park.jpg',           // the park; photo from the Diario de Madrid article (Ayuntamiento de Madrid)
    link: 'https://diario.madrid.es/usera/2018/06/06/un-parque-de-pradolongo-para-las-mujeres/',
    tags: ['Cities', 'Research'],
    aka: ['Pradolongo Park: Planning with Women', 'Pradolongo Park Regeneration Plan', 'Pradolongo']
  },
  {
    title: 'Cloud 9: Carbon Capture Infrastructure That Produces Public Spaces',   // “Cloud 9 · Post Carbon Landscapes”, master’s thesis
    year: 2021, place: 'Madrid, ES',
    description: 'An infrastructure that captures carbon and gives the city a public space. At the M-40 south junction in Madrid, 800 direct-air-capture units under one canopy remove at least 5 kt of CO₂ a year. It takes what a wastewater plant has to spare and sends its surplus energy to the neighbourhood. Cloud 9, master’s thesis in architecture, ETSAM–UPM.',
    image: 'Images/projects/cloud9-river.jpg',              // the canopy from the river
    link: '',
    tags: ['Cities'],
    aka: ['Carbon Capture as Public Space', 'An Active Carbon Sink for Madrid', 'Cloud 9', 'After Carbon Urbanscapes', 'Madrid Post-Carbono'],

    id: 'cloud-9',
    story: {
      subtitle: 'an active carbon sink for Madrid',
      intro: 'An infrastructure that cleans the city’s air and, in return, opens the river to the neighbourhood.',
      chapters: [
        {
          title: 'A public space',
          text: 'Clean air crosses the public side of the canopy with 80% less CO₂, and a walkway links the Manzanares linear park and the metropolitan forest through the cloud.',
          image: 'Images/projects/cloud9-river.jpg',
          caption: 'The public side of the canopy, on the Manzanares'
        },
        {
          title: 'It captures carbon',
          text: 'The most polluted air in Madrid enters from the M-40 junction. In the dense band facing the motorway, 800 direct-air-capture units remove at least 5 kt of CO₂ a year and buffer the traffic noise. The CO₂ is mineralised, and the carbon leaves as aggregates for cement and landscape works.',
          image: 'Images/projects/cloud9-how-it-works.jpg'
        },
        {
          title: 'It takes what a neighbour has to spare',
          text: 'Cloud 9 takes what it needs from an infrastructure that already exists. La China wastewater plant lends treated water, its grid connection and two disused tanks, where the CO₂ is mineralised.'
        },
        {
          title: 'It gives its surplus to the city',
          text: '11,000 m² of photovoltaics send their surplus to the grid, towards the people next door: Usera, Villaverde and Entrevías, today cut apart by motorways and rail lines.',
          image: 'Images/projects/cloud9-mutual-benefit.jpg'
        },
        {
          title: 'From the air',
          image: 'Images/projects/carbon-sink-madrid.jpg',
          caption: 'The M-40 south junction, with Madrid and the mountains behind'
        }
      ],
      credits: [
        { label: 'Master’s thesis', value: 'Architecture, ETSAM–UPM' },
        { label: 'Tutor',           value: 'Iñaki Ábalos' }
      ]
    }
  },
  {
    title: 'Toward a Better Madrid Nuevo Norte',
    year: '2019+', place: 'Madrid, ES',
    description: 'The surroundings of the major Madrid Nuevo Norte urban development, assessed with citizen participation.',
    image: 'Images/projects/madrid-nuevo-norte-neighbours.jpg',   // the photo of the model, with people around it as silhouettes; laid out to survive a square or a wide tile
    link: '',
    tags: ['Cities'],
    aka: ['Participatory Assessment', 'Madrid Nuevo Norte', 'Madrid Nuevo Norte: Urban regeneration', 'Madrid 2050 & Nuevo Norte'],

    id: 'madrid-nuevo-norte',
    story: {
      subtitle: 'Citizen participation in Madrid Nuevo Norte',
      intro: 'Participatory assessment of the surroundings of the major Madrid Nuevo Norte urban development.',
      chapters: [
        {
          title: 'Renovating Madrid while preserving its essence',      // the motto of the development
          text: 'Madrid Nuevo Norte is a very large new development proposed for the north of the city: a strip of land 5.6 km long, more than 2.3 million m², 10,500 homes, 400,000 m² of green areas and 20 hectares of railway tracks covered.',
          media: [
            { image: 'Images/projects/madrid-nuevo-norte.jpg', caption: 'The model of the district' },
            { image: 'Images/projects/madrid-nuevo-norte-aerial.jpg' },
            { image: 'Images/projects/madrid-nuevo-norte-park.jpg' },
            { image: 'Images/projects/madrid-nuevo-norte-render.jpg', caption: 'The future district. Renders: Distrito Castellana Norte' }
          ]
        },
        {
          title: 'Your city, your voice, your future',
          text: 'A development of this size directly affects more than half a million people. The work started with the women who live in the districts next to it, Fuencarral, Chamartín and Las Tablas, and with what gets in their way every day.',
          image: 'Images/projects/madrid-nuevo-norte-participation.jpg',
          caption: 'Citizen participation in Madrid Nuevo Norte'
        },
        {
          title: 'The neighbourhoods around it',
          text: 'First, workshops: talking over plans and images, mapping where women feel safe or unsafe, the places they like and the routes they walk. Then safety audits: exploratory walks through each neighbourhood with the women who know it best. What they found went to the technical team of the project.',
          media: [
            { image: 'Images/projects/madrid-nuevo-norte-neighbours.jpg', caption: 'Illustration over a photo of the model' },
            { image: 'Images/projects/madrid-nuevo-norte-banner.jpg', caption: 'Presentation of the report on the exploratory safety walks, Matadero Madrid, 2020. Photo: Distrito Castellana Norte' }
          ]
        },
        {
          title: 'The guide',
          text: 'What was learned became a toolkit, “Gender in Major Urban Initiatives”: a simple way of bringing these concerns into other development projects. It is a deck of cards in four suits (residential areas, public space, commercial areas and transport). Each card asks one question, such as safety, street lighting, green space, mix of uses or accessible housing, and shows how it was answered in Madrid Nuevo Norte.',
          image: 'Images/projects/madrid-nuevo-norte-toolkit.jpg',
          caption: 'Photo: Distrito Castellana Norte'
        }
      ],
      credits: [
        { label: 'With',         value: 'Inés Sánchez de Madariaga and Inés Novella (UNESCO Chair on Gender, UPM) · Gema del Pozo (Social Engagement, Distrito Castellana Norte)' },
        { label: 'Institutions', value: 'United Nations Women · UN-Habitat · UNESCO Chair on Gender Equality Policies in Science, Technology and Innovation, UPM' }
      ],
      more: [
        { label: 'the toolkit (PDF, in Spanish)', url: 'https://creamadridnuevonorte.com/app/uploads/2024/11/MNN-Toolkit-Digital-CAS.pdf' },
        { label: 'the process, told by Distrito Castellana Norte', url: 'https://creamadridnuevonorte.com/en/noticia/women-in-the-neighbourhood-and-madrid-nuevo-norte-an-alliance-to-improve-the-city-2/' }
      ]
    }
  },
  {
    title: 'Moving Spaces: Autonomous Mobility',           // with PIX Moving; not a car, a space that moves
    year: 2019, place: 'Guiyang, CN',
    description: 'What if everything came to us, cafés included? Not only vehicles: with PIX Moving, self-driving moving spaces and how they can reshape urban infrastructure and public space.',
    image: 'Images/PIX.png',
    link: '',
    tags: ['Cities', 'Research'],
    aka: ['PIX Moving: Rebuild the City with Autonomous Mobility', 'PIX: Rebuild the City with Autonomous Mobility', 'PIX Moving']
  },
  {
    title: 'Decentralized Infrastructure for Urbanizing Communities',
    description: 'The Power of Without: lightweight infrastructure for rapidly urbanizing communities — energy, water, sanitation and internet without heavy centralized systems.',
    image: 'Images/projects/power-of-without.jpg',
    link: MIT('power-of-without-1'),
    tags: ['Cities', 'Research'],
    aka: ['The Power of Without']
  },
  {
    title: 'Social Sensing for Safe Urban Mobility',
    description: 'We developed a small, handheld sensor to track when and where people feel unsafe in urban areas that are still growing or changing.',
    image: 'Images/projects/social-sensing-square.jpg',     // the same picture rearranged for the square: the two sensor photos above, the walk below
    link: MIT('what-public-spaces-do-we-dislike-designing-wearable-sensing-technology'),
    tags: ['Cities', 'Research']
  },
  {
    title: 'Can Robots Be Good Neighbors?',
    year: 2026, place: 'Boston, US',
    description: 'Urban Critters. Robots are entering public space: do they get in everyone’s way, and who are they for? A critical but propositional piece on how we bring technology into cities, and what for: robots that could prompt more encounters between people and feed our curiosity, starting with children’s.',
    image: 'Images/spirit-animals.png',
    link: MIT('urban-robots-to-improve-kids-curiosity-in-space'),
    tags: ['Cities', 'Design', 'Research'],
    aka: ['Urban Critters: Robots as Good Neighbors', 'Urban Critters: Robot companions that follow a child’s curiosity', 'Urban Critters',
          'Spirit Animals: Building animal-like robots as companions for cities to come']
  },
  {
    title: 'Infrastructure Hubs for Informal Settlements',
    description: 'How can we serve 2.5 billion people without access to centralized infrastructure for basic services?',
    image: 'Images/projects/infrastructure-hubs.jpg',
    link: MIT('infrastructure-hubs-for-informal-settlements'),
    tags: ['Cities', 'Research']
  },
  {
    title: 'Tools for Consensus',
    year: 2025,
    description: 'How can urban residents reach a shared vision of the future?',
    image: 'Images/projects/tools-for-consensus.jpg',
    focus: '100% 50%',          // two photos side by side: in a narrow tile the right one stays in view
    link: MIT('theme-consensus'),
    tags: ['Cities', 'Research']
  },
  {
    title: 'Urban Performance Model',
    year: 2024,
    description: 'Urban areas are responsible for 70% of global GHG emission, and must play a central role in solutions to global warming.',
    image: 'Images/bubble.png',
    link: MIT('theme-urban-performance-model'),
    tags: ['Cities', 'Research']
  },
  {
    title: 'A civic simulation platform for San Francisco',
    year: '2025–2026', place: 'San Francisco, US',
    description: 'An immersive decision-support platform that lets communities and planners experience zoning scenarios in real time.',
    image: 'Images/SF.png',
    link: MIT('a-civic-simulation-platform-for-san-francisco'),
    tags: ['Cities', 'Research']
  },
  {
    title: 'Generative Experiences: LLM Agent-Based Modeling and Citizen Narratives to Rehearse Urban Futures',
    year: 2025, place: 'San Francisco, US',
    description: 'A simulation platform for human behavior.',
    image: 'Images/projects/generative-experiences.jpg',   // left half of Images/Figure1.png
    link: '',
    tags: ['Cities', 'Research']
  },
  {
    title: 'Collecting Community-Based Data for Informal Settlements',
    year: 2025,
    description: 'What does it take to generate reliable data in places where official records do not exist?',
    image: 'Images/projects/community-data.jpg',
    link: MIT('community-based-data-for-informal-settlements'),
    tags: ['Cities', 'Research']
  },
  {
    title: 'Canopy Competition — MITxMAF Ghaf Woods Development, Dubai',
    year: 2025, place: 'Dubai, AE',
    description: 'First Prize, Canopy Competition — MITxMAF Ghaf Woods Development, Dubai. With Thomas Sanchez Lengeling.',
    image: 'Images/projects/canopy-competition.jpg',
    link: MIT('canopy-competition-mitxmaf-ghaf-woods-development-dubai'),
    tags: ['Cities'],
    aka: ['First Prize Ghaf Wood Competition']
  },
  {
    title: 'Hyper-LOCAL Solutions to GLOBAL Challenges',
    description: 'Optimizing environmental, social, and economic performance of cities.',
    image: 'Images/projects/hyper-local.jpg',
    link: MIT('hyper-local-solutions-to-global-challenges'),
    tags: ['Cities', 'Research']
  },

  {
    title: 'The Same Street, Through Different Eyes',       // it was “City Agents”
    year: 2026, place: 'Cambridge, US',
    description: 'Realistic films of people’s everyday life in the city. First you change a 3D model of a street in Cambridge, by voice; then you see what it could become from the perspective of the different people who live there.',
    image: 'Images/projects/city-agents.jpg',
    link: '',
    tags: ['Cities', 'Research'],
    aka: ['City Agents'],

    id: 'city-agents',
    story: {
      subtitle: 'Can we simulate how people use a place?',
      intro: 'A simulation with agents that asks whether a physical space in the city will attract people and social interaction, or not.',
      chapters: [
        {
          title: 'Synthetic citizens',
          text: 'The starting point is a platform I had already built to show Replica mobility data in Cambridge: a map with the trips of synthetic citizens, and street-level images of different agents to see a bit of their day to day. You talk to it: “show only the bike trips”.',
          image: CLASS('assets/synthetic-citizens.webp'),
          caption: 'Synthetic citizens platform: trips in plan view'
        },
        {
          title: 'A street in 3D',
          text: 'To make it more immersive I moved to Blender: a real 3D map of Cambridge, including Mass Ave, populated with agents — people, cars and animals — and with real amenities placed on it.',
          image: CLASS('assets/week02-blender-viewport.webp'),
          caption: 'Mass Ave in Blender, with agents and numbered buildings for voice commands'
        },
        {
          title: 'Changing the street by voice',
          text: 'The scene became an interactive environment: the spatial design can be modified by voice and by pointing, to simulate how those physical changes alter behaviour in real time — footfall, circulation flows and social interaction in the space.',
          video: CLASS('assets/week02-demo-blender-voice.mp4'),
          caption: 'The environment in Blender: pointing, voice and the agent'
        },
        {
          title: 'Films of a possible street',
          text: 'From the 3D scene I generate synthetic videos of the city under possible changes, seen through the eyes of different characters who live in it.',
          video: CLASS('assets/week02-higgsfield.mp4'),
          caption: 'A generated film of an ordinary weekday noon on Mass Ave'
        }
      ],
      credits: [
        { label: 'Class', value: 'AI Agents for Cognitive Augmentation, MIT Media Lab, fall 2026' }
      ],
      more: { label: 'the weekly builds', url: CLASS('') }
    }
  },
  {
    title: 'Generative Agents for Deliberation',                     // the study at the Media Lab (PlaceLab)
    year: 2026, place: 'Cambridge, US',
    description: 'The people of a building become avatars with memory. They move through the Media Lab third floor, meet in the common spaces and deliberate about a concrete question, such as where to move within the building.',
    image: 'Images/projects/placelab-simulation.jpg',
    video: 'Images/projects/placelab-axo-to-plan.mp4',          // the tile plays this, silently, while it is on screen
    link: '',
    tags: ['Design', 'Research'],
    aka: ['Generative Agents for Social Interaction in Spaces', 'PlaceLab', 'Generative Agents Media Lab'],

    id: 'generative-agents-media-lab',
    story: {
      subtitle: 'PlaceLab · the people of a building, deliberating as agents',
      intro: 'PlaceLab is a system of generative agents: the people of a building become avatars that deliberate about a concrete question, for example where to move within the building. It has three parts: profile, simulation and report. The first version ran with the students of one class.',
      chapters: [
        {
          title: 'Profile',
          text: 'You find yourself in the class roster and your profile card appears: your project, what you know about, what you are interested in. It comes from the weekly projects of the class, so nothing is written by hand. Then you build your avatar. The important step is consent: a profile only enters the simulation if its owner accepts.',
          video: CLASS('assets/week08-placelab-demo.mp4'),
          caption: 'Screen recording: the profile, the avatar, the consent button and the simulation'
        },
        {
          title: 'Simulation',
          text: 'The simulation runs on the floor plan of the Media Lab third floor. The students enter as characters with memory and move only through the common spaces: the classroom, the Foodcam corridor, the atrium, the café. Nothing is scripted: when two of them meet they talk, they cross what they bring — project, interests, skills — and the ideas come out of the conversations, recorded line by line as they happen.',
          image: 'Images/projects/placelab-simulation.jpg',
          caption: 'The simulation on the third floor, with the conversations on the right'
        },
        {
          title: 'Report',
          text: 'Over the days the simulation lasts, the report shows who talked to whom, how many conversations and ideas were born, and the timeline of each day.',
          image: CLASS('assets/week08-report.webp'),
          caption: 'The report: who talked to whom and the timeline of conversations'
        },
        {
          title: 'The whole Media Lab',
          text: 'Next, the whole Media Lab. A simulation, a game: synthetic agents, built from what each person at the Media Lab puts on their page, move through the building for several days. We want to see how they might interact and whether new ideas come out of it. We trace each idea: where it comes from and what happens to it.',
          media: [
            { video: 'Images/projects/placelab-axo-to-plan.mp4', poster: 'Images/projects/placelab-axo-to-plan.jpg', loop: true,
              caption: 'From the building to the floor plan' },
            { video: 'Images/projects/placelab-profile-to-simulation.mp4', poster: 'Images/projects/placelab-profile-to-simulation.jpg',
              caption: 'From the profile to the simulation' }
          ]
        }
      ],
      credits: [
        { label: 'Team',     value: 'With Hyungwoon Lee, Maya and Roma Luo' },
        { label: 'Based on', value: 'Generative Agents (Park et al.)' },
        { label: 'Class',    value: 'AI Agents for Cognitive Augmentation, MIT Media Lab, fall 2026' }
      ],
      more: { label: 'the weekly builds', url: CLASS('') }
    }
  },

  {
    title: 'Ask the City',                                 // Mobility Agents, around Kendall Square
    year: 2026, place: 'Cambridge, US',
    description: 'An interactive model to understand mobility data and see how human dynamics change after a change in the city. Every dot is a person with a daily routine, routed on real streets from real travel data.',
    image: 'Images/projects/mobility-agents-tile.jpg',     // the app, with the trips of a morning around Kendall Square
    video: 'Images/projects/mobility-agents-tile.mp4',     // the tile plays this, silently, while it is on screen
    link: '',
    tags: ['Research'],
    aka: ['A Human Dynamics Twin of Cambridge', 'A Contestable Digital Twin of Cambridge', 'Contestable Systems: A Human Dynamics Digital Twin of Cambridge', 'Mobility Agents', 'UX Mobility Sandbox'],

    id: 'ask-the-city',
    story: {
      subtitle: 'Mobility Agents',
      intro: 'Every dot is a person with a daily routine.',
      chapters: [
        {
          title: 'The demo',
          text: 'Mobility Agents runs in the browser. Here 200 dots stand for the 23,260 people who pass through Kendall Square.',
          pair: true,
          media: [
            { video: 'Images/projects/mobility-agents-build.mp4', poster: 'Images/projects/mobility-agents-build.jpg', loop: true,
              caption: '1. Search any neighborhood, choose how many people to simulate and load real travel data, a Replica export with one row per trip. Every trip is routed on real streets.' },
            { video: 'Images/projects/mobility-agents-ask.mp4', poster: 'Images/projects/mobility-agents-ask.jpg', loop: true,
              caption: '2. Talk to the city in plain words. Ask how many people bike today: it counts, and the map shows only those trips, 40 of 200. Ask the opposite and it shows everyone else, on foot, by car, by transit.' }
          ]
        }
      ],
      credits: [
        { label: 'By', value: 'Leticia Izquierdo · City Science, MIT Media Lab' }
      ]
    }
  },

  {
    title: 'Urban Simulacra: Personal Agents That Walk the City',   // the research; “My Digital Twin Walks the City” is the paper (publications)
    year: 2026, place: 'San Francisco, US',
    description: 'Do personal AI agents reason like the people they stand for, or do they only choose the same thing? Thirty people in San Francisco and their AI twins walked the same streets: right route, wrong reasons. With Miguel Ureña-Pliego, Adrian Mora-Carrero and Kent Larson.',
    image: 'Images/projects/agents-walks.png',             // twelve people, twelve walks between the same two points (drawing; map data © OpenStreetMap contributors)
    link: 'https://www.media.mit.edu/posts/leticia-presents-my-digital-twin-walks-the-city-at-dis-2026-in-singapur/',
    tags: ['Cities', 'Research'],
    aka: ['Can an AI Twin Speak for You?', 'Agents for Policy Deliberation', 'My Digital Twin Walks the City', 'My Digital Twin',
          'Civic Proxy: How much do humans and their personal AI agents diverge in Urban Navigation?'],

    /* its own page: the process and the results, with the figures of the paper; the links go at the very end */
    id: 'urban-simulacra',
    story: {
      subtitle: 'How much do people and their personal AI agents diverge?',
      paper: {      // how the page is headed when it is opened from publications
        title: 'My Digital Twin Walks the City: Decisional Symmetry in Human–Agent Urban Navigation',
        venue: 'ACM DIS 2026, Singapore'
      },
      intro: 'Personal AI agents are increasingly proposed as proxies for people in participatory design. Do they reason like the person they stand for, or do they only choose the same thing? In San Francisco we built an AI twin for each of thirty participants and sent both down the same streets.',
      chapters: [
        {
          title: 'Same trip, different routes',
          text: 'Same start, same destination: thirty people, thirty routes. So each participant gets a twin of their own.',
          video: 'Images/projects/digital-twin-30-routes.mp4',
          poster: 'Images/projects/digital-twin-30-routes.jpg',
          loop: true
        },
        {
          title: 'One person, one twin, one walk',
          text: 'We build the twin from the person’s profile: how they move, their age and gender, and what they say they prefer in a street. Person and twin then walk the same route, and we compare two things: whether they took the same path (Cohen’s κ) and whether they gave the same reasons (Jaccard index).',
          image: 'Images/projects/digital-twin-method.png'
        },
        {
          title: 'At every intersection',
          text: 'At each intersection the twin sees the same two street images as the person. It scores them on six perceptions (safe, beautiful, lively, wealthy, less boring, less depressing), reacts with an inner voice, chooses path A or B, and explains the choice with two of nine tags.',
          image: 'Images/projects/digital-twin-intersection.png'
        },
        {
          title: 'An example',
          text: 'Both see the same two streets and both pick A. The person chose it because it is calm and has no cars; the twin, for the greenery and the safety. Same path, no shared reason.',
          image: 'Images/projects/digital-twin-same-street.png'
        },
        {
          title: 'The result',
          text: 'Across 30 people and 74 decisions, twins took the same path as their person more often than chance would (Cohen’s κ = 0.377), but for other reasons: in 49% of the decisions they shared no reason at all, in 42% one, and in only 9% both (Jaccard = 0.24).',
          image: 'Images/projects/digital-twin-result.png'
        },
        {
          title: 'What the twin over-uses and under-uses',
          text: 'Twins lean on greenery, vibrancy and safety more than people do, and under-use calm, sunlight and the absence of cars. People use “no cars”; twins never do.',
          image: 'Images/projects/digital-twin-tags.png'
        },
        {
          title: 'Women and men',
          text: 'Twins match women better than men, in the path (κ .54 against .29) and in the reasons (Jaccard .34 against .19).',
          image: 'Images/projects/digital-twin-by-reason.png'
        }
        /* Held back for now: the recording shows a home address (in the profile, in the “Home” and “Origin”
           fields, as coordinates and on the map). To bring it back, put the comma after the brace above
           and take this out of the comment:
        {
          title: 'The first version of the interface',
          text: 'A short written profile becomes a synthetic person with a daily routine and a route through the city. The street images along the route can be edited with a prompt.',
          video: 'Images/projects/digital-twin-first-interface.mp4',
          poster: 'Images/projects/digital-twin-first-interface.jpg',
          loop: true
        }
        */
      ],
      credits: [
        { label: 'Authors',   value: 'Leticia Izquierdo Garcia, Miguel Ureña-Pliego, Adrian Mora-Carrero, Kent Larson' },
        { label: 'Published', value: 'My Digital Twin Walks the City: Decisional Symmetry in Human–Agent Urban Navigation. ACM DIS ’26 Companion, 194–204' }
      ],
      more: [
        { label: 'read the paper (ACM DIS 2026)', url: 'https://doi.org/10.1145/3802974.3809415' },
        { label: 'the post at the MIT Media Lab', url: 'https://www.media.mit.edu/posts/leticia-presents-my-digital-twin-walks-the-city-at-dis-2026-in-singapur/' }
      ]
    }
  },

  {
    title: 'Virtual Ecosystems',                            // workshop at ETSAM, famalab 2017
    year: 2017, place: 'Madrid, ES',
    description: 'A tool to transform a public space in real time, built in a three-day workshop at the Madrid School of Architecture, to understand how a space changes with each new proposal. The participants programmed their own tokens and the rules by which they relate to the other objects and to the physical space.',
    image: 'Images/projects/virtual-ecosystems-board.jpg',  // the board and its tokens (my photo)
    link: '',
    tags: ['Design', 'Cities'],

    id: 'virtual-ecosystems',
    story: {
      subtitle: 'workshop · famalab 2017, ETSAM',
      intro: 'A three-day workshop to build a tool that transforms a public space in real time, and to understand how a space changes with each new proposal. The space: the terraces of the Rosaleda, at the Madrid School of Architecture.',
      chapters: [
        {
          title: 'Tokens with their own rules',
          text: 'The participants programmed their own tokens, and the rules by which each one relates to the other objects and to the physical space.',
          pair: true,
          media: [                                           // these two and the next two: from the workshop’s page at arenas basabe palacios
            { image: 'Images/projects/virtual-ecosystems-token.jpg',   caption: 'One of the tokens' },
            { image: 'Images/projects/virtual-ecosystems-digital.jpg', caption: 'One of the objects, in the digital model' }
          ]
        },
        {
          title: 'The objects',
          image: 'Images/projects/virtual-ecosystems-objects.jpg',
          caption: 'The objects made by the groups'
        },
        {
          title: 'A game board',
          text: 'A physical board on which to place the situations and operate with them: move, add, rotate. Each token carries a marker. A camera under the table and reacTIVision return every transformation to the digital model.',
          media: [
            { image: 'Images/projects/virtual-ecosystems-board.jpg', caption: 'The board and its tokens' },
            { image: 'Images/projects/virtual-ecosystems-table.jpg', caption: 'The table, with the white model behind it' }
          ]
        },
        {
          title: 'A model that answers',
          text: 'A white model reflects the interventions in real time, while they happen, mainly through projections of the digital model. The objects and their transformations are parametric, made in Rhino and Grasshopper.',
          image: 'Images/projects/virtual-ecosystems-model.jpg',   // (my photo)
          caption: 'The digital model on the laptop, projected onto the white model'
        }
      ],
      credits: [
        { label: 'Workshop', value: 'famalab 2017, Feria de Arquitectura de Madrid · 13–15 Sep 2017 · ETSAM–UPM' },
        { label: 'Teachers', value: 'Leticia Izquierdo · Ignacio Vicens Hualde, José Antonio Ramos Abengozar and Luis Basabe Montalvo (DPA) · Sergio del Castillo Tello, Erika Sánchez, Marta Cariñena and Antón Tejada (miau)' },
        { label: 'Students', value: 'About a dozen, in groups of three' },
        { label: 'Award',    value: 'Famalab prize, shared with the other workshops' }
      ]
    }
  },
  {
    title: 'Affordable Housing for Displaced Communities',
    year: 2015, place: 'Ahmedabad, IN',
    description: 'Urban design and low-cost architecture to settle a community of 2,000 people displaced by metro infrastructure. With Balkrishna Doshi, at the Vastu Shilpa Foundation.',
    image: 'Images/Doshi.jpg',
    link: '',
    tags: ['Cities']
  },

  // ── other scales: objects, wearables, games ──
  {
    title: 'What If Technology Were Built Into What We Wear?',   // the butterfly dress (it was “Urban Butterflies”, then “What Is the Future of Fashion?”)
    year: 2025,
    description: 'What impact can that have, at the scale of one person and at the scale of a city? How do we avoid surveillance and still use it for our benefit? A garment that comes apart, comes with us and gives us light as we walk.',
    image: 'Images/projects/urban-butterflies.jpg',
    video: 'Images/projects/urban-butterflies.mp4',             // the tile plays this, silently, while it is on screen
    link: '',
    tags: ['Design'],
    aka: ['Urban Butterflies', 'What Is the Future of Fashion?'],

    id: 'future-of-fashion',
    story: {
      intro: 'What if intelligence were embedded in all our garments? How would we want that to be? What impact can it have, at the scale of one person and at the scale of a city? How do we avoid surveillance and still use it for our benefit? What if a garment could come apart, come with us along the way and give us light as we walk? Rethinking robotics in a more sensitive way.',
      chapters: [
        {
          title: 'A dress of butterflies that fly',
          text: 'The bodice is fixed, with abstract butterflies. The skirt is made of butterflies that take flight.',
          media: [
            { video: 'Images/projects/urban-butterflies.mp4', poster: 'Images/projects/urban-butterflies.jpg', loop: true,
              caption: '3D simulation of the dress and the movement of the butterflies' }
          ]
        }
      ]
    }
  },
  {
    title: 'The Fly on the Elevator: Situated Agents for Social Connection',   // with Quincy Kuang; the paper is a draft
    year: 2026, place: 'Cambridge, US',
    description: 'A small fly-shaped agent on the wall of the MIT Media Lab elevator that starts brief conversations with the people riding it. It listens, asks which floor you are going to, and decides on the spot what to do, and often that is nothing. With Quincy Kuang.',
    image: 'Images/projects/fly-cast.jpg',                 // the first silicone cast of the fly
    link: '',
    tags: ['Design'],
    aka: ['The Fly on the Elevator', 'The Fly on the Wall', 'A Fly in the Elevator'],

    id: 'fly-on-the-elevator',
    story: {
      intro: 'Elevators force strangers to share a tight space where they usually avoid any kind of interaction. The fly is a small, playful agent on the wall of the cabin that starts brief conversations with the people riding it.',
      chapters: [
        {
          title: 'A ride',
          text: 'Someone steps in and the fly notices them with a small movement. It asks which floor they are going to, and the answer is taken as consent to talk. Then it opens with one sentence and listens. If nobody answers, it goes quiet for the rest of the ride.',
          image: 'Images/projects/fly-ride.jpg',
          caption: 'In the elevator of the MIT Media Lab, 14 December 2026, with the fly running live. In orange, what the fly says; in black, what the rider says.'
        },
        {
          title: 'What the building knows',
          text: 'The whole building passes through its elevators, yet what the building knows, such as what is on each level and which events are on today, does not reach the people moving through it. The fly uses it to start a conversation: the floor each person is going to, the public events in the lab calendar, the foodcam and the weather.',
          image: 'Images/projects/fly-building.jpg',
          caption: 'From the building to two riders in the elevator, the fly on the wall, and the riders after the interaction. In the centre, what the fly draws on.'
        },
        {
          title: 'The body',
          text: 'The inspiration is trompe-l’œil, art that tricks the eye. We designed a mould, 3D printed it and cast the fly in silicone in three colours. It is 18 mm long, 21 mm with its legs, and carries two magnets in its belly, so that it can be moved from behind the panel.',
          image: 'Images/projects/fly-body.jpg',
          caption: 'The mould, exploded and 3D printed; the first cast; and the cast with the magnets in'
        },
        {
          title: 'It decides on the spot',
          text: 'In each ride the fly observes, decides and acts. It chooses among six things: stay quiet, move, play music, greet, say something funny or share a fact. What the riders do next is its feedback: a reply, a laugh, silence. It does not interrupt: if riders are talking to each other or someone is on the phone, only movement.',
          image: 'Images/projects/fly-system.jpg'
        },
        {
          title: 'Behind the panel',
          text: 'A USB microphone is the only sensor: there is a camera that we have not used, for ethical reasons. A Raspberry Pi 5 runs the software and a small speaker is the voice. Three servos move a five-bar linkage whose magnets act through the panel on the silicone fly, in front.',
          media: [
            { image: 'Images/projects/fly-hardware.jpg' },
            { image: 'Images/projects/fly-panel.jpg', caption: 'The parts, behind the panel' }
          ]
        },
        {
          title: 'Before real riders',
          text: 'Before taking it to real riders, we tested it with 30 simulated riders over 180 simulated rides, with a survey before and after each ride. In that simulation, riders left in a slightly better mood with the fly than with no interaction, and the fly chose to stay quiet in more than half of the rides.'
        }
      ],
      credits: [
        { label: 'Team',  value: 'Leticia Izquierdo and Quincy Kuang' },
        { label: 'With',  value: 'Wazeer Zulfikar, Valdemar Danry and Pattie Maes' },
        { label: 'Where', value: 'MIT Media Lab' }
      ]
    }
  },
  {
    title: 'What If One Agent Lived in Several Bodies?',
    year: 2026, place: 'Cambridge, US',
    description: 'KoKoRo: a rooster that helps me keep my attention. It lives in a hat, on my desktop and on a sheet of paper every morning, at home and out in the city.',
    image: 'Images/projects/kokoro-city-egg.jpg',          // the photo of the hat on its egg over an axonometric map of Cambridge (map data © OpenStreetMap contributors)
    link: '',
    tags: ['Design'],
    aka: ['KoKoRo', 'KoKoRo: The Curious Chicken', 'Large Language Objects'],

    /* A page of its own (project.html?id=kokoro): add `id` and `story`.
       Each chapter: { title, text, image, video, caption } — image/video optional. */
    id: 'kokoro',
    story: {
      subtitle: 'KoKoRo',
      intro: 'KoKoRo is a rooster. It is one agent with one persona that lives in different places — a hat, the corner of my screen, a sheet of paper — and its job is to protect my attention, at my desk and out in the city.',
      chapters: [
        {
          title: 'The hat and the egg',
          text: 'KoKoRo started as a garment. A hat records, when I ask, the small curiosities of the day: a question, a doubt, the moment around it. Back home the hat goes on its nest, an egg, and I can return to those moments by talking to it. The chicken gathers curiosities; the egg helps them hatch.',
          pair: true,
          media: [
            { image: 'Images/projects/kokoro-city.png',
              caption: 'Out in the city: the hat records a curiosity when I ask, one egg each. Cambridge, around the Media Lab · map data © OpenStreetMap contributors' },
            { image: 'Images/projects/kokoro-hat-egg.jpg',
              caption: 'Back home, the hat on its nest · Spring 2026 · with Lucy Li, Sarah Barreto Ornellas and Seungwook Han' }
          ]
        },
        {
          title: 'In the city',
          text: 'Out in the city KoKoRo lives in a cap. It logs a thought when I ask and answers quick questions in one sentence — do I have time for a coffee before my train? — so I do not take out my phone. On purpose, it does not hold back-and-forth conversations.',
          image: 'Images/projects/kokoro-cap-prototype.jpg',
          caption: 'The cap prototype: (a) the base, (b) the cap with sensors on its base'
        },
        {
          title: 'The idea, as a comic',
          text: 'In the fall KoKoRo became an attention filter: one rooster in two bodies, a widget on my desktop for work and a cap for the city.',
          pair: true,
          media: [
            { image: 'Images/projects/kokoro-comic-desk.jpg',
              caption: 'At my desk. While I work, other tasks and curiosities come up; I open windows, enter a loop and end up overwhelmed. KoKoRo sits in a corner: I call it and it does the task in parallel, or answers about what is on my screen.' },
            { image: 'Images/projects/kokoro-comic-city.jpg',
              caption: 'Out in the city. The screen closes and KoKoRo comes with me in the cap: “Time for a coffee before the train?” Back home I can ask about a curiosity from the way.' }
          ]
        },
        {
          title: 'On my desktop',
          text: 'It sleeps in the bottom-right corner of my screen until I say “Hey Kokoro”. Then it adds an event to my calendar or drafts an email in the background, without me opening another app — it never sends anything without my confirmation. It can also translate or answer a question about whatever I highlight on the screen.',
          video: CLASS('assets/week03-kokoro-demo.mp4'), poster: 'Images/projects/kokoro-desktop-poster.jpg',
          caption: 'The desktop widget'
        },
        {
          title: 'It lays eggs',
          text: 'Each pixel egg around the widget is something I still have to do: a cream egg for every important email I have not read yet, a green one for every event of today that has not happened. They disappear by themselves when the thing is done.',
          pair: true,
          media: [
            { image: 'Images/projects/kokoro-nest.jpg', caption: 'KoKoRo and his nest of pixel eggs' },
            { image: 'Images/projects/kokoro-eggs.jpg', caption: 'On the screen: cream eggs for emails, a green one for an event' }
          ]
        },
        {
          title: 'My morning, on paper',
          text: 'Every morning KoKoRo prints one sheet with my day, so I do not start it looking at my phone. It reads the weather, my calendar and my mail and picks what matters. The sheet carries the same eggs — cream in front of each mail to answer, green in front of each event — to cross out by hand. Before printing it asks the printer whether it is ready; afterwards it asks whether the page really came out.',
          pair: true,
          media: [
            { image: 'Images/projects/kokoro-morning-panel.jpg',
              caption: 'The morning starts in bed: “KoKoRo, what’s my day looking like?”' },
            { video: 'https://d8j0ntlcm91z4.cloudfront.net/user_3EDviwGyzb3az7gja9QGxw9EfUw/hf_20261109_215713_1362a2af-a8b3-44e7-a411-de6fff1149ba.mp4',
              poster: 'Images/projects/kokoro-printer.jpg', loop: true,
              caption: 'The answer comes out of the printer: the ticket with the eggs. Panel and animation generated in Higgsfield from my comic and the KoKoRo sprite.' },
            { image: 'Images/projects/kokoro-ticket.jpg',
              caption: 'The ticket: a cream egg in front of each mail to answer, a green egg in front of each event' },
            { image: 'Images/projects/kokoro-elle-morning.jpg',
              caption: 'The morning paper, printed on Nov 14. The events, the mail and the photo are blurred; the eggs are not.' }
          ]
        },
        {
          title: 'Does it help?',
          text: 'A first test on myself. I measured my attention while working, with and without KoKoRo: six small tasks such as translating a paragraph, adding a calendar event or drafting an email, 23 episodes in total. With KoKoRo I never left my document: 0 app switches and 0 seconds away. By hand: 1.4 switches and 21 seconds away on average, more than twice the time (45 s against 18 s) and a higher self-reported mental load (5.2 against 1.2). KoKoRo got 94% of the tasks right; by hand, 100%.',
          image: 'Images/projects/kokoro-pertask.jpg',
          caption: 'Per-task results: time, attention away from the document and correctness'
        },
        {
          title: 'Next: around the home',
          text: 'The cycle starts in private: I wear KoKoRo out and I bring it home. That part is built, as a cap. The next proposal is a constant ambient presence at home, from small interactions in places like the bathroom mirror to the home as a whole.',
          image: 'Images/projects/kokoro-next.jpg'
        }
      ],
      credits: [
        { label: 'Hat and egg',  value: 'With Lucy Li, Sarah Barreto Ornellas and Seungwook Han — Large Language Objects, MIT, 2026' },
        { label: 'Agent',        value: 'AI Agents for Cognitive Augmentation, MIT Media Lab, fall 2026' }
      ],
      more: { label: 'the weekly builds', url: CLASS('') }
    }
  },
  {
    title: 'How Do We Use Physical Things to Transmit Data Over Long Distances?',
    year: 2023, place: 'Cambridge, US',
    description: 'ORILUM: lamps that let you say “I’m thinking of you” with a touch. Two connected lamps with a kinetic origami surface that responds to touch with motion and light.',
    image: 'Images/projects/orilum-hands.jpg',
    focus: '50% 68%',           // a tall photo: keep the two lamps in view
    link: 'https://fab.cba.mit.edu/classes/863.22/CBA/people/Leticia/final.html',
    tags: ['Design'],
    aka: ['ORILUM: Kinetic Origami for Remote Interaction', 'ORILUM']
  },
  {
    title: 'What If Our Hair Could Sense and Transmit Data?',
    year: 2022, place: 'Cambridge, US',
    description: 'HairIO uses hair-based sensors to detect and transmit data.',
    image: 'Images/projects/hairio.jpg',
    link: MIT('hairio-an-unobtrusive-non-verbal-communication-device'),
    tags: ['Design'],
    aka: ['HairIO: Enhancing Non-Verbal Communication', 'HairIO', 'HairIO: A Discreet Wearable Device for Realistic Tactile Sensation']
  }
];

// older name, kept so nothing that still reads it breaks
const FEATURED_PROJECTS = PROJECTS;

/* HIDDEN_PROJECTS — projects from the Google Sheet that should NOT appear on the site,
   written as they are titled in the sheet. */
const HIDDEN_PROJECTS = [
  'San Francisco Lab (in development)',
  'City Science Lab @ San Francisco (in development)',
  'City Science Lab @ San Francisco',
  'Train Surfers',
  'Train Surfers: A survival game about hanging on to a moving train'
];

/* EVENTS shown as tiles (talks, workshops, exhibitions with a photo).
   The rest of the talks and workshops come from the Google Sheet as a list.
     { title, where, kind, year, image, focus, link, tags, aka, onlyFiltered }
   focus: which part of the photo stays in view when the tile crops it ('50% 12%' = near the top).
   aka: other names the same event has in the sheet, so it is not listed twice.
   onlyFiltered: true — a project that is also an exhibit: it stays among the
   projects under "all", and joins these tiles under "exhibits & events".    */
const EVENTS = [
  {
    title: 'Architecture MasterPrize: Honorable Mention',
    where: 'Chaal: Light in the Desert · with Thomas S. Lengeling',
    kind: 'award', year: 2026,
    image: 'Images/projects/chaal-night.jpg',
    link: 'https://architectureprize.com/winners/winner.php?id=15069&mode=hm&compID=12818',
    tags: []                                               // a tile under "all" only
  },
  {
    title: 'Transforming Cities: AI for a Human-Centered Future',
    where: 'TEDxBoston: Countdown to AGI · watch the talk',
    kind: 'tedx talk', year: 2023,                          // 6 March 2023
    image: 'Images/projects/tedx-stage.jpg',               // a wider frame of the talk: the stage behind, me less close
    focus: '88% 50%',
    link: 'https://www.youtube.com/watch?v=yn4VoRG0WVk',
    tags: ['Exhibits & Events']
  },
  {
    title: 'The Community Carbon Impact',
    where: 'Museum of Science, Boston',
    kind: 'exhibit', year: 2024,
    image: 'Images/20241116_NAHM_AM_146.png',
    link: MIT('the-community-carbon-impact'),
    tags: ['Exhibits & Events'],
    onlyFiltered: true
  },
  {
    title: 'Reimagining Mobility: Unlocking Open Data in Gipuzkoa',
    where: 'City Science Lab @ Gipuzkoa and MUBIL · San Sebastián, Gipuzkoa · Dec 2023',
    kind: 'talk', year: 2023,
    image: 'Images/projects/gipuzkoa-talk.jpg',            // my talk at MUBIL
    focus: '50% 30%',
    link: 'https://www.media.mit.edu/posts/mit-team-meets-with-local-stakeholders-to-discuss-research-lines-for-the-city-science-gipuzkoa-collaboration/',
    tags: ['Exhibits & Events']
  },
  {
    title: 'Madrid 2050: Design Future Thinking',
    where: 'Madrid International Urban Forum, COAM · 9–11 Dec 2025',
    kind: 'talk', year: 2025,
    image: 'Images/projects/madrid-2050.jpg',
    link: 'https://www.media.mit.edu/events/madrid-2050-design-future-thinking/',
    tags: ['Exhibits & Events']
  },
  {
    title: 'Cities in Transition Summit',
    where: 'City Science Summit 2025 · Teatro Biobío, Concepción, Chile · 7–9 Oct 2025 · workshop on strategic grazing for wildfire prevention',
    kind: 'event', year: 2025,
    image: 'Images/projects/cities-in-transition-summit.jpg',
    aka: ['City Science Summit Concepción: Cities in Transition', 'City Science Summit Concepción'],
    link: 'https://www.media.mit.edu/events/city-science-summit-2025-concepcion/',
    tags: ['Exhibits & Events']
  },
  {
    title: 'Reimagining Zoning Through Participatory Design',
    where: 'City Science Fair · San Francisco · 24–26 Sep 2025',
    aka: ['City Science Fair SF: Reimagining Zoning Through Participatory Design', 'City Science Fair SF'],
    kind: 'event', year: 2025,
    image: 'Images/projects/city-science-fair.jpg',
    link: 'https://www.media.mit.edu/events/community-engagement-in-san-francisco-reimagining-zoning-through-participatory-design/',
    tags: ['Exhibits & Events']
  },
  {
    title: 'Climate Week NYC: Exploring New Paths for Cities',
    where: 'Community Carbon Impact Calculator at the MIT Innovation Showcase, with Gabriela Bila · New York · 24 Sep 2025',
    kind: 'event', year: 2025,
    image: 'Images/NYClimate.png',
    link: 'https://www.media.mit.edu/events/city-science-nyc-climate-week/',
    aka: ['Community Carbon Impact Calculator', 'City Science @ NYC Climate Week'],
    tags: ['Exhibits & Events']
  },
  {
    title: 'Making Family Zoning Visible in San Francisco',
    where: 'San Francisco · MIT Media Lab',
    kind: 'workshop', year: 2025,
    image: 'Images/SF-talk.png',
    focus: '50% 12%',           // keep the faces in view when the tile crops the photo
    link: 'https://blog.archive.org/event/visualizing-family-zoning-a-city-science-fair/',
    tags: ['Exhibits & Events']
  },
  {
    title: 'ICT for Safer Cities',
    where: 'becoming, Spanish Pavilion · 16th Venice Architecture Biennale · Venice · 2018',
    kind: 'exhibit', year: 2018,
    image: 'Images/projects/venice-pavilion.jpg',          // the pavilion, inside
    tags: ['Exhibits & Events']
  }
];

/* TALKS — talks and events to list that are not in the Google Sheet.
   They join the list under the event tiles.
     { year, kind, title, where, link }                                   */
const TALKS = [
  { year: 2025, kind: 'talk', title: 'La reapropiación ciudadana del espacio público. UN Habitat', where: '#HábitatLatamGDL — Guadalajara, MX' },
  { year: 2025, kind: 'featured', title: 'Community-based modelling for Climate Action', where: 'COP30, City Science Network — Belém, BR' },
  { year: 2024, kind: 'talk', title: 'From Datasets to Places: Generative AI', where: 'Wentworth Institute of Technology — Boston, US' },
  { year: 2024, kind: 'talk', title: 'Community-based modelling', where: 'UdeG City Science Research — Guadalajara, MX' },
  {
    year: 2024, kind: 'talk',
    title: 'How do Communities (Re)design Cities? Collective Data for Human-Centric Environments',
    where: 'Student Lightning Talks, City Science Network Lecture Series — MIT Media Lab',
    link: 'https://www.media.mit.edu/events/student-lightning-talks-presented-by-mit-city-science/'
  }
];

/* NEWS — posts about the work, listed with the press.
     { year, kind, title, source, link }   — kind: 'news' (default) or 'press' */
const NEWS = [
  {
    kind: 'featured',                                   // not my project: listed, not shown as a publication
    title: 'MetaCity text-to-KPI: Urban Indicator Extraction System',
    source: 'MIT Media Lab, City Science',
    link: 'https://www.media.mit.edu/projects/metacity-text-to-kpi/overview/'
  },
  {
    year: 2018, kind: 'press',
    title: 'Un parque de Pradolongo para las mujeres',
    source: 'Diario de Madrid — Ayuntamiento de Madrid',
    link: 'https://diario.madrid.es/usera/2018/06/06/un-parque-de-pradolongo-para-las-mujeres/'
  },
  {
    year: 2023, kind: 'press',
    title: 'Technology can help make cities less hostile',
    source: 'Diario de Ávila',
    link: 'https://www.diariodeavila.es/noticia/zc6c27059-d84a-bf31-3ea6a53aa2fc391d/202304/la-tecnologia-puede-ayudar-a-hacer-ciudades-menos-hostiles'
  },
  {
    year: 2023, kind: 'press',
    title: 'AI to improve people’s lives',
    source: 'COPE Radio',
    link: 'https://www.cope.es/emisoras/castilla-y-leon/avila-provincia/noticias/abulenses-que-trabajan-con-inteligencia-artificial-para-mejorar-vida-las-personas-20230330_2634040'
  },
  {
    year: 2026, kind: 'press',
    title: 'darkmatter TL;DR #25: On the future of peri-urban infrastructure development in the age of datacenters and AI',
    source: 'darkmatter — an issue on Leticia Izquierdo’s research',
    link: 'https://darkmatter754265.substack.com/p/darkmatter-tldr-25'
  },
  {
    year: 2026,
    title: '“Chaal” receives Honorable Mention at the 2026 Architecture MasterPrize',
    source: 'MIT Media Lab',
    link: 'https://www.media.mit.edu/posts/leticia-izquierdo-and-thomas-sanchez/'
  },
  {
    year: 2026,
    title: 'Leticia Izquierdo presents “My Digital Twin Walks the City” at DIS 2026 in Singapore',
    source: 'MIT Media Lab',
    link: 'https://www.media.mit.edu/posts/leticia-presents-my-digital-twin-walks-the-city-at-dis-2026-in-singapur/'
  },
  {
    year: 2025,
    title: '“Chaal” won First Prize to design the public space for Ghaf Woods, Dubai',
    source: 'MIT Media Lab',
    link: 'https://www.media.mit.edu/posts/leticia-izquierdo-and-thomas-sanchez-won-first-prize/'
  }
];


/* PRESS_LINKS — links for press rows of the Google Sheet that have no link there.
   Title exactly as in the sheet → URL. (Filling the Link column of the sheet does the same.) */
const PRESS_LINKS = {
  'Will There Be Sustainable Cities?': 'https://becarios.fundacionlacaixa.org/en/web/guest/stories/ciudades-sostenibles-un-reto-para-el-2030',
  'Las ciudades del Futuro - "The Cities of the Future"': 'https://becarios.fundacionlacaixa.org/en/web/guest/stories/las-ciudades-del-futuro'
};

/* AWARDS — listed with the news and press. When this list has entries it is
   used instead of the awards in the Google Sheet.
     { year, title, where, link }                                         */
const AWARDS = [
  {
    year: 2026,
    title: 'Honorable Mention, Architecture MasterPrize',
    where: '“Chaal: Light in the Desert”, with Thomas S. Lengeling — MIT Media Lab',
    link: 'https://architectureprize.com/winners/winner.php?id=15069&mode=hm&compID=12818'
  },
  {
    year: 2025,
    title: 'First Prize, Canopy Competition',
    where: 'MITxMAF Ghaf Woods Development — Dubai, AE'
  },
  {
    year: 2023,
    title: 'Holcim Scholarship Fellow',
    where: 'Holcim Foundation — Madrid, ES'
  },
  {
    year: 2022,
    title: 'Norman Foster Foundation Workshop Scholarship',
    where: 'Cities: Affordable Housing Workshop, with the support of the Holcim Foundation — Madrid, ES',
    link: 'https://normanfosterfoundation.org/educational/norman-foster-foundation-workshop-scholarships/'
  },
  {
    year: 2022,
    title: 'La Caixa Postgraduate Fellowship (2023–2025)',
    where: 'La Caixa Foundation — Cambridge, US'
  },
  {
    year: 2017,
    title: 'Instant House Award',
    where: 'Nomad housing — Rho Milano Biennial Fair Exhibition, Milan, IT'
  },
  {
    year: 2017,
    title: 'Minister of Development Award',
    where: 'Spanish Government — undergraduate thesis “ICT Tools for Safer Communities”, selected to represent Spain at the Venice Biennale 2018'
  }
];

/* COLLABORATORS — institutions the work was done with, shown as one line of names
   after the education list. Add or remove names freely.                     */
const COLLABORATORS = [
  'MIT Media Lab',
  'UNESCO Chair on Gender Equality Policies, UPM',
  'UN Women',
  'Inter-American Development Bank',
  'Norman Foster Foundation',
  'Museum of Science, Boston',
  'Majid Al Futtaim',
  'PIX Moving',
  'EIT Climate',
  'Harvard Kennedy School',
  'Basque Culinary Center',
  'Shanghai University'
];

/* EDUCATION — the list at the very end of the home page.
     { year, title, where, link }                                          */
const EDUCATION = [
  { year: '2023–2027', title: 'PhD Candidate', where: 'Massachusetts Institute of Technology' },
  { year: '2020–21', title: 'Master’s in Architecture (MArch)', where: 'Polytechnic University of Madrid (UPM)' },
  { year: 2018, title: 'M.Sc. Advanced Computation Design', where: 'Polytechnic University of Madrid (UPM)' },
  { year: '2011–2016', title: '5-year Bachelor of Science in Architecture and Urban Planning', where: 'Polytechnic University of Madrid (UPM)' },
  { year: 2015, title: 'Exchange Student — master studio “Constructing an Archive”, published as a book', where: 'Aarhus School of Architecture' }
];

const TEACHING = [
  { date: '2026–27',      title: 'AI for Architecture and Engineering', detail: 'Postgraduate programme — lecturer', where: '' },
  { date: '25 Sep 2026',  title: 'Human Experience in Current and Future Cities', detail: 'With Kent Larson', where: 'Norman Foster Institute · Master’s Programme on Sustainable Cities, Madrid' },
  { date: 'Fall 2026',    title: 'Inspiring Futures', detail: 'Guest lecturer — urban science readings of 40 years of Media Lab provocations', where: 'MIT Media Lab · MAS.552 City Science' },
  { date: 'Jul 2026',     title: 'NFI Students × MIT — tutor', detail: 'Tutoring NFI students on their research in Mexico', where: 'Norman Foster Institute · Master’s Programme on Sustainable Cities, Madrid' },
  { date: '8 May 2026',   title: 'Visualization of Possible Futures', detail: 'Designed and facilitated', where: 'Norman Foster Institute · Master’s Programme on Sustainable Cities, Madrid' },
  { date: 'Spring 2026',  title: 'A Manifesto for Dynamic Urbanism', detail: 'Guest lecturer — community-based data and bottom-up agent-based behavioral models', where: 'MIT Media Lab · MAS.552 City Science' },
  { date: '5 Sep 2025',   title: 'Map, Imagine, Rehearse: Immersive Space & Experiential Data', detail: '', where: 'Norman Foster Institute · Master’s Programme on Sustainable Cities, Madrid' },
  { date: 'Fall 2025',    title: 'Beyond Zoning: Towards a New Urban Operating System', detail: 'Guest lecturer — AI agents as human participants? How can we scale community engagement?', where: 'MIT Media Lab · MAS.552 City Science' },
  { date: 'Sep–Oct 2025', title: 'Urban Biometrics (Vital Cities): Sensing the City', detail: 'Two-week workshop, co-led with Direct Tomorrow Lab', where: 'Shanghai' },
  { date: 'Aug 2025',     title: 'AI visualization workshop in San Francisco (Midjourney)', detail: 'Online — trainer', where: 'Maker City / City Science Lab SF' },
  { date: 'May 2024',     title: 'Urban Neuroscience and Design: Approaches to City Planning', detail: 'Speaker and lecturer', where: 'Twinning (Cultural Brains), Shanghai University' },
  { date: 'Nov 2023',     title: 'Spatial UX', detail: 'Invited lecturer', where: 'Columbia University' },
  { date: 'Spring 2020',  title: 'City Science: Settlements Without', detail: 'Teaching assistant — data collection in informal settlements', where: 'MIT Media Lab · MAS.552 City Science', whereNote: 'With Norman Foster' },
  { date: 'Sep 2017',     title: 'Virtual Ecosystems: Fiducial Tokens to Transform a Public Space in Real Time', detail: 'Three-day workshop — teacher, with miau', where: 'famalab 2017 · ETSAM, Polytechnic University of Madrid' },
  { date: '2016–17',      title: 'Urban Planning for Equality in Diversity · ICT tools for design', detail: 'Teaching assistant, Master’s and postgraduate programme in Gender, Technology and Leadership, with Inés Sánchez de Madariaga', where: 'Polytechnic University of Madrid' },
  { date: '',             title: 'Sensing the City Together: Interactive Media Workshop', detail: 'Platforms to collect data on how people experience the city, and a discussion with the tool', where: 'Medialab Prado, Madrid' }
];
