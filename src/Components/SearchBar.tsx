interface SearchBarProps {
  search: string;
  onSearch: (val: string) => void;
}

const SearchBar = ({ search, onSearch }: SearchBarProps) => {
  return (
    <input
      type="text"
      placeholder="Search Employees...."
      value={search}
      onChange={(e) => {
        onSearch(e.target.value);
      }}
    />
  );
};

export default SearchBar;
