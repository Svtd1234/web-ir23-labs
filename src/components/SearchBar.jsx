import TextInput from './ui/TextInput';
import AccentButton from './ui/AccentButton';
import SecondaryButton from './ui/SecondaryButton';
import './SearchBar.css';

function SearchBar() {
  return (
    <form
      className="search-bar"
      role="search"
      onSubmit={(event) => event.preventDefault()}
    >
      <TextInput
        className="search-bar__input"
        placeholder="Введіть назву..."
        aria-label="Пошук стадіону за назвою"
      />
      <AccentButton type="submit">Пошук</AccentButton>
      <SecondaryButton type="reset" inverted>
        Очистити
      </SecondaryButton>
    </form>
  );
}

export default SearchBar;
