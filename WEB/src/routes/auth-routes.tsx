import { Routes, Route } from "react-router-dom";

import { AuthLayout } from "../components/AuthLayout";
import { SignUp } from "../pages/SignUp";
import { SignIn } from "../pages/SignIn";

export function AuthRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AuthLayout />}>
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/SignIn" element={<SignIn />} />
      </Route>
    </Routes>
  );
}
