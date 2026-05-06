import React, { Component } from "react";

class Report extends Component {
  render() {
    const total = this.props.sessions.reduce((a, b) => a + b, 0);

    return (
      <div>
        <h2>Report</h2>
        <p>Total Time: {Math.floor(total / 60)} mins</p>
      </div>
    );
  }
}

export default Report;