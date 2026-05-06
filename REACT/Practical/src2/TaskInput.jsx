import React, { Component } from "react";

class TaskInput extends Component {
  constructor() {
    super();
    this.state = { task: "" };
  }

  render() {
    return (
      <div>
        <input
          value={this.state.task}
          onChange={(e) => this.setState({ task: e.target.value })}
        />
        <button onClick={() => {
          this.props.addTask(this.state.task);
          this.setState({ task: "" });
        }}>
          Add Task
        </button>
      </div>
    );
  }
}

export default TaskInput;