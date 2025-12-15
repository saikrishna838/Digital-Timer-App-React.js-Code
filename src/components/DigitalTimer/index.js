// Write your code here
// DigitalTimer/index.js
import {Component} from 'react'
import './index.css'

const playIconUrl = 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'
const pauseIconUrl =
  'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
const resetIconUrl =
  'https://assets.ccbp.in/frontend/react-js/reset-icon-img.png'

class DigitalTimer extends Component {
  state = {
    isTimerRunning: false,
    timerLimitInMinutes: 25,
    timeElapsedInSeconds: 0,
  }

  componentWillUnmount() {
    clearInterval(this.intervalId)
  }

  onClickReset = () => {
    clearInterval(this.intervalId)
    this.setState({
      isTimerRunning: false,
      timerLimitInMinutes: 25,
      timeElapsedInSeconds: 0,
    })
  }

  onClickStartPause = () => {
    const {isTimerRunning} = this.state

    if (isTimerRunning) {
      clearInterval(this.intervalId)
    } else {
      this.intervalId = setInterval(this.incrementTimeElapsedInSeconds, 1000)
    }

    this.setState(prevState => ({
      isTimerRunning: !prevState.isTimerRunning,
    }))
  }

  incrementTimeElapsedInSeconds = () => {
    const {timeElapsedInSeconds, timerLimitInMinutes} = this.state
    const totalSeconds = timerLimitInMinutes * 60

    if (timeElapsedInSeconds >= totalSeconds) {
      clearInterval(this.intervalId)
      this.setState({isTimerRunning: false})
    } else {
      this.setState(prevState => ({
        timeElapsedInSeconds: prevState.timeElapsedInSeconds + 1,
      }))
    }
  }

  onClickMinus = () => {
    const {isTimerRunning, timerLimitInMinutes} = this.state
    if (!isTimerRunning && timerLimitInMinutes > 1) {
      this.setState(prevState => ({
        timerLimitInMinutes: prevState.timerLimitInMinutes - 1,
      }))
    }
  }

  onClickPlus = () => {
    const {isTimerRunning} = this.state
    if (!isTimerRunning) {
      this.setState(prevState => ({
        timerLimitInMinutes: prevState.timerLimitInMinutes + 1,
      }))
    }
  }

  renderTimer = () => {
    const {timerLimitInMinutes, timeElapsedInSeconds} = this.state
    const totalRemainingSeconds =
      timerLimitInMinutes * 60 - timeElapsedInSeconds
    const minutes = Math.floor(totalRemainingSeconds / 60)
    const seconds = totalRemainingSeconds % 60
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes
    const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds
    return `${formattedMinutes}:${formattedSeconds}`
  }

  render() {
    const {isTimerRunning, timerLimitInMinutes} = this.state
    const playPauseIcon = isTimerRunning ? pauseIconUrl : playIconUrl
    const playPauseAlt = isTimerRunning ? 'pause icon' : 'play icon'
    const playPauseText = isTimerRunning ? 'Pause' : 'Start'
    const runningStatus = isTimerRunning ? 'Running' : 'Paused'

    return (
      <div className="digital-timer-container">
        <h1 className="main-heading">Digital Timer</h1>
        <div className="timer-card">
          <div className="timer-display">
            <h1 className="timer-value">{this.renderTimer()}</h1>
            <p className="timer-status">{runningStatus}</p>
          </div>
          <div className="controls">
            <button onClick={this.onClickStartPause} className="control-button">
              <img src={playPauseIcon} alt={playPauseAlt} className="icon" />
              <p>{playPauseText}</p>
            </button>
            <button onClick={this.onClickReset} className="control-button">
              <img src={resetIconUrl} alt="reset icon" className="icon" />
              <p>Reset</p>
            </button>
          </div>
          <div className="timer-limit-controls">
            <p>Set Timer limit</p>
            <div className="limit-controls">
              <button onClick={this.onClickMinus} className="adjust-button">
                -
              </button>
              <p className="limit-value">{timerLimitInMinutes}</p>
              <button onClick={this.onClickPlus} className="adjust-button">
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
