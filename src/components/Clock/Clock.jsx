import { Component } from "react";
import Navlinks from "../Footers/Navlinks";
import './Clock.css'
class Clock extends Component {
  state={time: new Date()}
  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({ time: new Date() });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    return (
      <div>
        <p className="clock">{this.state.time.toLocaleTimeString()}</p>
        <Navlinks />
      </div>
    );
  }
}

export default Clock;
