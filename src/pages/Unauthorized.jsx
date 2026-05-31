import { useNavigate } from "react-router-dom";

function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-50 to-red-100">
      <h1 className="text-8xl font-bold text-red-600">403</h1>

      <h2 className="text-3xl font-semibold mt-4">
        Access Denied
      </h2>

      <p className="text-gray-600 mt-2">
        You don't have permission to access this page.
      </p>

      <button
        onClick={() => navigate("/dashboard")}
        className="mt-6 px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700"
      >
        Back to Dashboard
      </button>
    </div>
  );
}

export default Unauthorized;