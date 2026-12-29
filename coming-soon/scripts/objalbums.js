"use strict";

//albums list
const favAlbums = [
  {
      "name": "Initiation",
	  "releaseYear": 1975,
	  "artist": "Todd Rundgren"
  },
  {
      "name": "Plastic Beach",
	  "releaseYear": 2010,
	  "artist": "Gorillaz"
  },
  {
      "name": "Civilisation",
	  "releaseYear": 2021,
	  "artist": "Kero Kero Bonito"
  },
  {
      "name": "Something/Anything?",
	  "releaseYear": 1972,
	  "artist": "Todd Rundgren"
  },
  {
      "name": "The Red Shoes",
	  "releaseYear": 1993,
	  "artist": "Kate Bush"
  },
  {
      "name": "Big Ideas",
	  "releaseYear": 2024,
	  "artist": "Remi Wolf"
  },
  {
      "name": "Another Light",
	  "releaseYear": 2017,
	  "artist": "Red Vox"
  },
  {
      "name": "「Ｐａｎｔｙ＆Ｓｔｏｃｋｉｎｇ　ｗｉｔｈ　Ｇａｒｔｅｒｂｅｌｔ」Ｔｈｅ　Ｏｒｉｇｉｎａｌ　Ｓｏｕｎｄｔｒａｃｋ",
	  "releaseYear": 2010,
	  "artist": "Various Artists"
  },
  {
      "name": "The Velvet Underground & Nico",
	  "releaseYear": 1967,
	  "artist": "The Velvet Underground & Nico"
  },
  {
      "name": "Hallowed Ground",
	  "releaseYear": 1984,
	  "artist": "Violent Femmes"
  },
  {
      "name": "Violent Femmes",
	  "releaseYear": 1983,
	  "artist": "Violent Femmes"
  },
  {
      "name": "FROOT",
	  "releaseYear": 2015,
	  "artist": "MARINA"
  },
  {
      "name": "Transformer",
	  "releaseYear": 1972,
	  "artist": "Lou Reed"
  },
  {
      "name": "Whatever People Say I Am, That's What I'm Not",
	  "releaseYear": 2006,
	  "artist": "Arctic Monkeys"
  },
  {
      "name": "Red",
	  "releaseYear": 1974,
	  "artist": "King Crimson"
  },
  {
      "name": "Sticky Fingers",
	  "releaseYear": 1971,
	  "artist": "The Rolling Stones"
  },
  {
      "name": "Americana",
	  "releaseYear": 1998,
	  "artist": "The Offspring"
  },
  {
      "name": "Marquee Moon",
	  "releaseYear": 1977,
	  "artist": "Television"
  },
  {
      "name": "The Listening",
	  "releaseYear": 2009,
	  "artist": "Lights"
  },
  {
      "name": "Germ Free Adolescents",
	  "releaseYear": 1978,
	  "artist": "X-Ray Spex"
  },
  {
      "name": "Age of the Exhibitionist",
	  "releaseYear": 2026,
	  "artist": "Rebecca Black"
  },
  {
      "name": "For Your Pleasure",
	  "releaseYear": 1973,
	  "artist": "Roxy Music"
  },
  {
      "name": "Roxy and Elsewhere",
	  "releaseYear": 1973,
	  "artist": "Frank Zappa & the Mothers"
  },
  {
      "name": "One Size Fits All",
	  "releaseYear": 1975,
	  "artist": "Frank Zappa & the Mothers"
  },
  {
      "name": "Chunga's Revenge",
	  "releaseYear": 1970,
	  "artist": "Frank Zappa & the Mothers"
  },
  {
      "name": "The Grand Wazoo",
	  "releaseYear": 1972,
	  "artist": "Frank Zappa & the Mothers"
  },
  {
      "name": "Roxy Music",
	  "releaseYear": 1972,
	  "artist": "Roxy Music"
  },
  {
      "name": "I Love My Computer",
	  "releaseYear": 2025,
	  "artist": "Ninajirachi"
  },
  {
      "name": "Never Turn Your Back on a Friend",
	  "releaseYear": 1973,
	  "artist": "Budgie"
  },
  {
      "name": "Imaginal Disk",
	  "releaseYear": 2024,
	  "artist": "Magdalena Bay"
  },
  {
      "name": "Mercurial World",
	  "releaseYear": 2021,
	  "artist": "Magdalena Bay"
  },
  {
      "name": "Mother",
	  "releaseYear": 1989,
	  "artist": "Various Artists"
  },
  {
      "name": "Super Ghostbusters",
	  "releaseYear": 2018,
	  "artist": "Vargskelethor"
  },
  {
      "name": "Faster Than Sex",
	  "releaseYear": 2026,
	  "artist": "Vargskelethor"
  },
  {
      "name": "Absolutely Free",
	  "releaseYear": 1967,
	  "artist": "The Mothers of Invention"
  },
  {
      "name": "Cross",
	  "releaseYear": 2007,
	  "artist": "Justice"
  },
  {
      "name": "Eusexua",
	  "releaseYear": 2025,
	  "artist": "FKA Twigs"
  },
  {
      "name": "Magdalene",
	  "releaseYear": 2019,
	  "artist": "FKA Twigs"
  },
  {
      "name": "Princess of Power",
	  "releaseYear": 2025,
	  "artist": "MARINA"
  },
  {
      "name": "It Is What It Is",
	  "releaseYear": 2020,
	  "artist": "Thundercat"
  },
  {
      "name": "The Low Spark of High Heeled Boys",
	  "releaseYear": 1971,
	  "artist": "Traffic"
  },
  {
      "name": "Discovery",
	  "releaseYear": 1979,
	  "artist": "Electric Light Orchestra"
  },
  {
      "name": "We're Only in It for the Money",
	  "releaseYear": 1968,
	  "artist": "The Mothers of Invention"
  }
];