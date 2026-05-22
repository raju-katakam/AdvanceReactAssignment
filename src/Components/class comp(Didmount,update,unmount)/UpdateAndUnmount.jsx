import React, { Component } from 'react';

class UpdateAndUnmount extends Component {
 constructor(props) {
    super(props);

    this.state = {
      count: 0,
    };
  }

  // Runs after component updates
  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log("Component updated!");
    }
  }

  // Runs before component is removed
  componentWillUnmount() {
    console.log("Component is unmounting!");
  }

  incrementCount = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  render() {
    return (
      <div>
        <h2>Count: {this.state.count}</h2>

        <button onClick={this.incrementCount}>
          Update Component
        </button>
      </div>
    );
  }
}

export default UpdateAndUnmount;