import './TextInput.css';

function TextInput({ id, label, className = '', ...rest }) {
  return (
    <div className={`text-input ${className}`.trim()}>
      {label && (
        <label className="text-input__label" htmlFor={id}>
          {label}
        </label>
      )}
      <input id={id} className="text-input__control" type="text" {...rest} />
    </div>
  );
}

export default TextInput;
