import "./PlanetNode.css";

function PlanetNode({
  title,
  subtitle,
  color,
  top,
  left,
  onClick,
}) {
  return (
    <div
      className="planet-node"
      style={{
        top,
        left,
        "--planet": color,
      }}
      onClick={onClick}
    >
      <div className="planet-core"></div>

      <h3>{title}</h3>

      <p>{subtitle}</p>
    </div>
  );
}

export default PlanetNode;