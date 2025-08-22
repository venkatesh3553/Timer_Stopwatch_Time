import Navlinks from "../Footers/Navlinks";
import { Component } from "react";
import "./Stopwatch.css";

class Stopwatch extends Component {
  state = {
    stoptime: 0,
    running: false,
    intervalId: null
  };

  runStopTime = () => {
    if (!this.state.running) {
      const intervalId = setInterval(() => {
        this.setState(prevState => ({
          stoptime: prevState.stoptime + 10
        }));
      }, 10);

      this.setState({ running: true, intervalId });
    }
  };

  stopStopTime = () => {
    clearInterval(this.state.intervalId);
    this.setState({ running: false });
  };

  resetStopTime = () => {
    clearInterval(this.state.intervalId);
    this.setState({ stoptime: 0, running: false });
  };

  formatTime = (time) => {
    const ms = String((time % 1000) / 10).padStart(2, "0");
    const seconds = String(Math.floor(time / 1000) % 60).padStart(2, "0");
    const minutes = String(Math.floor(time / 60000)).padStart(2, "0");
    return `${minutes}:${seconds}:${ms}`;
  };

  render() {
    return (
      <div className="stopwatch-container">
        <h1 className="stopwatch-time">{this.formatTime(this.state.stoptime)}</h1>
        <div className="stopwatch-buttons">
          <button onClick={this.runStopTime}>Start</button>
          <button onClick={this.stopStopTime}>Stop</button>
          <button onClick={this.resetStopTime}>Reset</button>
        </div>
        <Navlinks />
      </div>
    );
  }
}

export default Stopwatch;
