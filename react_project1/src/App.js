import React, { useState } from "react";
import "./App.css";

// importeed greeting and counter display components
import Greeting from "./components/Greeting";
import CounterDisplay from "./components/CounterDisplay";

function App() {
  // declared state variable 'count' with initial value 0
  let [count, setCount] = useState(0);

  // declared variable name holding my name
  let name = "Rapha";

  return (
    <div className="App">
      <div>
        <h1>Hello World</h1>
        <p>My name is {name} and i'm learning REACT</p>
      </div>

      <div className="Greetings">
        <Greeting name="Rapha" />
        <Greeting name="Leon" />
        <Greeting name="Chege" />
      </div>

      <div className="Counter">
        {/* Passing count as a prop to CounterDisplay */}
        <CounterDisplay count={count} />
        <button onClick={() => setCount(count + 1)}>Increase (+1)</button>{" "}
        <br />
        <button onClick={() => setCount(count - 1)}>Decrease (−1)</button>
      </div>

      <div className="Note">
        <h3>
          Difference between <bold>npm</bold> and <bold>npx</bold>
        </h3>
        <p>
          npm is used to install and manage packages in a project, while npx
          lets you run a package directly without installing it globally. For
          example, you’d use npm install to add React to your project, but npx
          create-react-app my-app to quickly set up a new React app without
          extra steps.
        </p>
      </div>
    </div>
  );
}

export default App;
