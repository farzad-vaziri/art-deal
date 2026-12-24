export const brand = 'Art Deal';
export const shows = [
  {
    slug:'gardens-of-memory', title:'Gardens of Memory', top:'Gardens of', bottom:'Memory',
    theme:'Persia, India and the imagined landscape', art:'garden',
    note:'An orchard can be a private refuge, a place to hold court or a landscape imagined from a great distance. What does a painter let us see beyond the garden wall?',
    story:'Begin at the edges of these paintings. A cropped terrace, the line of a carpet or a gap between trees sets out a route for the eye. Moving from Tabriz to the Punjab Hills, this proposed exhibition pairs intimate gatherings with scenes of royal ceremony.',
    works:['m38009','m446580','m452168'], series:'garden', focus:'Painting and manuscript art'
  },
  {
    slug:'the-geometry-of-silence', title:'The Geometry of Silence', top:'The Geometry', bottom:'of Silence',
    theme:'Abstraction, repetition and the architecture of form', art:'geometry',
    note:'What happens to a pattern when we see just one piece of it? A single star from a tiled wall gives this exhibition its starting point.',
    story:'Look first at the rim of the tile and imagine the missing neighbours. Then step back from Seurat’s riverbank and watch individual marks settle into planes of light. Two very different surfaces ask us to complete an image by looking.',
    works:['m450436','m438015'], series:'silence', focus:'Ceramics and abstraction'
  },
  {
    slug:'traces-of-elsewhere', title:'Traces of Elsewhere', top:'Traces of', bottom:'Elsewhere',
    theme:'Identity, displacement and the landscapes we carry', art:'traces',
    note:'Sometimes the strongest memory of a place is a movement. A curtain lifts, a field bends or a figure shifts at the edge of a room.',
    story:'This study for a photography and painting exhibition puts a view from an imagined coastal home beside two landscapes. One stretches to the horizon. In the other, a terrace holds the viewer at a distance. Each offers a different way of remembering a place.',
    works:['m436535','m38009'], series:'traces', focus:'Photography and painting'
  },
  {
    slug:'borrowed-worlds', title:'Borrowed Worlds', top:'Borrowed', bottom:'Worlds',
    theme:'A paper city between London and the Middle East', art:'borrowed-0',
    note:'A Qajar gentleman steps off a portrait and into the London rain. Across town, a man in a top hat has taken up rather too much room in a Persian garden.',
    story:'These six imagined collages swap the figures in court portraits, family photographs and advertisements. Look closely at the joins. A shift in scale can turn a guest into an intruder or a household appliance into a crown.',
    works:[] as string[], series:'borrowed', focus:'Collage and photomontage'
  },
  {
    slug:'beautiful-noise', title:'Beautiful Noise', top:'Beautiful', bottom:'Noise',
    theme:'Punk in print, from Cairo to Lahore', art:'noise-0',
    note:'An oud plugs into an amplifier. A pair of silver earrings catches the same hard flash as a safety pin. These are glimpses of an underground scene imagined across several cities.',
    story:'The pictures borrow the rough ink and torn margins of a photocopied zine. A drummer in Cairo shares a page with the restlessness of al-Mutanabbi. On another, a question from Kabir turns a fashion portrait into a direct address.',
    works:[] as string[], series:'noise', focus:'Punk and print culture'
  }
];
export const artists = [
  {slug:'muzaffar-ali', name:'Muzaffar ’Ali', place:'Iran', period:'16th century', art:'m452168', attribution:true,
   text:'A painter associated with the illustrated Shahnama of Shah Tahmasp. In the coronation scene attributed to him, a whole court gathers around a child. Look for the changes in scale that bring the smallest figure to the centre of the story.'},
  {slug:'nainsukh', name:'Nainsukh', place:'Punjab Hills, India', period:'18th century', art:'m38009', attribution:true,
   text:'Nainsukh painted moments in the life of Raja Balwant Singh. In this scene attributed to the artist, architecture separates the seated ruler from the divine couple he imagines. A single terrace holds two worlds.'},
  {slug:'georges-seurat', name:'Georges Seurat', place:'France', period:'1859–1891', art:'m438015', attribution:false,
   text:'Seurat explored how small touches of colour change when seen together from a distance. The stillness of this riverside scene depends on a surface alive with individual marks.'},
  {slug:'vincent-van-gogh', name:'Vincent van Gogh', place:'Netherlands', period:'1853–1890', art:'m436535', attribution:false,
   text:'In his paintings of Provence, Van Gogh returned to the shape of the cypress. Here its dark vertical form draws the eye up from the wheat and into a sky of rolling brushstrokes.'}
];
type Work = [title:string, credit:string, alt:string];
export const works:Record<string,Work> = {
 'borrowed-0':['Borrowed Worlds','AI-generated exhibition collage','A Qajar figure in pink sunglasses above a Persian garden, a London bus and the Elizabeth Tower'],
 'noise-0':['Beautiful Noise','AI-generated exhibition print','A punk singer at a microphone in a cut-paper composition of yellow, magenta and black'],
 "garden-1": [
    "The Water Between",
    "Miniature study · AI-generated",
    "A blue channel cuts through a walled garden towards a lit pavilion at dusk."
  ],
  "garden-2": [
    "The Heron’s Hour",
    "Miniature study · AI-generated",
    "A seated woman in profile looks across a lotus pond towards a white heron."
  ],
  "garden-3": [
    "The Orchard Above",
    "Miniature study · AI-generated",
    "Winged figures gather around a flowering tree against deep blue and gold clouds."
  ],
  "garden-4": [
    "A Thread of Indigo",
    "Miniature study · AI-generated",
    "Camels cross a rocky landscape beneath a distant walled settlement."
  ],
  "garden-5": [
    "A Measure of Water",
    "Miniature study · AI-generated",
    "Musicians and dancers share a tiled courtyard with a pool."
  ],
  "garden-6": [
    "The Simurgh’s Shadow",
    "Miniature study · AI-generated",
    "A great bird with streaming feathers flies above animals and flowering trees."
  ],
  "silence-1": [
    "An Arch Learns to Lean",
    "Abstract study · AI-generated",
    "Coloured slabs interrupt a sequence of arches."
  ],
  "silence-2": [
    "Once a Border",
    "Abstract study · AI-generated",
    "Fragments of a red, blue and ivory carpet pattern float on ochre."
  ],
  "silence-3": [
    "The Missing Neighbour",
    "Abstract study · AI-generated",
    "A blue lattice of ochre and rust stars fades into ivory, leaving a single red diamond."
  ],
  "silence-4": [
    "A Narrow Interval",
    "Abstract study · AI-generated",
    "Rust, plum and midnight-blue arches meet a pale strip of worn plaster."
  ],
  "silence-5": [
    "Four Bodies",
    "Abstract study · AI-generated",
    "Overlapping circles of gold, blue, red and ivory intersect a row of fine parallel lines."
  ],
  "silence-6": [
    "Noon, Reduced",
    "Abstract study · AI-generated",
    "A deep blue diagonal shadow cuts across pale architectural steps."
  ],
  "traces-1": [
    "Salt Line",
    "Photographic study · AI-generated",
    "A faded coastal house stands on an empty stretch of shore."
  ],
  "traces-2": [
    "Between Services",
    "Photographic study · AI-generated",
    "A solitary traveller walks along a wet platform as a train approaches at blue hour."
  ],
  "traces-3": [
    "The Last Glass of Tea",
    "Photographic study · AI-generated",
    "Light falls through lace onto a patterned carpet in an empty Tehran sitting room."
  ],
  "traces-4": [
    "A Second Exposure",
    "Photographic study · AI-generated",
    "An old photograph of two people rests on a sunlit windowsill."
  ],
  "traces-5": [
    "The City from One Roof",
    "Photographic study · AI-generated",
    "A lone figure looks out across rooftops towards distant mountains."
  ],
  "traces-6": [
    "What Was Packed",
    "Photographic study · AI-generated",
    "A worn leather suitcase sits in a patch of sun beside a doorway."
  ],
  "borrowed-1": [
    "A Change in the Weather",
    "Photomontage study · AI-generated",
    "A Qajar dandy in dark glasses walks through London rain past a row of pink umbrellas."
  ],
  "borrowed-2": [
    "Tea at the Wrong Scale",
    "Photomontage study · AI-generated",
    "A man in a top hat takes tea beside a pool in a painted Persian garden."
  ],
  "borrowed-3": [
    "Her Majesty’s Appliances",
    "Photomontage study · AI-generated",
    "A queen in profile is encircled by colourful household goods and cosmetics."
  ],
  "borrowed-4": [
    "The Needle Drops",
    "Photomontage study · AI-generated",
    "A court musician sits on a record among dancers beneath a mirror ball."
  ],
  "borrowed-5": [
    "The Show Kitchen",
    "Photomontage study · AI-generated",
    "Three figures gather around a brass coffee pot as a city spills from an open refrigerator."
  ],
  "borrowed-6": [
    "The Long Way Home",
    "Photomontage study · AI-generated",
    "A London bus passes painted horses and tiers of miniature palace architecture."
  ],
  "noise-1": [
    "Plugged In",
    "Print study · AI-generated",
    "A musician plays a wired oud under stage lights in a yellow and black print."
  ],
  "noise-2": [
    "Silver at Full Volume",
    "Print study · AI-generated",
    "A high-contrast portrait with silver jhumka earrings, industrial chains and magenta paper."
  ],
  "noise-3": [
    "Wind Beneath Me",
    "Print study · AI-generated",
    "A drummer appears over the Cairo skyline in a black, pink and acid-yellow poster."
  ],
  "noise-4": [
    "Private Audience",
    "Print study · AI-generated",
    "A ruler in an ornate headdress wears headphones and a studded jacket."
  ],
  "noise-5": [
    "Feedback",
    "Print study · AI-generated",
    "A guitarist leans into the light amid black and magenta marks."
  ],
  "noise-6": [
    "After the Set",
    "Print study · AI-generated",
    "Four musicians stand together in a narrow lane in a monochrome flash photograph."
  ],
 garden:['Gardens of Memory','AI-generated exhibition illustration','Two deer by a flowering tree and a winding stream, with a turquoise pavilion in the hills'],
 geometry:['The Geometry of Silence','AI-generated exhibition illustration','Vermilion disc and a cream arch above a fan of fine lines on textured blue and ochre planes'],
 traces:['Traces of Elsewhere','AI-generated photographic study','A white curtain lifts through an open window overlooking a coastal town'],
 gallery:['A room for small paintings','AI-generated gallery visualisation','Afternoon light falling on three framed miniatures in an imagined gallery'],
 m38009:['Raja Balwant Singh’s Vision of Krishna and Radha','Attributed to Nainsukh · c. 1745–50','A ruler and a divine couple on either side of a terrace in the Punjab Hills'],
 m446580:['Prince Dara Shiku and Companions Resting','Attributed to India · 19th century','A gathering in a landscape, in ink, opaque watercolour and gold on paper'],
 m452168:['The Coronation of the Infant Shapur II','Attributed to Muzaffar ’Ali · c. 1525–30','A Persian court gathered around an infant in a page from the Shahnama of Shah Tahmasp'],
 m450436:['Star-Shaped Tile','Iran, probably Kashan · 13th–14th century','Eight-pointed ceramic star with blue, turquoise and lustre decoration'],
 m438015:['Gray Weather, Grande Jatte','Georges Seurat · c. 1886–88','Trees framing the bank of the Seine and distant red roofs'],
 m436535:['Wheat Field with Cypresses','Vincent van Gogh · 1889','Wheat, dark cypresses and pale clouds beneath a swirling blue sky']
};
export const museum = (k:string)=>'https://www.metmuseum.org/art/collection/search/'+k.slice(1);

export const captions:Record<string,string> = {
  "garden-1": "At dusk, the last path through the garden is the one made of water.",
  "garden-2": "A small movement on the water is enough to hold an entire court at bay.",
  "garden-3": "A tree takes root in the night sky. Its falling petals could be mistaken for stars.",
  "garden-4": "From high above, the caravan is a line of stitches drawing one ridge towards the next.",
  "garden-5": "The dancers break the symmetry of the courtyard for the length of a song.",
  "garden-6": "Every creature occupies its own patch of ground. Only the Simurgh can see the garden whole.",
  "silence-1": "Remove the columns and an arch starts to read as a gesture.",
  "silence-2": "The carpet comes apart at its edges. A border becomes a motif in its own right.",
  "silence-3": "Where the grid dissolves, the eye continues drawing it.",
  "silence-4": "One fine line of light runs along the foot of the wall, tying the doorways together.",
  "silence-5": "Each circle appears to follow a different clock. The lines briefly bring them into time.",
  "silence-6": "The courtyard has almost disappeared. Its sharpest edge belongs to the sun.",
  "traces-1": "Salt has worked its way into the paint. The house has begun to take on the colour of the sea.",
  "traces-2": "For a few minutes the traveller has an address between two cities.",
  "traces-3": "The tea is still on the table. The room offers no other clue to the length of the absence.",
  "traces-4": "The window lends a new landscape to a small photograph each morning.",
  "traces-5": "The mountains would be easy to draw from memory. It is the nearest street that keeps changing.",
  "traces-6": "The closed case leaves the direction of travel undecided.",
  "borrowed-1": "His brocade and dark glasses are a century apart. London supplies the rain that makes them an outfit.",
  "borrowed-2": "A visitor too large for the garden takes unusual care with his tiny cup.",
  "borrowed-3": "The catalogue offers a modern household one object at a time. The queen has acquired an entire orbit.",
  "borrowed-4": "The tar player holds the centre still while a dance floor spins around him.",
  "borrowed-5": "A family brings its own coffee service to an American showroom. A whole city comes with it.",
  "borrowed-6": "From the upper deck, a commuter can look straight into the painted rooms of a palace.",
  "noise-1": "A cable leaves the oud and runs out of the picture. Imagine the scale of the room at the other end.",
  "noise-2": "Two kinds of metal catch the flash. The sitter meets the question in Kabir’s verse with a steady gaze.",
  "noise-3": "The sticks travel faster than the camera. A line by al-Mutanabbi gives that restless motion a voice.",
  "noise-4": "A court portrait usually lets us read the sitter’s rank. The headphones keep his taste in music a secret.",
  "noise-5": "A smear of ink continues the angle of the guitar beyond its last fret.",
  "noise-6": "One flash catches the band between the heat of the room and the journey home."
};
export const dimensions:Record<string,[number,number]> = {
  "borrowed-0": [
    1942,
    809
  ],
  "borrowed-1": [
    1122,
    1402
  ],
  "borrowed-2": [
    1536,
    1024
  ],
  "borrowed-3": [
    1254,
    1254
  ],
  "borrowed-4": [
    1086,
    1448
  ],
  "borrowed-5": [
    1448,
    1086
  ],
  "borrowed-6": [
    1672,
    941
  ],
  "garden-1": [
    1536,
    1024
  ],
  "garden-2": [
    1122,
    1402
  ],
  "garden-3": [
    1254,
    1254
  ],
  "garden-4": [
    1774,
    887
  ],
  "garden-5": [
    1086,
    1448
  ],
  "garden-6": [
    1536,
    1024
  ],
  "noise-0": [
    1942,
    809
  ],
  "noise-1": [
    1122,
    1402
  ],
  "noise-2": [
    1024,
    1536
  ],
  "noise-3": [
    1086,
    1448
  ],
  "noise-4": [
    1254,
    1254
  ],
  "noise-5": [
    1536,
    1024
  ],
  "noise-6": [
    1672,
    941
  ],
  "silence-1": [
    1122,
    1402
  ],
  "silence-2": [
    1536,
    1024
  ],
  "silence-3": [
    1254,
    1254
  ],
  "silence-4": [
    1672,
    941
  ],
  "silence-5": [
    1024,
    1536
  ],
  "silence-6": [
    1402,
    1122
  ],
  "traces-1": [
    1536,
    1024
  ],
  "traces-2": [
    1122,
    1402
  ],
  "traces-3": [
    1536,
    1024
  ],
  "traces-4": [
    1254,
    1254
  ],
  "traces-5": [
    1024,
    1536
  ],
  "traces-6": [
    1402,
    1122
  ]
};
type Verse = { lang:string, dir:string, quote:string, english:string, by:string, title:string, url:string };
export const verses:Record<string,Verse> = {
  "borrowed-1": {
    "lang": "fa",
    "dir": "rtl",
    "quote": "طرحی نو دراندازیم",
    "english": "Let us devise a new design.",
    "by": "Hafez",
    "title": "Ghazal 374",
    "url": "https://ganjoor.net/hafez/ghazal/sh374"
  },
  "noise-3": {
    "lang": "ar",
    "dir": "rtl",
    "quote": "على قلق كأن الريح تحتي",
    "english": "Restless, as if the wind were beneath me.",
    "by": "Al-Mutanabbi",
    "title": "Baqāʾī shāʾa",
    "url": "https://www.aldiwan.net/poem10117.html"
  },
  "noise-2": {
    "lang": "hi",
    "dir": "ltr",
    "quote": "मोकों कहाँ ढूँढ़े बंदे",
    "english": "Where do you look for me, friend?",
    "by": "Kabir",
    "title": "Mokon kahan dhundhe bande",
    "url": "https://www.hindwi.org/sabad/mokon-kahan-dhundhe-bande-kabir-sabad"
  }
};
