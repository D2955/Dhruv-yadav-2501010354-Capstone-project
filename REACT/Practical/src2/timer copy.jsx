import React, { Component } from "react";

class Timer extends Component {
  constructor() {
    super();
    this.state = {
      seconds: 0,
      running: false
    };
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.state.running && !prevState.running) {
      this.interval = setInterval(() => {
        this.setState({ seconds: this.state.seconds + 1 });
      }, 1000);
    }

    if (!this.state.running && prevState.running) {
      clearInterval(this.interval);
    }
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    return (
      <div>
        <h2>{Math.floor(this.state.seconds / 60)}:{this.state.seconds % 60}</h2>

        <button onClick={() => this.setState({ running: true })}>Start</button>
        <button onClick={() => this.setState({ running: false })}>Pause</button>
        <button onClick={() => {
          this.props.onSave(this.state.seconds);
          this.setState({ seconds: 0 });
        }}>
          Save
        </button>
      </div>
    );
  }
}

export default Timer;