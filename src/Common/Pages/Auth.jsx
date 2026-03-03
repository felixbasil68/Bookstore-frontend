import React, { useState } from 'react'
import { CgProfile } from 'react-icons/cg'
import { Link, useNavigate } from "react-router-dom";
import { LuEye } from "react-icons/lu";
import { LuEyeOff } from "react-icons/lu";
import { IoMdHome } from "react-icons/io";
import { registerAPI, loginAPI, googleLoginAPI } from '../../service/allAPIs';
import { toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";


function Auth({ register }) {
  const [showPassword, setShowPassword] = useState(false)
  const [userData, setUserData] = useState({ username: "", email: "", password: "", })
  console.log(userData);

  const navigate = useNavigate()
  //form reset logic
  const handleReset = () => {
    setUserData({ username: "", email: "", password: "" })
  }
  //register logic
  const handleRegister = async () => {
    const { username, email, password } = userData
    if (!username || !email || !password) {
      alert("enter the fields completely")
    } else {
      try {
        const result = await registerAPI(userData)
        console.log(result);
        if (result.status == 200) {
          navigate("/login")
          handleReset()

          toast.success(`Registration Successful`)
        } else if (result.status == 401) {
          toast.warning(result.response.data)
          navigate("/login")
        } else {
          toast.error("Something went wrong")
        }

      } catch (error) {
        console.log(error)

      }
    }
  }

  // google login logic
  const handleLogin = async () => {
    const { email, password } = userData

    if (!email || !password) {
      toast.info("enter the fields completely")
    } else {
      try {
        const result = await loginAPI(userData)
        console.log(result);

        if (result.status == 200) {
          if (result.data.existingUser.role == "admin") {
            navigate("/admin-dashboard")
          } else {
            navigate("/")
          }
          handleReset()
          toast.success("Login Successful")
          sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser)) //storing userdata on session store to it can be
          sessionStorage.setItem("token", result.data.token)

        } else if (result.status == 401) {
          toast.warning(result.response.data)
        } else {
          toast.error("Something went wrong")
        }
      } catch (error) {
        console.log(error);


      }
    }
  }

  const GoodglehandleLogin = async (credentialResponse) => {
    console.log(credentialResponse.credential);

    const details = jwtDecode(credentialResponse.credential)
    console.log(details);

    try {
      const result = await googleLoginAPI({ username: details?.name, email: details?.email, password: "GooglePassword", profileImg: details?.picture })
      console.log(result);
      if (result.status == 200) {
        toast.success(`Login Successfull`)
        sessionStorage.setItem("existingUser", JSON.stringify(result.data.user))
        sessionStorage.setItem("token", result.data.token)
        if (result.data.user.role == "admin") {
          navigate("/admin-dashboard")
        } else {
          navigate("/")
        }

      } else {
        toast.error(`something went wrong`)
      }


    } catch (error) {
      console.log(error);


    }



  }
  return (
    <>

      <div
        className="w-full min-h-screen flex justify-center items-center flex-col bg-[url('https://static.vecteezy.com/system/resources/previews/036/594/620/non_2x/ai-generated-book-store-advertisment-background-with-copy-space-free-photo.jpg')]"
      >
        <div className="p-10">
          <h1 className="text-3xl font-bold text-center">Book Store</h1>

          <div
            style={{ width: "400px" }}
            className="bg-black text-white p-5 flex flex-col justify-center items-center my-5"
          >
            <div
              style={{ width: "100px", height: "100px", borderRadius: "50%" }}
              className="border mb-5 flex justify-center items-center"
            >
              <CgProfile className="text-8xl cursor-pointer" />
            </div>



            {register ? <h1 className="text-2xl">Register</h1> :
              <h1 className="text-2xl">Login</h1>}
            <Link to={"/"}> <IoMdHome className="text-2xl mt-2 cursor-pointer" /> </Link>

            <form className="my-5 w-full">

              {register && <div>
                <label htmlFor="">Username</label>
                <input
                  value={userData.username}
                  onChange={(e) => setUserData({ ...userData, username: e.target.value })}
                  type="text"
                  placeholder="Enter Username"
                  className="bg-white p-2 w-full rounded placeholder-gray-500 my-5 text-black"
                />
              </div>}

              <div>
                <label htmlFor="">Email</label>
                <input
                  value={userData.email}
                  onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                  type="text"
                  placeholder="Enter Email"
                  className="bg-white p-2 w-full rounded placeholder-gray-500 my-5 text-black"
                />
              </div>

              <div>
                <label htmlFor="">Password</label>
                <input
                  value={userData.password}
                  onChange={(e) => setUserData({ ...userData, password: e.target.value })}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter Password"
                  className="bg-white p-2 w-full rounded placeholder-gray-500 my-5 text-black"
                />

                {showPassword ?
                  <LuEye onClick={() => setShowPassword(!showPassword)} style={{ marginLeft: "300px", marginTop: "-53px" }} className='text-gray-500 cursor-pointer text-2xl' /> :
                  <LuEyeOff onClick={() => setShowPassword(!showPassword)} style={{ marginLeft: "300px", marginTop: "-53px" }} className='text-gray-500 cursor-pointer text-2xl' />}



                <div className=' mt-6'>
                  <p className="text-xs text-orange-300">
                    *Never share your password with orthers
                  </p>
                </div>
              </div>

              <div className="text-center mt-4">
                {register ? <button onClick={handleRegister} type='button' className="bg-green-700 p-2 w-full rounded">
                  Register
                </button> :
                  <button onClick={handleLogin} type='button' className="bg-green-700 p-2 w-full rounded mt-4">
                    Login
                  </button>}
              </div>

              <div className='mt-4'>
                <GoogleLogin
                  onSuccess={credentialResponse => {
                    console.log(credentialResponse);
                    GoodglehandleLogin(credentialResponse)
                  }}
                  onError={() => {
                    console.log('Login Failed');
                  }}
                />
              </div>

              <div className="my-5 text-center">
                <p>
                  Are you already a user?
                  <Link to={"/login"} className="text-orange-300">
                    Login
                  </Link>
                </p>
                <p>
                  Are you a New User ?
                  <Link to={"/register"} className="text-orange-300">
                    Register
                  </Link>
                </p>
              </div>
            </form>

          </div>
        </div>
      </div>




















    </>
  )
}

export default Auth