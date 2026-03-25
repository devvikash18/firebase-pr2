import { signInWithEmailAndPassword, getAuth, signInWithPopup } from "firebase/auth";
import { useState } from "react";
import { Link } from "react-router-dom";
import { app } from "../config/firebase";
import { GoogleAuthProvider } from "firebase/auth";

const Login = () => {

  const [input, setInput] = useState({
    email: "", password: "" });

  const [errors, setErrors] = useState({});

  const auth = getAuth(app);
  const provider = new GoogleAuthProvider()

  const validate = (name, value) => {
    let error = "";

    if (name === "email") {
      if (!value) error = "Email is required";
      else if (!value.includes("@")) error = "Invalid email";
    }

    if (name === "password") {
      if (!value) error = "Password is required";
      else if (value.length < 6)
        error = "Password must be at least 6 characters";
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setInput({
      ...input,
      [name]: value,
    });

    const error = validate(name, value);

    setErrors({
      ...errors,
      [name]: error,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const newErrors = {
      email: validate("email", input.email),
      password: validate("password", input.password),
    };

    setErrors(newErrors);

    if (newErrors.email || newErrors.password) return;

    try {
      const userCredentials = await signInWithEmailAndPassword(
        auth,
        input.email,
        input.password
      );

      console.log(userCredentials);
    } catch (error) {
      console.log("ERROR CODE:", error.code);
      console.log("ERROR MESSAGE:", error.message);
    }
  };

  const handleGoogleSignIn = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    console.log(result.user);
  } catch (error) {
    console.log("GOOGLE ERROR:", error.code);
    console.log("GOOGLE MESSAGE:", error.message);
  }
};

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-950">

      <div className="w-full max-w-md bg-gray-900 text-white rounded-2xl shadow-2xl p-8 border border-gray-800">

        <h2 className="text-2xl font-bold text-center mb-2">Welcome Back 👋</h2>
        <p className="text-gray-400 text-center mb-6 text-sm">
          Login to your account
        </p>

        <form className="space-y-5" onSubmit={handleLogin}>
          <div>
            <input type="email" name="email" placeholder="Enter your email"
              value={input.email} onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">{errors.email}</p>
            )}
          </div>
          <div>
            <input type="password" name="password" placeholder="Enter your password"
              value={input.password} onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.password && (
              <p className="text-red-400 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <div className="flex justify-between text-sm text-gray-400">
            <span className="cursor-pointer hover:text-blue-400">
              Forgot password?
            </span>
          </div>

          <button type="submit"
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition duration-300"  >
            Login
          </button>

          <button type="button" onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-3 py-2 px-4 bg-white text-gray-700 rounded-lg shadow hover:shadow-md transition duration-300 font-medium"
          >
            <img src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="google" className="w-5 h-5" />

            Sign in with Google
          </button>
        </form>

        <p className="text-sm text-gray-400 text-center mt-6">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-500 hover:underline">
            Sign up
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;