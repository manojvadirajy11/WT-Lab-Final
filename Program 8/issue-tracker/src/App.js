
import React from "react";
import "./App.css";

class App extends React.Component {
  constructor() {
    super();

    this.state = {
      issues: [],
      issue: "",
      status: "Open"
    };
  }

  // Load initial issues asynchronously
  async componentDidMount() {
    const data = await new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, issue: "Login Page Error", status: "Open" },
          { id: 2, issue: "Database Connection", status: "Closed" }
        ]);
      }, 500);
    });

    this.setState({ issues: data });
  }

  // Add a new issue
  addIssue = (e) => {
    e.preventDefault();

    if (this.state.issue.trim() === "") {
      alert("Please enter an issue!");
      return;
    }

    const newIssue = {
      id: this.state.issues.length + 1,
      issue: this.state.issue,
      status: this.state.status
    };

    this.setState({
      issues: [...this.state.issues, newIssue],
      issue: ""
    });
  };

  render() {
    return (
      <div>
        <h1>Issue Tracker</h1>

        <h2>Issue Details</h2>

        <table border="1">
          <thead>
            <tr>
              <th>ID</th>
              <th>Issue</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {this.state.issues.map((issue) => (
              <tr key={issue.id}>
                <td>{issue.id}</td>
                <td>{issue.issue}</td>
                <td>{issue.status}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Add Issue</h2>

        <form onSubmit={this.addIssue}>
          Issue:
          <input
            type="text"
            value={this.state.issue}
            onChange={(e) =>
              this.setState({ issue: e.target.value })
            }
          />

          <br /><br />

          Status:

          <select
            value={this.state.status}
            onChange={(e) =>
              this.setState({ status: e.target.value })
            }
          >
            <option>Open</option>
            <option>Closed</option>
          </select>

          <br /><br />

          <button type="submit">
            Add Issue
          </button>
        </form>
      </div>
    );
  }
}

export default App;
