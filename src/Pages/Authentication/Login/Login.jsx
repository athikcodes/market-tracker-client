import React from "react";
import { useForm } from "react-hook-form";
import Lottie from "lottie-react";
import loginAnim from "../../../assets/Animation - 1751967742273.json"; // you can use same animation
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";
import { toast, ToastContainer } from "react-toastify";
import SocialLogin from "../../Shared/SocialLogin/SocialLogin";

const Login = () => {
  const { signUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/' ;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    signUser(data.email, data.password)
      .then((result) => {
        console.log("Login successful:", result.user);
        toast.success("Login Successful!");
        navigate(from); 
      })
      .catch((error) => {
        console.error("Login error:", error.message);
        toast.error(`Login Failed: ${error.message}`);
      });
  };

  return (
    <div className="mt-20 flex justify-center px-4">
      <div className="md:p-10 grid grid-cols-1 md:grid-cols-2 gap-7 items-center w-210">
        {/* Form */}
        <div className="shadow-lg rounded-2xl p-4">
          <ToastContainer />
          <h2 className="text-3xl font-bold mb-4 text-center">Login to Your Account</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
              {...register("password", { required: "Password is required" })}
              placeholder="Password"
              className="input input-bordered w-full"
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}

            <button type="submit" className="btn btn-primary w-full">Login</button>

            <p className="text-sm text-center">
              Don’t have an account?{" "}
              <Link to="/register" className="text-blue-600 underline">Register here</Link>
            </p>
          </form>
          <SocialLogin></SocialLogin>
        </div>

        {/* Animation */}
        <div className="hidden md:block">
          <Lottie animationData={loginAnim} loop={true} style={{ width: 300, height: 300 }} />
        </div>
      </div>
    </div>
  );
};

export default Login;
