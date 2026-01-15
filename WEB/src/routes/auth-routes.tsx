import { Routes, Route } from "react-router-dom";

import { AuthLayout } from "../components/AuthLayout";
import { SignUp } from "../pages/SignUp";
import { SignIn } from "../pages/SignIn";

export function AuthRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AuthLayout />}>
        <Route index element={<SignIn />} /> 
        <Route path="/SignIn" element={<SignIn />} />
        <Route path="/SignUp" element={<SignUp />} />
      </Route>
    </Routes>
  );
}
