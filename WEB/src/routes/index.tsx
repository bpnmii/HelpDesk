import { BrowserRouter } from "react-router-dom";

import { AuthRoutes } from "./auth-routes";
import { LoginRoutes } from "./login-routes";

export function Routes() {
  return (
    <BrowserRouter>
      <LoginRoutes />
    </BrowserRouter>
  );
}
