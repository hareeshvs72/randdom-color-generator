



function changecolor() {

    // automatic create rgb color

    const r = Math.floor(Math.random() * 256)
    const g = Math.floor(Math.random() * 256)
    const b = Math.floor(Math.random() * 256)
//  assign the color to color display 

    colorDisplay.style.background = `rgb(${r},${g},${b})`
    console.log(colorDisplay.style.background)

    // display color code to other

    codeDisplay.innerHTML = colorDisplay.style.background


}

generatecolor.addEventListener("click",changecolor)