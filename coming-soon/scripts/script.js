"use strict";

const favAlbums =  [
  {
      "name": "Initiation",
	  "releaseYear": 1975
  },
  {
      "name": "Plastic Beach",
	  "releaseYear": 2021
  },
  {
      "name": "Civilisation",
	  "releaseYear": 2010
  },
  {
      "name": "We're Only in It for the Money",
	  "releaseYear": 1968
  }
];

let sortedReleaseDates = new Array(favAlbums.length);
console.log("empty array length: " + sortedReleaseDates.length);

for (let i = 0; i < sortedReleaseDates.length; i++) {
  console.log(favAlbums[i].releaseYear);
  sortedReleaseDates[i] = favAlbums[i].releaseYear;
};
sortedReleaseDates.sort(function(a, b){return a - b})
console.log(sortedReleaseDates);

console.log(favAlbums.length);
//console.log(Object.keys(favAlbums));
console.log(favAlbums);
//console.log(favAlbums[1].releaseYear);
//console.log(favAlbums.releaseYear);