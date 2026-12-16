import Button from './Button';

function SecondaryButton({ inverted = false, className = '', ...rest }) {
  const classes = inverted ? `btn--inverted ${className}` : className;

  return <Button variant="secondary" className={classes.trim()} {...rest} />;
}

export default SecondaryButton;
