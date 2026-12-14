function SearchBar({ search, setSearch }) {
  return (
    <input
    type="text"
    placeholder="search by name,email,dept or city.."
    value={search}
    onChange={(e) =>
    setSearch(e.target.value)}
    className="w-full md:w-96 px-3 py-2 bg-white border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-[#DCC6A1]"
   />
  );
}
export default SearchBar; 