function SearchBar({ search, setSearch }) {
  return (
    <input
    type="text"
    placeholder="search by name,email,dept or city.."
    value={search}
    onChange={(e) =>
    setSearch(e.target.value)}
    className="w-full md:w-96 px-4 py-3 bg-white border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
   />
  );
}
export default SearchBar;