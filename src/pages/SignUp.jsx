import { createUserWithEmailAndPassword, getAuth } from "firebase/auth";
import { useState } from "react";
import { Link } from "react-router-dom";
import { app } from "../config/firebase";

const SignUp = () => {

  const [input, setInput] = useState({
    name: "", email: "", password: "",
  });

  const [errors, setErrors] = useState({});

  const auth = getAuth(app);

  const validate = (name, value) => {
    let error = "";

    if (name === "name") {
      if (!value) error = "Name is required";
    }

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

  const handleSignup = async (e) => {
    e.preventDefault();

    const newErrors = {
      name: validate("name", input.name),
      email: validate("email", input.email),
      password: validate("password", input.password),
    };

    setErrors(newErrors);

    if (newErrors.name || newErrors.email || newErrors.password) {
      return;
    }

    try {
     const userCredentials = await createUserWithEmailAndPassword(
        auth, input.email, input.password
      );

      console.log(userCredentials);
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg text-white rounded-2xl shadow-2xl p-8 border border-white/20">

        <h2 className="text-2xl font-bold text-center mb-6">Signup</h2>

        <form className="space-y-4 my-4" onSubmit={handleSignup}>
          <div>
            <input type="text" placeholder="Enter your name" name="name"
              value={input.name} onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-white/20 placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400" />
            {errors.name && (
              <p className="text-red-300 text-sm mt-1">{errors.name}</p>
            )}
          </div>
          <div>
            <input type="email" placeholder="Enter your email" name="email"
              value={input.email} onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-white/20 placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            {errors.email && (
              <p className="text-red-300 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <input type="password" placeholder="Create a password" name="password"
              value={input.password} onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-white/20 placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            {errors.password && (
              <p className="text-red-300 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <button type="submit"
            className="w-full py-2 bg-pink-500 hover:bg-pink-600 rounded-lg font-semibold transition duration-300">
            Signup
          </button>
        </form>

        <span>
          Already have an account?
          <Link to="/login" className="ml-2 text-pink-300 hover:underline">
            Login
          </Link>
        </span>

      </div>
    </div>
  );
};

export default SignUp;