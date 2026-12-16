import './Toggle.css';

function Toggle({ ariaLabel, ...rest }) {
  return (
    <label className="toggle">
      <input type="checkbox" className="toggle__input" aria-label={ariaLabel} {...rest} />
      <span className="toggle__slider" />
    </label>
  );
}

export default Toggle;
