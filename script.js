const inputText = document.getElementById("inputText")
const outputText = document.getElementById("outputText")

const sourceLang = document.getElementById("sourceLang")
const targetLang = document.getElementById("targetLang")

const translateBtn = document.getElementById("translateBtn")
const swapBtn = document.getElementById("swap")

const loading = document.getElementById("loading")

const copyInput = document.getElementById("copyInput")
const copyOutput = document.getElementById("copyOutput")

const listenInput = document.getElementById("listenInput")
const listenOutput = document.getElementById("listenOutput")

const charCount = document.getElementById("charCount")
const detectLabel = document.getElementById("detectLabel")
const targetLabel = document.getElementById("targetLabel")

const darkBtn = document.getElementById("darkModeToggle")

function translateText(){

let text = inputText.value
let source = sourceLang.value
let target = targetLang.value

if(text.trim()===""){
outputText.value=""
return
}

loading.style.display="block"

fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`)

.then(response=>response.json())

.then(data=>{

outputText.value = data.responseData.translatedText

loading.style.display="none"

})

.catch(error=>{

console.error(error)

outputText.value="⚠️ Translation failed. Check internet."

loading.style.display="none"

})

}

translateBtn.addEventListener("click",translateText)

document.addEventListener("DOMContentLoaded",translateText)

/* Debounce real-time translation */

let debounceTimer

inputText.addEventListener("input",()=>{

charCount.textContent = inputText.value.length + " / 500"

clearTimeout(debounceTimer)

debounceTimer = setTimeout(()=>{
translateText()
},700)

})

/* Swap languages */

swapBtn.addEventListener("click",()=>{

let temp = sourceLang.value
sourceLang.value = targetLang.value
targetLang.value = temp

})

/* Copy text */

copyInput.addEventListener("click",()=>{
navigator.clipboard.writeText(inputText.value)
})

copyOutput.addEventListener("click",()=>{
navigator.clipboard.writeText(outputText.value)
})

/* Text to speech */

listenInput.addEventListener("click",()=>{

let speech = new SpeechSynthesisUtterance(inputText.value)
speechSynthesis.speak(speech)

})

listenOutput.addEventListener("click",()=>{

let speech = new SpeechSynthesisUtterance(outputText.value)
speechSynthesis.speak(speech)

})

/* Dark mode */

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark")

})

/* Update labels */

sourceLang.addEventListener("change",()=>{

if(sourceLang.value==="auto"){
detectLabel.textContent="Detect Language"
}

if(sourceLang.value==="en"){
detectLabel.textContent="English"
}

if(sourceLang.value==="fr"){
detectLabel.textContent="French"
}

})

targetLang.addEventListener("change",()=>{

if(targetLang.value==="en"){
targetLabel.textContent="English"
}

if(targetLang.value==="fr"){
targetLabel.textContent="French"
}

})
