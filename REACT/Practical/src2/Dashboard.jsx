import React, { Component } from "react";
import Report from "../components/Report";

class Dashboard extends Component {
  constructor() {
    super();
    this.state = { sessions: [] };
  }

  componentDidMount() {
    const saved = JSON.parse(localStorage.getItem("sessions")) || [];
    this.setState({ sessions: saved });
  }

  render() {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Dashboard</h1>
        <Report sessions={this.state.sessions} />
      </div>
    );
  }
}

export default Dashboard;