import { Link } from "react-router-dom";
function NotFoundPage() {
  return (
    <div className="text-center bg-white rounded-lg p-10 border border-[#DCC6A1]">
 
      <h2 className="text-5xl font-bold text-[#142B4A]">
        404
      </h2>
 
      <h3 className="text-xl font-semibold mt-4">
        Page Not Found
      </h3>
 
      <p className="text-gray-500 mt-2">
        The page you are looking for does not exist.
      </p>
 
      <Link
        to="/"
        className="inline-block mt-6 bg-[#142B4A] text-white px-5 py-2 rounded-md hover:bg-[#203D60]"
      >
        Go Home
      </Link>
 
    </div>
  );
}
export default NotFoundPage; 