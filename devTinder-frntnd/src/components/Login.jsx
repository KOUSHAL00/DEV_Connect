import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userslice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [email, setEmail] = useState("aman@gmail.com");
  const [password, setPassword] = useState("aman@123");
  const [error, setError] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [skills, setSkills] = useState("");
  const [about, setAbout] = useState("");
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handlesignup = async () => {
    try {
      setIsLoading(true);
      const response = await axios.post(
        BASE_URL + "/signup",
        {
          firstName,
          lastName,
          email,
          password,
          age,
          gender,
          skills,
          about,
        },
        {
          withCredentials: true,
        }
      );
      dispatch(addUser(response?.data.data));
      setIsLoading(false);
      navigate("/profile");

    } catch (error) {
      setError(error?.response?.data || "something went wrong");
      console.error("Signup failed:", error);
    }
    finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async () => {
    try {
      setIsLoading(true);
      const response = await axios.post(
        BASE_URL + "/login",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      dispatch(addUser(response?.data?.data));
      setIsLoading(false);
      navigate("/");
    } catch (error) {
      setError(error?.response?.data || "something went wrong");
      console.error("Login failed:", error);
    }
    finally {
      setIsLoading(false);
    }
  };

    return (
      < div className="flex justify-center items-center h-screen -m-12">
    <div className="card bg-base-100 w-96 shadow-xl flex ">
      <div className="card-body align-center justify-center align-center">
        <h2 className="card-title">{isLoginForm ? "LOGIN" : "SignUp"}</h2>
        {!isLoginForm && (
          <>
            <label className="input input-bordered flex items-center gap-2">
              <input
                type="text"
                className="grow"
                name="firstname"
                placeholder="firstname"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </label>
            <label className="input input-bordered flex items-center gap-2">
              <input
                type="text"
                className="grow"
                name="lastname"
                placeholder="lastname"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </label>
          </>
        )}
        <label className="input input-bordered flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="h-4 w-4 opacity-70"
          >
            <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
            <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
          </svg>
          <input
            type="text"
            className="grow"
            name="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="input input-bordered flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="h-4 w-4 opacity-70"
          >
            <path
              fillRule="evenodd"
              d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
              clipRule="evenodd"
            />
          </svg>
          <input
            type="password"
            className="grow"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {!isLoginForm && (
          <>
            <label className="input input-bordered flex items-center gap-2">
              <input
                type="number"
                className="grow"
                name="age"
                min={18}
                placeholder="age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </label>
            <label className="input input-bordered flex items-center gap-2">
              <select
                className="select select-bordered w-full max-w-xs"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="" disabled>
                  Select Gender
                </option>
                <option value="male">male</option>
                <option value="female">female</option>
                <option value="other">other</option>
              </select>
            </label>

            <label className="input input-bordered flex items-center gap-2">
              <textarea
                className="grow"
                placeholder="About"
                value={about}
                onChange={(e) => setAbout(e.target.value)}
              ></textarea>
            </label>
          </>
        )}
        {error && <p className="text-red-500">{error}</p>}
        <button
          className="btn btn-"
          onClick={isLoginForm ? handleLogin : handlesignup}
        >
          {isLoading? "Processing...":isLoginForm ? "Login" : "Sign Up"}
        </button>
        <p
          className="m-auto cursor-pointer py-2"
          onClick={() => setIsLoginForm(!isLoginForm)}
        >
          {isLoginForm ? "New User? Signup Here" : "Existing User? Login Here"}
        </p>
      </div>
    </div>
    </div>
  );
};

export default Login;
