// function App() {
//   return 'Hello';
// }

// export default App;

// Shortcut to create template for functional component
// type rafce and hit enter

import React from 'react'

// Arrow function component
/*
const App = () => {
  return (
    <div id='parent'>
      <h1 id='child1'>App</h1>
      <h3 id='child2'>Hello</h3>
    </div>
  )
}
*/

// Extra Div to show multiple parent divs
// Using this parent and parent2 divs will be siblings and 
// nested inside a blank div and 
// blank div will be nested inside a root div

// Root -> Blank Div -> Parent and Parent2 Divs
/*
const App = () => {
  return (    
    <div>
      <div id='parent'>
        <h1 id='child1'>App</h1>
        <h3 id='child2'>Hello</h3>
      </div>
      <div id='parent2'>
        <h1 id='child1'>App</h1>
        <h3 id='child2'>Hello</h3>
      </div>
    </div>
  )
} 
*/

// React Fragment <> ... </> to show multiple parent divs
// Using this parent and parent2 divs will be siblings and nested inside a root div
// Root -> Parent and Parent2 Divs
const App = () => {
  return (
    <>
      <div id='parent'>
        <h1 id='child1'>App</h1>
        <h3 id='child2'>Hello</h3>
      </div>
      <div id='parent2'>
        <h1 id='child1'>App</h1>
        <h3 id='child2'>Hello</h3>
      </div>
    </>
  )
} 
export default App;
