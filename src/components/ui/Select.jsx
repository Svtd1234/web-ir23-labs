import './Select.css';

function Select({ id, label, options, className = '', ...rest }) {
  return (
    <div className={`select ${className}`.trim()}>
      <label className="select__label" htmlFor={id}>
        {label}
      </label>
      <select id={id} className="select__control" {...rest}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
