import { TICKER_ITEMS } from '../data/portfolio';
import './Ticker.css';

const Ticker = () => (
  <div className="ticker" aria-label="Core technologies and disciplines">
    <div className="ticker-track">
      {TICKER_ITEMS.map((item) => (
        <span key={item} className="ticker-item">
          {item}
          <span className="ticker-sep" aria-hidden="true">&#x2014;</span>
        </span>
      ))}
      {TICKER_ITEMS.map((item) => (
        <span key={`${item}-dup`} className="ticker-item" aria-hidden="true">
          {item}
          <span className="ticker-sep">&#x2014;</span>
        </span>
      ))}
    </div>
  </div>
);

export default Ticker;
