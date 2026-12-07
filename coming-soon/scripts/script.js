"use strict";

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
      "name": "Whatever People Say I Am, That's What I'm Not",
	  "releaseYear": 2006,
	  "artist": "Arctic Monkeys"
  },
  {
      "name": "Age of the Exhibitionist",
	  "releaseYear": 2026,
	  "artist": "Rebecca Black"
  },
  {
      "name": "We're Only in It for the Money",
	  "releaseYear": 1968,
	  "artist": "The Mothers of Invention"
  }
]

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
  const el = document.getElementById("album-zone");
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

favAlbums.sort(byNewestFirst);
console.log(favAlbums);

/*

///this code contains failed experiments that i will keep in this commit for later if needed///

//el.innerHTML = "<p>Hello World</p>";

//// empty array with empty objs ////

let albumsSortedByDate = [];
//albumsSortedByDate.length = favAlbums.length;
for (let i = 0; i < favAlbums.length; i++) {
  let obj = {};
  albumsSortedByDate.push(obj);
  albumsSortedByDate[i].name = "";
  albumsSortedByDate[i].releaseYear = null;
};
albumsSortedByDate[0].name = "cock";
albumsSortedByDate[2].releaseYear = 69;

console.log("empty array sorted by date length: " + albumsSortedByDate.length);
console.log(albumsSortedByDate);
//console.log("albumsSortedByDate: " + albumsSortedByDate);

//// non-obj array with the release dates sorted by oldest first ////

let sortedReleaseDates = new Array(favAlbums.length);
//console.log("empty array length: " + sortedReleaseDates.length);

for (let i = 0; i < sortedReleaseDates.length; i++) {
  //console.log(favAlbums[i].releaseYear);
  sortedReleaseDates[i] = favAlbums[i].releaseYear;
};
sortedReleaseDates.sort(function(a, b){return a - b})
console.log(sortedReleaseDates);

//console.log(favAlbums.length);
//console.log(Object.keys(favAlbums));
//console.log(favAlbums);
//console.log(favAlbums[1].releaseYear);
//console.log(favAlbums.releaseYear);

*/