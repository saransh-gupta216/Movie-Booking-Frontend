
import { useNavigate } from "react-router-dom";


const SignupPage = () => {
  const navigate = useNavigate()
  async function handleSignup(e) {
    e.preventDefault()
    const formdata = new FormData(e.currentTarget)
    const firstName = formdata.get("firstName")
    const lastName = formdata.get("lastName")
    const email = formdata.get("email")
    const password = formdata.get("password")
    const confirmPassword = formdata.get("confirmPassword")
    console.log(firstName, lastName, email, password, confirmPassword);
    const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, lastName, email, password, confirmPassword })
    })
    const responseData = await response.json()
    console.log(responseData);
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">

      <div className="w-112.5 px-6">


        <h1 className="text-4xl font-bold text-center mb-12">
          Sign up
        </h1>


        <div className="flex gap-10 mb-7">

          <form onSubmit={handleSignup} className="w-full">

          <input

            type="text"
            placeholder="First Name"
            name="firstName"
            className="w-1/2 border-b-2 border-gray-200 py-2 outline-none placeholder-gray-300"
          />

          <input
            type="text"
            placeholder="Last Name"
            name="lastName"
            className="w-1/2 border-b-2 border-gray-200 py-2 outline-none placeholder-gray-300"
          />

        


        <input
          type="email"
          placeholder="Enter your email"
          name="email"
          className="w-full border-b-2 border-gray-200 py-2 mb-7 outline-none placeholder-gray-300"
        />

        <input
          type="password"
          placeholder="Password"
          name="password"
          className="w-full border-b-2 border-gray-200 py-2 mb-7 outline-none placeholder-gray-300"
        />


        <input
          type="password"
          placeholder="Confirm Password"
          name="confirm password"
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
          type="submit"
          className="w-full bg-black text-white py-3 rounded-md text-lg hover:bg-gray-800 transition"
          onClick={() => navigate("/")}
        >
          Register

        </button>
        </form>
        </div>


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