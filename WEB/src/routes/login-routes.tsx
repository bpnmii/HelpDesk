import { Routes, Route } from "react-router-dom";

import { LoginLayout } from "../components/LoginLayout";
import { ClientCalls } from "../pages/client/ClientCalls";
import { ClientNewCalls } from "../pages/client/ClientNewCalls";

export function LoginRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginLayout />}>
        <Route index element={<ClientNewCalls />} />
        <Route path="/ClientCalls" element={<ClientCalls />} />
        <Route path="/ClientNewCalls" element={<ClientNewCalls />} />
      </Route>
    </Routes>
  );
}
