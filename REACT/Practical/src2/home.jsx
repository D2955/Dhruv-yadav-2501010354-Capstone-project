import React, { Component } from "react";
import Timer from "../components/Timer";
import TaskInput from "../components/TaskInput";

class Home extends Component {
  constructor() {
    super();
    this.state = {
      tasks: [],
      sessions: []
    };
  }

  componentDidMount() {
    const saved = JSON.parse(localStorage.getItem("sessions")) || [];
    this.setState({ sessions: saved });
  }

  saveSession = (time) => {
    const updated = [...this.state.sessions, time];
    this.setState({ sessions: updated });
    localStorage.setItem("sessions", JSON.stringify(updated));
  };

  addTask = (task) => {
    this.setState({ tasks: [...this.state.tasks, task] });
  };

  render() {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Focus Tracker</h1>

        <TaskInput addTask={this.addTask} />

        <ul>
          {this.state.tasks.map((t, i) => <li key={i}>{t}</li>)}
        </ul>

        <Timer onSave={this.saveSession} />
      </div>
    );
  }
}

export default Home;