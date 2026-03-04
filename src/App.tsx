import React from 'react';
import logo from './logo.svg';
import './App.css';
import Greeting from './componentss/Greetings';
import Counter from './componentss/Counter';

function App() {
  return (
    <div className="App">
      <Greeting name="Asma" />
      <Counter/>
    </div>
  );
}

export default App;
