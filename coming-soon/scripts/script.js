"use strict";

//accessibility enablers

const modes = ["light","dark"];
const fontKeys = ["default", "tahoma", "arial", "verdana", "comic sans", "opendyslexic"];
const fontOverrides = ["", "tahoma", "arial", "verdana", "comic sans ms" ,"opendyslexic"];

let pageFontSizes;

let currentMode = "light";
let modeIndicator = "☼";
let currentFont = "default";
let fontSizeMultiplier = 1;
let letterSpacingMultiplier = 1;
let gifsAnimated = true;

console.log("current font is: " + currentFont);

window.onload=function() {
  const body = document.body;
  console.log(body);
  const footer = document.querySelector("footer");
  console.log(footer);
  
  ////
  //font sizes
  (function() {
    let fontSizes = new Set();
    document.querySelectorAll("*").forEach(function(node) {
      fontSizes.add(window.getComputedStyle(node).getPropertyValue("font-size"));
    });
    pageFontSizes = Array.from(fontSizes).sort(function(a, b) {return parseFloat(a) - parseFloat(b);});
	console.log(pageFontSizes);
  })();
  
  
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
	  footer.style.fontFamily = fontOverrides[fontKeys.indexOf(currentFont)];
	  console.log("sweetch to: " + currentFont);
	}
	fl.onchange = updateFont
  }
  ////
  //font size slider & letter spacing slider
  const fsl = document.getElementById("font-size-sl");
  const fslnum = document.getElementById("font-size-sl-num");
  const lsl = document.getElementById("letter-spacing-sl");
  const lslnum = document.getElementById("letter-spacing-sl-num");
  if(fsl && lsl !== null) {
	console.log(fsl);
	console.log(lsl);
	console.log(fslnum);
	console.log(lslnum);
	fsl.value = fontSizeMultiplier;
	fslnum.textContent = fontSizeMultiplier;
	lsl.value = letterSpacingMultiplier; 
	lslnum.textContent = letterSpacingMultiplier;
	
	function updateSlider() {
      switch (this) {
	    case fsl:
		  fontSizeMultiplier = fsl.value;
		  fslnum.textContent = fontSizeMultiplier;
		  //body.style.fontSize = ;
	      //footer.style.fontSize = ;
		  break;
	    case lsl:
		  letterSpacingMultiplier = lsl.value;
		  lslnum.textContent = letterSpacingMultiplier;
		  break;
	  }
    }
	fsl.onchange = updateSlider;
	lsl.onchange = updateSlider;
  }


  
  
  ////
  //gif animation toggle
  const cl = document.getElementById("gif-checkbox");
  
  if(cl !== null) {
	if(gifsAnimated === true) {
		cl.checked = true;
		console.log("checked");
	} else {
		cl.checked = false;
		console.log("unchecked");
	}
	
	console.log("gifs can be toggled on/off");
	function updateGifs() {
		gifsAnimated = !gifsAnimated;
		console.log("gifs are animated?: " + gifsAnimated);
		if(gifsAnimated === true) {
			cl.value = "on";
		} else {
			cl.value = "off";
		}
	}
	cl.onchange = updateGifs
  }
  ////
  //albums
  const el = document.getElementById("album-zone");
  
  if(el !== null) {
	function byNewestFirst(a, b) {
      if (a.releaseYear > b.releaseYear) {
        return -1;
      }
      if (a.releaseYear < b.releaseYear) {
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