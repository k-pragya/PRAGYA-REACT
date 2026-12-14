function Input({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  error,
  required = false
}) {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-[#142B4A] mb-2">
        {label}
        {required && <span className="text-red-600"> *</span>}
      </label>
 
      <input 
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-3 py-2 border rounded-md border outline-none focus:ring-2 focus:ring-[#DCC6A1] ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
 
      {error && (
        <p className="text-red-600 text-sm mt-1">
          {error}
        </p>
      )}
    </div>
  );
}
export default Input;