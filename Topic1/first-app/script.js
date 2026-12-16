
/*
JavaScript way of creating HTML elements and appending them to the body of HTML
var h1 = document.createElement('h1');
// h1.textContent = "Hello, World!"; // other option
h1.innerHTML = "<strong>Hello from JS!</strong>";

// console.log(h1); // visible in console of browser
document.body.appendChild(h1); // append h1 to body of html
*/


/*
Library: 
    - React

Framework: 
    - NextJS
    - Angular

    */


import anyName from './app.js'; // anyName is placeholder for default export from app.js
import testName from './test.js';
import { aNumber, aArray } from './app.js';

/* anyName can be any valid identifier */
console.log(anyName); // visible in console of browser
console.log(aNumber); // visible in console of browser
console.log(aArray); // visible in console of browser
console.log(testName); // visible in console of browser