export const brand = 'Art Deal';
export const shows = [
  {
    slug:'gardens-of-memory', title:'Gardens of Memory', top:'Gardens of', bottom:'Memory',
    theme:'Persia, India and the imagined landscape', art:'garden',
    note:'An orchard can be a private refuge, a place to hold court or a landscape imagined from a great distance. What does a painter let us see beyond the garden wall?',
    story:'Begin at the edges of these paintings. A cropped terrace, the line of a carpet or a gap between trees sets out a route for the eye. Moving from Tabriz to the Punjab Hills, this proposed exhibition pairs intimate gatherings with scenes of royal ceremony.',
    works:['m38009','m446580','m452168'], focus:'Painting and manuscript art'
  },
  {
    slug:'the-geometry-of-silence', title:'The Geometry of Silence', top:'The Geometry', bottom:'of Silence',
    theme:'Abstraction, repetition and the architecture of form', art:'geometry',
    note:'What happens to a pattern when we see just one piece of it? A single star from a tiled wall gives this exhibition its starting point.',
    story:'Look first at the rim of the tile and imagine the missing neighbours. Then step back from Seurat’s riverbank and watch individual marks settle into planes of light. Two very different surfaces ask us to complete an image by looking.',
    works:['m450436','m438015'], focus:'Ceramics and abstraction'
  },
  {
    slug:'traces-of-elsewhere', title:'Traces of Elsewhere', top:'Traces of', bottom:'Elsewhere',
    theme:'Identity, displacement and the landscapes we carry', art:'traces',
    note:'Sometimes the strongest memory of a place is a movement. A curtain lifts, a field bends or a figure shifts at the edge of a room.',
    story:'This study for a photography and painting exhibition puts a view from an imagined coastal home beside two landscapes. One stretches to the horizon. In the other, a terrace holds the viewer at a distance. Each offers a different way of remembering a place.',
    works:['m436535','m38009'], focus:'Photography and painting'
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
