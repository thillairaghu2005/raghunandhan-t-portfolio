import './Ticker.css';

const Ticker = () => {
  const items = [
    'Java', 'Python', 'C', 'PHP', 'SQL', 'React', 'Node.js',
    'Next.js', 'MySQL', 'AWS', 'Azure AI', 'IoT', 'Cybersecurity',
    'Unreal Engine 5', 'Git/GitHub', 'DSA', 'Generative AI'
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
