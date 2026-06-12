import peddiPoster from "../assets/images/peddi.jpg";
import dudePoster from "../assets/images/dude.jpg";
import lovePoster from "../assets/images/love.jpg";
const movies = [
  {
    id: 1,
    title: "PEDDI",
    year: 2009,
    rating: 7.8,
    category: "Sci-Fi",
    poster:peddiPoster,
    description:
      "A marine is sent to Pandora on a unique mission."
    
  },

  {
    id: 2,
    title: "LOVETODAY",
    year: 2010,
    rating: 8.8,
    category: "love",
    poster:lovePoster,
    description:
      "A thief steals information through dream-sharing technology."
  },

  {
    id: 3,
    title: "DUDE",
    year: 2014,
    rating: 8.6,
    category: "love",
    poster:dudePoster,
    description:
      "A team travels through a wormhole in space."
  }
];

export default movies;