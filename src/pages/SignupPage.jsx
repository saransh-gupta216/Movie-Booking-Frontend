import React from "react";
import { useNavigate } from "react-router-dom";


const SignupPage = () => {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">

      <div className="w-112.5 px-6">


        <h1 className="text-4xl font-bold text-center mb-12">
          Sign up
        </h1>


        <div className="flex gap-10 mb-7">

          <input
            type="text"
            placeholder="First Name"
            className="w-1/2 border-b-2 border-gray-200 py-2 outline-none placeholder-gray-300"
          />

          <input
            type="text"
            placeholder="Last Name"
            className="w-1/2 border-b-2 border-gray-200 py-2 outline-none placeholder-gray-300"
          />

        </div>


        <input
          type="email"
          placeholder="Enter your email"
          className="w-full border-b-2 border-gray-200 py-2 mb-7 outline-none placeholder-gray-300"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border-b-2 border-gray-200 py-2 mb-7 outline-none placeholder-gray-300"
        />


        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full border-b-2 border-gray-200 py-2 mb-8 outline-none placeholder-gray-300"
        />

        <label className="flex items-center gap-2 text-sm text-gray-600 mb-10">
          <input
            type="checkbox"
            className="w-4 h-4"
          />
          Agreed to Terms and Conditions
        </label>


        <button
          type="button"
          className="w-full bg-black text-white py-3 rounded-md text-lg hover:bg-gray-800 transition"
          onClick={() => navigate("/")}
        >
          Register

        </button>


        <p className="text-center mt-6 text-gray-600">
          Already a member?{" "}
          <button className="text-blue-600 hover:underline">
            Log in
          </button>
        </p>

      </div>

    </div>
  );
};

export default SignupPage;