import "bootstrap";
import "./style.css";

let who = ['El perro', 'Mi abuela', 'El cartero', 'Mi pájaro'];
let action = ['se comió', 'orinó', 'aplastó', 'rompió'];
let what = ['mi tarea', 'mi teléfono', 'el coche'];
let when = ['antes de la clase', 'cuando estaba durmiendo', 'mientras hacía ejercicio', 'durante mi almuerzo', 'mientras estaba rezando'];

function excuseGenerator(){
  let randomWho = who[Math.floor(Math.random() * who.length)];
  let randomAction = action[Math.floor(Math.random() * action.length)];
  let randomWhat = what[Math.floor(Math.random() * what.length)];
  let randomWhen = when[Math.floor(Math.random() * when.length)];
  return `${randomWho} ${randomAction} ${randomWhat} ${randomWhen}`;
}

window.onload = function() {

  document.querySelector('#excuse').innerText = excuseGenerator()
};
