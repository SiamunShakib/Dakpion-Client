import React, { use } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";
import { AuthContext } from "../../AuthContext";

const Register = () => {
  // const { createUser, setUser, updateUser, loginWithGoogle } = use(AuthContext);
  const { createUser , loginWithGoogle, updateUser } = use(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleCreateUser = (e) => {
    e.preventDefault();
    const form = e.target;
    // const {email,  password, ...rest } = Object.fromEntries(formData.entries());
       const formData = new FormData(form);
    const {email,  password } = Object.fromEntries(formData.entries());
 
    console.log(formData)
    // const user = {email, ...rest}

    createUser(email, password)
      .then(() => {

        updateUser({
          displayName: formData.get('name'), 
          photoURL: formData.get('photo')
        })
      //   .then(() => {
      //      // save profile info into DB
      //   fetch("https://nest-mate-server-two.vercel.app/users", {
      //     method: "POST",
      //     headers: { "content-type": "application/json" },
      //     body: JSON.stringify(user),
      //   })
      //     .then((res) => res.json())
      //     .then((data) => {
      //       if (data.insertedId) {
      //         setUser({user});
      //         Swal.fire({
      //           position: "top-end",
      //           icon: "success",
      //           title: "Your account is created",
      //           showConfirmButton: false,
      //           timer: 1500,
      //         });
      //         navigate(from, {replace: true});
      //       }
      //     });
      // })
      // .catch((error) => {
      //    Swal.fire("Error", "Google login failed", error);
      // });
          
        })
        
  };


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
              navigate(from, {replace: true});
    }).catch((error) => {
      Swal.fire("Error", "Google login failed", error);
    });
    }

  return (
    <div className="flex items-center min-h-screen">
      <Helmet>
      <title>NestMate | Register</title>
      </Helmet>

      <div className="card w-11/12 mx-auto  max-w-sm shrink-0 shadow-2xl">
        <div className="card-body rounded-xl">
          <h1 className="text-3xl font-bold text-center">Create an Account</h1>
          <form onSubmit={handleCreateUser} className="fieldset">
            <label className="label">Name</label>
            <input
              required
              name="name"
              type="text"
              className="input"
              placeholder="Enter your name:"
            />
            <label className="label">Email</label>
            <input
              required
              name="email"
              type="email"
              className="input"
              placeholder="Enter your Email"
            />
            <label className="label">Photo URL</label>
            <input
              required
              name="photo"
              type="text"
              className="input"
              placeholder="Enter you photo URL"
            />
            <label className="label">Password</label>
            <label className="input validator">
              <input
                required
                name="password"
                placeholder="Enter Password"
                minlength="6"
                pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}"
                title="Length must be at least 6 character, including number, lowercase letter, uppercase letter"
              />

            </label>
            <p className="validator-hint hidden">
              Must be more than 8 characters, including
              <br />
              At least one number <br />
              At least one lowercase letter <br />
              At least one uppercase letter
            </p>

            <button type="submit" className="btn btn-neutral mt-4">
              Register
            </button>

            <fieldset className="border-t border-gray-400 mt-3">
              <legend className="text-lg font-semibold px-2 text-center">
                or
              </legend>
            </fieldset>
           
          </form>
           <button className="btn" onClick={handleGoogleLogin}>Continue with Google</button>

            <p className="mt-3">
              Already have an account?{" "}
              <Link to="/login">
                <span className="text-purple-900 underline">Login</span>
              </Link>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
