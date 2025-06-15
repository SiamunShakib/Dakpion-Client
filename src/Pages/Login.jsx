import React, { use } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";
import { AuthContext } from "../../AuthContext";

const Login = () => {

    const navigate = useNavigate();
    const { loginUser, loginWithGoogle} = use(AuthContext);
    const location = useLocation();
    const from = location.state || '/';

    const handleLogin = e =>{
      e.preventDefault();
      const form = e.target;
      const email = form.email.value;
      const password = form.password.value;


       loginUser(email, password)
      .then(() =>{
        navigate(from);
         Swal.fire({
          position: "center",
          icon: "success",
          title: "LogIn Successful",
          showConfirmButton: false,
          timer: 1500,
        });
      })
      .catch(error =>{
         Swal.fire("Error", "Google login failed", error);

      })
    }


    const handleGoogleLogin = () =>{
      loginWithGoogle()
      .then(() =>{
        Swal.fire({
                  position: "center",
                  icon: "success",
                  title: "Login with Google Successful",
                  showConfirmButton: false,
                  timer: 1500,
                    });
      navigate(from)
    }).catch(() => {
      
    })
    }
    

  return (
    <div className="flex items-center min-h-screen">
      <Helmet>
        <title>NestMate | Login</title>
      </Helmet>
      <div className="card w-11/12 mx-auto max-w-sm shrink-0 shadow-2xl">
        <div className="card-body ">
          <h1 className="text-3xl font-bold text-center">Login Account</h1>
          <form onSubmit={handleLogin} className="fieldset">
            <label className="label">Email</label>
            <input
              required
              name="email"
              type="email"
              className="input"
              placeholder="Email"
            />
            <label className="label">Password</label>
            <input
              required
              name="password"
              type="password"
              className="input"
              placeholder="Password"
            />

            <div>
            </div>

            <button className="btn btn-neutral mt-4" type="submit">
              Login
            </button>
             <fieldset className="border-t border-gray-400 mt-3">
              <legend className="text-lg font-semibold px-2 text-center">
                or
              </legend>
            </fieldset>
          </form>
          <button className="btn mt-4" onClick={handleGoogleLogin} >
               Login with Google
            </button>   
            <p className="mt-3">
              Don't have an account?{" "}
              <Link to="/register">
                <span className="text-purple-900 underline">Sign Up</span>
              </Link>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
