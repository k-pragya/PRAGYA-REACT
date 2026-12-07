import { Link } from "react-router-dom";
function NotFoundPage() {
  return (
    <div className="text-center bg-white rounded-xl p-12 border">
 
      <h2 className="text-5xl font-bold text-blue-700">
        404
      </h2>
 
      <h3 className="text-2xl font-semibold text-gray-800 mt-4">
        Page Not Found
      </h3>
 
      <p className="text-gray-500 mt-2">
        The page you are looking for does not exist.
      </p>
 
      <Link
        to="/"
        className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Go Home
      </Link>
 
    </div>
  );
}
export default NotFoundPage;