import React from "react";

//  we define the props interface : the type of props 
  
interface GreetingProps {
  name: string; // 'name' must be a string
}

//  we add type annotation to the component props
const Greeting = ({ name }: GreetingProps) => {
  return <div>Hello, {name}!</div>;
};


export default Greeting;
