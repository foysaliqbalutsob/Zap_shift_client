import React, { useState } from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../Hooks/useauth";
import { Link, Navigate, useNavigate } from "react-router";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import SocialLogIn from "../SocialLogIn/SocialLogIn";
import axios from "axios";
import useAxios from "../../Hooks/useAxios";

const Registration = () => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { registerUser,updateUserprofile } = useAuth();
  const axiosSecure = useAxios();
  const navigate = useNavigate();

  const handleRegistration = (data) => {
    console.log("Photo:", data.photo[0]);
    const ProfileImg =  data.photo[0]
    console.log(data, data.photo[0]);
    registerUser(data.email, data.password)
      .then((result) => {
        console.log(result);
        // store photo url
        const formData = new FormData();
        formData.append('image', ProfileImg);
        const image_API_URL =`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_HOST_NAME}`
        axios.post(image_API_URL, formData)
        .then(res =>{
          console.log('after upload : ', res.data.data.url);


          // update Profile 
          const userProfile = {
            displayName : data.name,
            PhotoUrl:res.data.data.url,
            email:data.email,



          }




          updateUserprofile(userProfile)
          .then(()=>{
            console.log(' user profile update done')
            axiosSecure.post('/users',userProfile).then(res =>{
              if(res.data.insertedId){
                console.log('user created in database')

              }
            })




             navigate("/", { replace: true });;
          } )
          .catch(error =>{
            console.log(error);
          } )




        })




        // update profile



      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="flex justify-center items-center border mt-10">
      <div>
        <h1>registration</h1>
        <form onSubmit={handleSubmit(handleRegistration)}>
          <fieldset className="fieldset">

            {/* photo field */}
            <label className="label">Photo</label>
            <input
              type="file"
              {...register("photo", {
                required: true,
              })}
              className="file-input"
              placeholder="Your photo"
            />
            {errors.photo?.type === "required" && (
              <p className="text-red-500">photo  is required.</p>
            )}



          {/* name field */}
            <label className="label">Name</label>
            <input
              type="text"
              {...register("name", {
                required: true,
              })}
              className="input"
              placeholder="Your Name"
            />
            {errors.name?.type === "required" && (
              <p className="text-red-500">Name is required.</p>
            )}

            {/* {email field} */}
            <label className="label">Email</label>
            <input
              type="email"
              {...register("email", {
                required: true,
              })}
              className="input"
              placeholder="Email"
            />
            {errors.email?.type === "required" && (
              <p className="text-red-500">email is required.</p>
            )}





            {/* {password field} */}

            <label className="label">Password</label>
            <label className="label">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                {...register("password", {
                  required: true,
                  minLength: 8,
                  pattern: {
                    value:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/,
                    message:
                      "Password must contain uppercase, lowercase, number & special character",
                  },
                })}
                className="input pr-10"
                placeholder="Password"
              />
              {/* Toggle icon */}
              <div
                className="absolute left-60 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </div>
            </div>

            {errors.password?.type === "required" && (
              <p className="text-red-500">Password is required</p>
            )}
            {errors.password?.type === "minLength" && (
              <p className="text-red-500">
                Password must be at least 8 characters
              </p>
            )}
            {errors.password?.type === "pattern" && (
              <p className="text-red-500">{errors.password.message}</p>
            )}

            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn bg-primary  mt-4">Register</button>
          </fieldset>
        </form>
        <SocialLogIn></SocialLogIn>
        <Link  to={"/login"} className="underline text-xs text-blue-400">
         Already Have an account? logIn
          
        </Link>
      </div>
    </div>
  );
};

export default Registration;
