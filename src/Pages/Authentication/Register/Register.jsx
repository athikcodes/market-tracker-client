import React from "react";
import { useForm } from "react-hook-form";
import Lottie from "lottie-react";
import registerAnim from "../../../assets/Animation - 1751967742273.json";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";
import { toast, ToastContainer } from "react-toastify";
import SocialLogin from "../../Shared/SocialLogin/SocialLogin";
import { updateProfile } from "firebase/auth";

const Register = () => {
    const {createUser} = useAuth()
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from || '/' ;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    createUser(data.email, data.password)
      .then((result) => {
        // ✅ Update Firebase user profile with name & photo
        return updateProfile(result.user, {
          displayName: data.name,
          photoURL: data.photoURL
        });
      })
      .then(() => {
        toast.success("Registration Successful!");
        reset(); 
        navigate(from)
      })
      .catch((error) => {
        console.error(error);
        toast.error(`Registration Failed: ${error.message}`);
      });
  };


  return (
    <div className="mt-20 flex  justify-center  px-4">
        
      <div className=" md:p-10 grid grid-cols-1 md:grid-cols-2 gap-7 items-center w-210">
        
        {/* Form */}
        <div className="shadow-lg rounded-2xl p-4">
            <ToastContainer />
          <h2 className="text-3xl font-bold mb-4 text-center">Create Your Account</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Name */}
            <input
              {...register("name", { required: "Name is required" })}
              placeholder="Full Name"
              className="input input-bordered w-full"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}

            {/* Email */}
            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              placeholder="Email"
              className="input input-bordered w-full"
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}

            {/* Password */}
            <input
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "At least 6 characters" },
              })}
              placeholder="Password"
              className="input input-bordered w-full"
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}

            {/* Photo URL (optional) */}
            <input
              type="text"
              {...register("photoURL")}
              placeholder="Photo URL (optional)"
              className="input input-bordered w-full"
            />

            <button type="submit" className="btn btn-primary w-full">Register</button>

            <p className="text-sm text-center">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600 underline">Login here</Link>
            </p>
          </form>
          <SocialLogin></SocialLogin>
        </div>

        {/* Animation */}
        <div className="hidden md:block">
          <Lottie animationData={registerAnim} loop={true} style={{ width: 300, height: 300 }} />
        </div>
      </div>
    </div>
  );
};

export default Register;
