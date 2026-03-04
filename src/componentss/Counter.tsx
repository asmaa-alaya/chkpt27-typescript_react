import React, { Component } from 'react';


// define the type of the state
interface CounterState {
  count: number;
} 


// First generic → Props type (none here, so {})
// Second generic → State type
class Counter extends Component<{}, CounterState> {
  
  // initialize state with correct typing
  state: CounterState = {
    count: 0,
  };

  // type the increment method
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // it must returns JSX
  render(): React.ReactNode {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;