import './App.css';
import Greeting from './components/Greeting';
import Counter from './components/counter';


function App() {
  return (
    <div className="App">

      <div className='Greetings'>
        <Greeting name="Rapha"/>
        <Greeting name="Leon"/>
        <Greeting name="Chege"/>
      </div>

      <div>
        <Counter />
      </div>

    </div>
  );
}

export default App;
