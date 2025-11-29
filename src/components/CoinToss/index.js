// Write your code here
import {Component} from 'react'

import './index.css'

const HEAD_IMG_URL = 'https://assets.ccbp.in/frontend/react-js/heads-img.png'

const TAIL_IMG_URL = 'https://assets.ccbp.in/frontend/react-js/tails-img.png'

class CoinToss extends Component {
  state = {
    tossResultImg: HEAD_IMG_URL,
    headsCount: 0,
    tailsCount: 0,
  }

  onTossCoin = () => {
    const {headsCount, tailsCount} = this.state
    const tossResult = Math.floor(Math.random() * 2)
    let tossImg = ''
    let latestHeadCount = headsCount
    let latestTailsCount = tailsCount

    if (tossResult === 0) {
      tossImg = HEAD_IMG_URL
      latestHeadCount += 1
    } else {
      tossImg = TAIL_IMG_URL
      latestTailsCount += 1
    }
    this.setState({
      tossResultImg: tossImg,
      headsCount: latestHeadCount,
      tailsCount: latestTailsCount,
    })
  }

  render() {
    const {tailsCount, headsCount, tossResultImg} = this.state
    const totalCount = tailsCount + headsCount

    return (
      <div className="app-container">
        <div className="coin-toss-con">
          <h1 className="heading">Coin Toss Game</h1>
          <p className="description">Heads (or) Tails</p>
          <img
            src={tossResultImg}
            className="toss-result-img"
            alt="toss result"
          />
          <button type="button" className="button" onClick={this.onTossCoin}>
            Toss Coin
          </button>
          <div className="counts-container">
            <p className="count">Total: {totalCount}</p>
            <p className="count">Heads: {headsCount}</p>
            <p className="count">Tails: {tailsCount}</p>
          </div>
        </div>
      </div>
    )
  }
}
export default CoinToss
