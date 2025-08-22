import Navlinks from "../Footers/Navlinks";
import { Component } from "react";
import "./Timer.css";

class Timer extends Component {
  state = {
    time: 60000,
    customTime: 60, // seconds
    running: false,
    intervalId: null
  };

  handleTimeChange = (e) => {
    const value = e.target.value;
    if (!this.state.running) {
      this.setState({ customTime: value, time: value * 1000 }); // Convert seconds to ms
    }
  };

  startTimer = () => {
    if (!this.state.running) {
      const intervalId = setInterval(() => {
        this.setState((prevState) => {
          if (prevState.time <= 0) {
            clearInterval(intervalId);
            return { time: 0, running: false };
          }
          return { time: prevState.time - 10 };
        });
      }, 10);
      this.setState({ running: true, intervalId });
    }
  };

  stopTimer = () => {
    clearInterval(this.state.intervalId);
    this.setState({ running: false });
  };

  resetTimer = () => {
    clearInterval(this.state.intervalId);
    this.setState({
      time: this.state.customTime * 1000,
      running: false
    });
  };

  formatTime = (time) => {
    const ms = String((time % 1000) / 10).padStart(2, "0");
    const seconds = String(Math.floor(time / 1000) % 60).padStart(2, "0");
    const minutes = String(Math.floor(time / 60000)).padStart(2, "0");
    return `${minutes}:${seconds}:${ms}`;
  };

  render() {
    return (
      <div className="timer-container">
        <h1 className="timer-display">{this.formatTime(this.state.time)}</h1>
        
        <div className="input-box">
          <label>Set Time (seconds): </label>
          <input
            type="number"
            value={this.state.customTime}
            onChange={this.handleTimeChange}
            disabled={this.state.running}
          />
        </div>

        <div className="timer-buttons">
          <button onClick={this.startTimer}>Start</button>
          <button onClick={this.stopTimer}>Stop</button>
          <button onClick={this.resetTimer}>Reset</button>
        </div>

        <Navlinks />
      </div>
    );
  }
}

export default Timer;
