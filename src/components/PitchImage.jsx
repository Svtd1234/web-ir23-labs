import './PitchImage.css';

function PitchImage() {
  return (
    <svg
      className="pitch-image"
      viewBox="0 0 240 150"
      role="img"
      aria-label="Футбольне поле, вигляд зверху"
    >
      <rect width="240" height="150" className="pitch-image__grass-a" />
      <rect x="0" width="30" height="150" className="pitch-image__grass-b" />
      <rect x="60" width="30" height="150" className="pitch-image__grass-b" />
      <rect x="120" width="30" height="150" className="pitch-image__grass-b" />
      <rect x="180" width="30" height="150" className="pitch-image__grass-b" />

      <g className="pitch-image__lines">
        <rect x="14" y="12" width="212" height="126" />
        <line x1="120" y1="12" x2="120" y2="138" />
        <circle cx="120" cy="75" r="20" />
        <rect x="14" y="45" width="32" height="60" />
        <rect x="194" y="45" width="32" height="60" />
        <rect x="14" y="60" width="12" height="30" />
        <rect x="214" y="60" width="12" height="30" />
      </g>
      <circle cx="120" cy="75" r="2.5" className="pitch-image__spot" />
    </svg>
  );
}

export default PitchImage;
