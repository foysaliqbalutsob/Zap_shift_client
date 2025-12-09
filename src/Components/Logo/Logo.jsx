import React from "react";
import logo from "../../assets/banner/logo.png";
import { Link } from "react-router";

const Logo = () => {
  return (
    <div className="flex  items-end  ">
      <img src={logo} alt="" />
      <h1 className="text-3xl font-bold -ms-4"><Link to={'/'}>ZapShift</Link></h1>
    </div>
  );
};

export default Logo;
