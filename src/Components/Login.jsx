import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="bg-[#42C8B7] font-bold text-[1.5rem] min-h-[100vh] flex items-start justify-center px-[1rem] py-[2rem]">
      <div className="bg-white pb-[3rem] rounded-xl flex flex-col gap-[2rem] w-[100%] sm:w-[80%] lg:w-[40%]">
        <p className="text-center text-[1.5rem] pt-[1rem]">Login</p>

        <div className="flex flex-col px-[1rem] gap-[1rem]">
          <div className="flex flex-col w-[100%]">
            <label className="capitalize text-[1rem]">email address</label>
            <input
              type="email"
              placeholder="Enter Email"
              className="border h-[3.3rem] text-[1rem] font-normal rounded-md outline-[#42C8B7] px-[1rem]"
            />
          </div>

          <div className="flex flex-col w-[100%]">
            <label className="capitalize text-[1rem]">password</label>
            <input
              type="password"
              placeholder="Enter Password"
              className="border h-[3.3rem] text-[1rem] font-normal rounded-md outline-[#42C8B7] px-[1rem]"
            />
          </div>

          <button className="bg-[#42C8B7] text-white py-[1rem] rounded-md font-bold text-[1rem]">
            Login
          </button>
        </div>

        <div className="text-center">
          <p className="text-center text-[1rem] font-normal">Don't have an account</p>
          <Link to="/signup" className="text-center font-normal text-[1rem] text-[blue]">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
