import { Outlet } from "react-router";

import logo from "../../public/logo.svg"

export function AuthLayout() {
  return (
    <div>
      <main>
        <img src={logo} alt="HelpDesk Logo" />
        <Outlet />
      </main>
    </div>
  )
}   