import { Outlet } from "react-router-dom";

import logo from "../assets/logo.svg"

import LoginBackground from "../assets/LoginBackground.svg"

export function AuthLayout() {
  return (
    <main style={{ backgroundImage: `url(${LoginBackground})` }} className="h-lvh flex justify-end bg-cover pt-8">

      <div/>

      <div className=" bg-white pt-12 flex flex-col items-center rounded-t-4xl md:w-1/3 sm:w-full md:rounded-tr-none">

        <header className="">
          <img src={logo} alt="HelpDesk Logo" className=""/>

        </header>

        <Outlet/>

      </div>

    </main>
  );
}
