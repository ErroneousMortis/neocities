"use strict";

//accessibility enablers

const modes = ["light","dark"];
const fontOverrides = ["default","helvetica","arial","verdana","comic sans"];

let currentMode = "light";
let modeIndicator = "☼";
let currentFont = fontOverrides[0];
let gifsAnimated = true;

console.log("current font is: " + currentFont);

window.onload=function() {
  ////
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
  ////
  //albums
  const el = document.getElementById("album-zone");
  
  if(el !== null) {
	function byNewestFirst( a, b ) {
      if ( a.releaseYear > b.releaseYear ){
        return -1;
      }
      if ( a.releaseYear < b.releaseYear ){
        return 1;
      }
      return 0;
    }
    favAlbums.sort(byNewestFirst);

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
    console.log(favAlbums);
  }
}