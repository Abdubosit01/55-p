

let MyFunction = ()=>{

let inp = document.querySelector('input')


let s = new SpeechSynthesisUtterance(inp.value);

s.lang = 'en-En',

s.speed = 1,
s.pitch =  1.20,
window.speechSynthesis.speak(s)

}
























