"use strict";

//accessibility enablers

const modes = ["light","dark"];
const fontKeys = ["default","tahoma","arial","verdana","comic sans"];
const fontOverrides = ["", "tahoma", "arial", "verdana", "comic sans ms"];

/* const fontOverrides = [
  {
	"key": "default",
	"styling": ""
  },
  {
	"key": "helvetica",
	"styling": "helvetica, sans-serif;"
  },
  {
	"key": "arial",
	"styling": "arial, sans-serif;"
  },
  {
	"key": "verdana",
	"styling": "verdana, sans-serif;"
  },
  {
	"key": "comic sans",
	"styling": "comic sans ms, cursive;"
  }
]; */

let currentMode = "light";
let modeIndicator = "☼";
let currentFont = fontOverrides[0];
let gifsAnimated = true;

console.log("current font is: " + currentFont);

window.onload=function() {
  const body = document.body;
  console.log(body);
  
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
      } else {
          currentMode = "light";
	      modeIndicator = "☼";
      }
      tl.replaceChildren(modeIndicator);
    }
  }
  ////
  //font overrides
  const fl = document.getElementById("font-override");
  
  if(fl !== null) {
	console.log("font change available");
	for (let i = 0; i < fontOverrides.length; i++) {
	  let op = document.createElement("option");
	  fl.append(op);
	  op.append(fontKeys[i]);
	  op.value = fontKeys[i];
	}
	function updateFont() {
	  currentFont = this.value;
	  console.log("styling: " + fontOverrides[fontKeys.indexOf(currentFont)]);
	  body.style.fontFamily = fontOverrides[fontKeys.indexOf(currentFont)];
	  console.log("sweetch to: " + currentFont);
	}
	fl.onchange = updateFont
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