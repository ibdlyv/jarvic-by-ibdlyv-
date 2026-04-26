let start  = document.querySelector(".start")
let stop1 = document.querySelector(".stop")
let h1 = document.querySelector("h1")
let box = document.querySelector(".box")
let body = document.querySelector("body")
let camera = document.querySelector(".camera")
let video = document.querySelector(".video")

let speech = new webkitSpeechRecognition()

start.addEventListener("click", () => {
    speech.start()
})

stop1.addEventListener("click", () => {
    speech.stop()
})

speech.addEventListener("result", (e)=> {
    let ovoz = e.results[0][0].transcript

    if(ovoz == "italic") {
        h1.innerHTML = "<i>" + ovoz +  "</i>"
    }
    else if(ovoz == "strong") {
    h1.innerHTML = "<strong>" + ovoz + "</strong>"
}

    else if(ovoz == "underline") {
        h1.innerHTML = "<u>" + ovoz +  "</u>"
    }
    else if(ovoz == "strike") {
        h1.innerHTML = "<strike>" + ovoz +  "</strike>"
    }
    else {
        box.style.background = ovoz
        h1.textContent = ovoz
    }
})


camera.addEventListener("click", function () {
    navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
        video.srcObject = stream
    })
})

