// Personal details and project content used to generate every page.
export const profile = {
  name: 'Aakash Dutta',
  title: 'Creative Developer & Motion Editor',
  email: 'techashu219@gmail.com',
  github: 'Aakshcodes',
  location: 'India',
  zone: 'Asia/Kolkata',
  timezone: 'IST',
  availability: 'Open to work',
  work: 'Five projects across creative development and motion editing, from a 3D perfume site to kinetic typography.',
  lab: 'An evolving 3D landscape, a mobile interface and a short product film.',
  introduction: 'I’m Aakash Dutta, a creative developer and motion editor based in India.',
  bio: [
    'I build interactive websites and edit motion pieces. For VAITY / DAME, I put a glass bottle in the browser. For Malang, I cut photographs and type to the rhythm of a song.',
    'I’m open to full-time roles, contract work and freelance projects with teams around the world.',
  ],
}

export const services = [
  {
    title: 'Creative development',
    cover: 'vaity',
    details:
      'I build responsive websites with scroll-driven sequences, interactive product views and small details that respond to the pointer.',
    tags: ['Website development', 'Responsive layouts', 'Scroll interactions'],
  },
  {
    title: 'Motion editing',
    cover: 'malang',
    details:
      'I cut music, type and footage into short films, from a first timing pass to the final sound mix and export.',
    tags: ['Kinetic typography', 'Product films', 'Video editing'],
  },
  {
    title: 'Interactive 3D',
    cover: 'altavia',
    details:
      'I build real-time scenes for the web, from a rotating product to a landscape you can drive through.',
    tags: ['Three.js', 'WebGL scenes', 'Creative coding'],
  },
]

export const questions = [
  [
    'What can you take on?',
    'I build websites and interactive 3D experiences. I also edit short films, product videos and kinetic typography. You can bring me in for a full project or one specific part.',
  ],
  [
    'Do you work with clients outside India?',
    'Yes. I’m based in India on IST (UTC+5:30) and work remotely. We can agree on a regular time to talk and share previews between calls.',
  ],
  [
    'Can I bring an existing design or edit?',
    'Yes. Send the design file, a link to the current build, or a rough cut. Tell me what you want to keep and where you want to take it.',
  ],
  [
    'What kind of interactions do you build?',
    'I work with pointer movement, scrolling and touch. Examples include the 3D perfume bottle in VAITY / DAME and the real-time landscape in Akash World.',
  ],
  [
    'Are you open to full-time, contract or freelance work?',
    'Yes, I’m open to all three. Include the type of role, your team and the timing in your message.',
  ],
  [
    'How do I start a project with you?',
    'Use the contact page or send me an email. A short description, a reference you like and a rough deadline are enough to start.',
  ],
]

export const projects = [
  {
    id: 'vaity',
    name: 'VAITY / DAME',
    type: 'Product website',
    year: 2026,
    desc: 'A fragrance site built around a 3D glass bottle, with a campaign film and a scroll through the scent notes.',
    repo: 'perfume-site',
    site: 'https://aakshcodes.github.io/perfume-site/',
    role: 'Creative development',
    tools: 'React, Three.js, Vite',
    phone: true,
    alt: 'VAITY / DAME perfume bottle in front of a large black wordmark',
    brief:
      'A visitor can’t smell a fragrance through a screen. The site uses the weight of the glass, the color of the sleeve and the movement of light to introduce the perfume.',
    contribution:
      'I built the product page around the 3D bottle and connected the campaign film, fragrance notes and lookbook in one continuous scroll.',
    decisions: [
      [
        'A timeline for the notes',
        'How do you show a scent changing over time?',
        'The accord timeline follows the fragrance from its opening notes through to the base. Scrolling moves the reader through each stage at their own pace.',
      ],
      [
        'A performance ledger',
        'How do people compare the details?',
        'Longevity and projection sit in a compact table with a simple scale. It gives the reader a pause after scrolling through the full-width photography.',
      ],
      [
        'A closing wordmark',
        'How should the page end?',
        'The last screen brings back the oversized serif letters from the opening. Against deep plum, the name is the final image on the page.',
      ],
    ],
    outcome:
      'A single product experience that brings the interactive bottle, campaign films and fragrance notes together on desktop and mobile.',
  },
  {
    id: 'altavia',
    name: 'ALTAVIA',
    type: 'Browser game',
    year: 2026,
    desc: 'An alpine driving time trial in the browser, with changing weather, multiple camera angles and real-time vehicle physics.',
    repo: 'testing-a-game',
    site: 'https://testing-a-game.vercel.app/',
    role: '3D development',
    tools: 'Three.js, Rapier, TypeScript',
    alt: 'ALTAVIA alpine driving simulation in a mountain landscape',
    brief:
      'The goal was to put a mountain drive in a browser tab. A player needs to read the next bend, feel the car respond and keep an eye on the clock.',
    contribution:
      'I brought the route, driving controls, vehicle physics and camera system together in a real-time scene.',
    decisions: [
      [
        'Read the road',
        'What gives the driver a sense of speed?',
        'Guardrails, roadside posts and rows of pines pass at different distances. Their movement helps the player judge speed before looking at the instruments.',
      ],
      [
        'A change in weather',
        'What changes when it snows?',
        'Snowfall softens the mountains and puts more emphasis on nearby road markings. The car stays in full view so the player can still judge its position in a turn.',
      ],
      [
        'Sound follows the drive',
        'How can audio help with steering?',
        'Engine pitch, tire noise and wind change as the car moves. The sounds give a second cue when the tires start to slip.',
      ],
    ],
    outcome:
      'A playable alpine time trial with keyboard and touch controls, weather effects and multiple driving views.',
  },
  {
    id: 'malang',
    name: 'Malang',
    type: 'Kinetic typography',
    year: 2026,
    desc: 'A 27-second lyric edit that cuts between bold type, hanging photographs and strips of film.',
    repo: 'motion-graphics-and-typography',
    folder: 'malang-typography-video',
    video: true,
    role: 'Motion editing',
    tools: 'Remotion, React',
    alt: 'Cutout lyric typography and black-and-white photographs against orange',
    brief:
      'The words need to land with the vocal, then stay on screen long enough to read. This edit uses the rhythm of the song to decide when a line enters, breaks apart and leaves.',
    contribution:
      'I timed the lyrics, arranged the stills and built the transitions between each visual treatment.',
    decisions: [
      [
        'Hang the photographs',
        'Where does the pace slow down?',
        'A photograph swings into the center on a thread. Smaller words settle around it, leaving room for the image to hold through a longer note.',
      ],
      [
        'A moving strip of film',
        'How does the edit build again?',
        'The film strip crosses the frame on a diagonal. The line stays near the center as the images behind it move toward the final title.',
      ],
      [
        'Let the title hold',
        'Where does the motion stop?',
        'The word Malang fills the final frame. The images come back as small prints around the title, linking the last shot to the opening sequence.',
      ],
    ],
    outcome:
      'A 27-second, 1080p typography study. The full edit is available below with playback and sound controls.',
  },
  {
    id: 'prismflow',
    name: 'PrismFlow',
    type: 'Motion design',
    year: 2026,
    desc: 'A short software launch film that moves from a glowing horizon into a dashboard and a mobile workspace.',
    repo: 'motion-graphics-and-typography',
    folder: 'saas-promo-studio',
    video: true,
    role: 'Motion design and editing',
    tools: 'React, Remotion',
    alt: 'PrismFlow dashboard floating above a blue horizon',
    brief:
      'A product tour in just over 24 seconds. The edit starts with a wide shot, brings the viewer into the interface and ends on the product mark.',
    contribution:
      'I assembled the interface sequences, title animation and transitions between desktop and mobile views.',
    decisions: [
      [
        'Start with the horizon',
        'How do you set up a product reveal?',
        'A thin blue arc introduces the space. The dashboard rises above it and becomes the brightest object in the frame.',
      ],
      [
        'Keep one action in focus',
        'How much interface fits in a short shot?',
        'The dashboard gives way to a closer view of one task. Each panel has a moment on its own before the next action begins.',
      ],
      [
        'Frame the phone',
        'How does the mobile view enter?',
        'Angled phones frame the central message. The lighter background separates this sequence from the opening dashboard.',
      ],
    ],
    outcome: 'A complete 1080p software promo with desktop, mobile and logo sequences.',
  },
  {
    id: 'converza',
    name: 'Converza',
    type: 'Agency website',
    year: 2026,
    desc: 'An agency website that shows how an inquiry moves through a sales workflow, from first contact to follow-up.',
    repo: 'converza-solution',
    site: 'https://aakshcodes.github.io/converza-solution/',
    phone: true,
    role: 'Frontend development',
    tools: 'React, TypeScript, Vite',
    alt: 'Converza Solutions home page with a customer inquiry workflow',
    brief:
      'Converza Solutions builds automation and software for businesses. The site walks a visitor through the practical steps of an inquiry so they can see where automation fits.',
    contribution:
      'I developed the responsive frontend, service pages and inquiry flow, including the example workflows on the homepage.',
    decisions: [
      [
        'Show the handoff',
        'What does an automated workflow look like?',
        'An example inquiry sits beside the headline. It follows a lead into a pipeline and gives visitors an immediate example of the service.',
      ],
      [
        'Separate the service paths',
        'How can visitors find the right offer?',
        'The main services have distinct routes, so someone looking for a CRM can move directly to that information.',
      ],
      [
        'Keep the inquiry close',
        'What happens when a visitor is ready?',
        'The same inquiry action appears across the site. It leads to a single form for describing a business and the work it needs.',
      ],
    ],
    outcome:
      'A responsive agency website with service pages, workflow examples and a dedicated inquiry path.',
  },
  {
    id: 'akash-world',
    name: 'Akash World',
    type: 'WebGL experiment',
    year: 2026,
    desc: 'A 3D landscape with procedural trees, rain and a day-to-night cycle you can control.',
    repo: '3d-model-library',
    site: 'https://aakshcodes.github.io/3d-model-library/',
    role: 'Creative development',
    tools: 'Three.js, WebGL',
    alt: 'Akash World, a real-time outdoor scene with trees and a house',
    brief:
      'A study of how a familiar place changes with the time of day. A house and a few trees give the viewer a fixed point while the sky and the weather change.',
    contribution:
      'I built the scene, terrain, weather and lighting presets and added controls for exploring the world.',
    outcome: 'An interactive browser scene with dawn, noon, dusk and night presets.',
  },
  {
    id: 'dermavision',
    name: 'DermaVision AI',
    type: 'Mobile interface',
    year: 2026,
    desc: 'A mobile skincare prototype that brings a daily routine, timers and skin health information into one view.',
    repo: 'derma-vision',
    site: 'https://aakshcodes.github.io/derma-vision/',
    phone: true,
    role: 'Interface development',
    tools: 'JavaScript, HTML, CSS',
    alt: 'DermaVision AI skincare dashboard in a mobile device frame',
    brief:
      'The app brings a routine, its timing and progress into one place. The design uses a short checklist and a phone-sized layout so each step stays easy to find.',
    contribution:
      'I developed the mobile dashboard, including progress states, timers and the camera interface.',
    outcome:
      'A working interface prototype for education and awareness. It does not provide a medical diagnosis.',
  },
  {
    id: 'campaign',
    name: 'Dame in Motion',
    type: 'Product film',
    year: 2026,
    desc: 'A 15-second perfume film exploring the way light travels across glass, metal and packaging.',
    repo: 'perfume-site',
    folder: 'public/media',
    video: true,
    role: 'Motion editing',
    tools: '3D, sound design',
    alt: 'A still from the VAITY / DAME perfume campaign',
    brief:
      'The product film gives the viewer a closer look at the perfume bottle. Lighting and camera movement reveal the edges of the glass and the weight of the cap.',
    contribution:
      'I edited the product sequence and paired the camera moves with a short sound design track.',
    outcome: 'A widescreen, 15-second product film for the VAITY / DAME website.',
  },
]
