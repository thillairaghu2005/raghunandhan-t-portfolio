import './Ticker.css';

const Ticker = () => {
  const items = [
    'React', 'Node.js', 'TypeScript', 'Python', 'MongoDB',
    'AWS', 'Three.js', 'Docker', 'PostgreSQL', 'Redis',
    'GraphQL', 'Next.js', 'Tailwind', 'Prisma', 'Figma'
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
