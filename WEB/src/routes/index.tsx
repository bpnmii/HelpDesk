import { BrowserRouter } from "react-router-dom";

import { Loading } from "../components/Loading";

import { useAuth } from "../hooks/useAuth";

import { AuthRoutes } from "./auth-routes";
//import { LoginRoutes } from "./login-routes";

export function Routes(){
    const { isLoading } = useAuth()

    function Route(){
      return <AuthRoutes />
        
    }

    if(isLoading){
        return <Loading/>
    }

    return (
        <BrowserRouter>
            <Route />
        </BrowserRouter>
    )
}