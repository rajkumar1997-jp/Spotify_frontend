import { useState } from "react";
import axios from "axios";
import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate()

  const [isLogin, setIsLogin] = useState(true)

  const [name, setName] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const [errorMsg,setErrorMsg] = useState("")

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      if (isLogin) {

        const res = await axios.post(
          "https://spotify-backend-kqpp.onrender.com/api/login/",
          {
            phone_number: phoneNumber,
            password: password
          }
        )

        alert(res.data.message)

        localStorage.setItem("user", JSON.stringify(res.data.user))

        navigate("/")

      } else {

        const res = await axios.post(
          "https://spotify-backend-kqpp.onrender.com/api/register/",
          {
            name: name,
            phone_number: phoneNumber,
            password: password,
            confirm_password: confirmPassword
          }
        )

        alert(res.data.message)

        setIsLogin(true)

      }

    } catch (error) {

      // LOGIN ERROR
      if(isLogin){

        setErrorMsg("Invalid user name or password")

        setTimeout(()=>{
          setIsLogin(false)   // switch to register page
        },2000)

      }

      console.log(error)

    }

  }

  return (

    <div className="auth-page">

      <div className="auth-card">

        <h2>{isLogin ? "Login" : "Register"}</h2>

        {errorMsg && (
          <div className="error-popup">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {!isLogin && (

            <input
              type="text"
              placeholder="Name"
              onChange={(e) => setName(e.target.value)}
              required
            />

          )}

          <input
            type="text"
            placeholder="Phone Number"
            onChange={(e) => setPhoneNumber(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {!isLogin && (

            <input
              type="password"
              placeholder="Confirm Password"
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

          )}

          <button className="login-btn">
            {isLogin ? "Login" : "Register"}
          </button>

        </form>

        <p className="switch-text">

          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <span onClick={() => setIsLogin(!isLogin)}>

            {isLogin ? " Sign Up" : " Login"}

          </span>

        </p>

      </div>

    </div>

  )

}

export default Login
