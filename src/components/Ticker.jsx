import './Ticker.css';

const Ticker = () => {
  const items = [
    'Java', 'Python', 'C', 'React', 'Node.js',
    'Next.js', 'MySQL', 'Git/GitHub', 'OOP', 'DSA',
    'Generative AI', 'Problem Solving'
  ];
  const doubled = [...items, ...items];

  return (
    <div className="ticker">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="ticker-item">
            {item}<span className="ticker-sep">&#x2014;</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
