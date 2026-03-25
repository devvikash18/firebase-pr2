import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white flex flex-col items-center justify-center px-4">

      <div className="max-w-2xl w-full text-center bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-10 shadow-2xl">

        <h1 className="text-4xl font-bold mb-4">
          Welcome to Your App 🚀
        </h1>

        <p className="text-gray-400 mb-8">
          Manage your tasks, stay organized, and boost productivity.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          <Link to="/login"
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition duration-300" >
            Login
          </Link>

          <Link to="/signup"
            className="px-6 py-2 bg-pink-500 hover:bg-pink-600 rounded-lg font-semibold transition duration-300">
            Sign Up
          </Link>

        </div>
      </div>

      <p className="text-gray-500 text-sm mt-6">
        Built with ❤️ using React & Firebase
      </p>

    </div>
  );
};

export default Home;