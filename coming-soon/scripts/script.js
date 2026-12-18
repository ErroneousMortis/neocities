"use strict";

//accessibility enablers

const modes = ["light","dark"];
const fontOverrides = ["default","helvetica","arial","verdana","comic sans"];

let currentMode = "light";
let modeIndicator = "☼";
let currentFont = fontOverrides[0];
let gifsAnimated = true;

console.log("current font is: " + currentFont);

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
      "name": "We're Only in It for the Money",
	  "releaseYear": 1968,
	  "artist": "The Mothers of Invention"
  }
];

function byNewestFirst( a, b ) {
  if ( a.releaseYear > b.releaseYear ){
    return -1;
  }
  if ( a.releaseYear < b.releaseYear ){
    return 1;
  }
  return 0;
}

window.onload=function() {
  //mode toggle
  const tl = document.getElementById("mode-switcher");
  
  if(tl !== null) {
	console.log(tl);
	console.log("mode is: " + currentMode);
    tl.append(modeIndicator);
    tl.addEventListener("click", function (e) {
      console.log(this.className); // logs the className of myElement
      console.log(e.currentTarget === this); // logs `true`
	  toggleMode();
    });
	
	  function toggleMode() {
        if (currentMode === "light") {
          currentMode = "dark";
	      modeIndicator = "☾";
	      console.log("cock");
        } else {
          currentMode = "light";
	      modeIndicator = "☼";
        }
        tl.replaceChildren(modeIndicator);
      }
  }  
  
  //albums
  const el = document.getElementById("album-zone");
  
  if(el !== null) {
	console.log(el);
	for (let i = 0; i < favAlbums.length; i++) {
      let div = document.createElement("div");
	  el.append(div);
	  let h3 = document.createElement("h3");
      div.append(h3);
      h3.append(favAlbums[i].name + " (" + favAlbums[i].releaseYear + ")");
	  let h4 = document.createElement("h4");
      div.append(h4);
      h4.append(favAlbums[i].artist);
    }  	  
  }
}

favAlbums.sort(byNewestFirst);
console.log(favAlbums);