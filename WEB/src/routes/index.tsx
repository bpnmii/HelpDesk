import { Route, Routes } from "react-router-dom"
import { BrowserRouter } from "react-router-dom"

import { AuthLayout } from "../components/AuthLayout"

import { NotFound } from "../pages/NotFound"
import { SignIn } from "../pages/SignIn"
import { SignUp } from "../pages/SignUp"

//import { useAuth } from "../hooks/useAuth";

import { Aside } from "../components/Aside"

import {Calls} from "../pages/Calls"
import { NewCalls } from "../pages/NewCalls"

import { Client } from "../pages/Client"
import { Technicals } from "../pages/Technicals"
import { Services } from "../pages/Services"

import { Profile } from "../pages/Profile"

export function Index(){
    return(
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<AuthLayout />}>
                <Route path="/" element={<SignIn/>}/>
                <Route path="/SignUp" element={<SignUp/>}/>
            </Route>


            <Route path="/" element={<Aside />}>
                <Route path="/Calls" element={<Calls/>} />
                <Route path="/NewCalls" element={<NewCalls />} />
                <Route path="/Client" element={<Client/>} />
                <Route path="/Technicals" element={<Technicals/>} />
                <Route path="/Services" element={<Services/>} />
                <Route path="/Profile" element={<Profile/>} />
            </Route>

            <Route path="*" element={<NotFound/>}/>
        </Routes>
      </BrowserRouter>  
    )
}