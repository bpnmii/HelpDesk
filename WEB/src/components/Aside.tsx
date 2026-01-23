import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

import { Button } from "./Button";

import User from "../assets/user.png";
import LogoOn from "../assets/Logo_IconLight.svg"

import clipboard from "../assets/icons/inative/clipboard-list.svg";
import plus from "../assets/icons/inative/plus1.svg";
import brifecase from "../assets/icons/inative/briefcase-business.svg";
import wrench from "../assets/icons/inative/wrench.svg";
import users from "../assets/icons/inative/users.svg";

import hoverclipboard from "../assets/icons/hover/hover-clipboard-list.svg";
import hoverplus from "../assets/icons/hover/hover-plus.svg";
import hoverbrifecase from "../assets/icons/hover/hover-briefcase-business.svg";
import hoverwrench from "../assets/icons/hover/hover-wrench.svg";
import hoverusers from "../assets/icons/hover/hover-users.svg";
import Modal from "./ModalUser";
import { useAuth } from "../hooks/useAuth";
import { Profile } from "./Profile";

export function Aside() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<
    "calls" | "create" | "clients" | "technicals" | "services"
  >("calls");

  const [isOpen, setIsOpen] = useState(false);
  const user = useAuth();
   const [profileOpen, setProfileOpen] = useState(false)
  
  return (
    <main className=" h-lvh flex bg-gray-100">
      <aside className="w-1/8 flex flex-col p-3 justify-between">
        <div className="">
          <div className="flex m-2 mb-4 gap-2">
              <img src={LogoOn} alt="" className="h-12" />
                <div className="flex flex-col">
                    <p className="text-lg text-gray-600 m-0 p-0">HelpDesk</p>
                      <span className="text-xs text-blue-light uppercase">
                          {user.session?.user.role==="admin"? "Admin" : ""}
                          {user.session?.user.role==="technical"? "Técnico" : ""}
                          {user.session?.user.role==="client"? "Cliente" : ""}
                      </span>
                    </div>
                </div>
          <Button
            onClick={() => (setSelected("calls"), navigate("/Calls"))}
            data-selected={selected === "calls"}
            className="bg-gray-100 text-gray-400 border-none justify-normal pl-4 data-[selected=true]:bg-blue-dark data-[selected=true]:text-white mb-5"
          >
            <img
              src={selected === "calls" ? hoverclipboard : clipboard}
              alt=""
              className="pr-2"
            />
            {user.session?.user.role === "admin" ? "Chamados" : "Meus chamados"}
          </Button>

          {user.session?.user.role === "client" ? (
            <Button
              onClick={() => (setSelected("create"), navigate("/NewCalls"))}
              data-selected={selected === "create"}
              className="bg-gray-100 text-gray-400 border-none justify-normal pl-4 data-[selected=true]:bg-blue-dark data-[selected=true]:text-white mb-5"
            >
              <img
                src={selected === "create" ? hoverplus : plus}
                alt=""
                className="pr-4 "
              />
              Criar chamado
            </Button>
          ) : (
            ""
          )}

          {user.session?.user.role === "admin" ? (
            <Button
              onClick={() => (setSelected("clients"), navigate("/Client"))}
              data-selected={selected === "clients"}
              className="bg-gray-100 text-gray-400 border-none justify-normal pl-4 data-[selected=true]:bg-blue-dark data-[selected=true]:text-white mb-5"
            >
              <img
                src={selected === "clients" ? hoverbrifecase : brifecase}
                alt=""
                className="pr-4 "
              />
              Clientes
            </Button>
          ) : (
            ""
          )}

          {user.session?.user.role === "admin" ? (
            <Button
              onClick={() => (
                setSelected("technicals"),
                navigate("/Technicals")
              )}
              data-selected={selected === "technicals"}
              className="bg-gray-100 text-gray-400 border-none justify-normal pl-4 data-[selected=true]:bg-blue-dark data-[selected=true]:text-white mb-5"
            >
              <img
                src={selected === "technicals" ? hoverusers : users}
                alt=""
                className="pr-4 "
              />
              Técnicos
            </Button>
          ) : (
            ""
          )}

          {user.session?.user.role === "admin" ? (
            <Button
              onClick={() => (setSelected("services"), navigate("/Services"))}
              data-selected={selected === "services"}
              className="bg-gray-100 text-gray-400 border-none justify-normal pl-4 data-[selected=true]:bg-blue-dark data-[selected=true]:text-white mb-5"
            >
              <img
                src={selected === "services" ? hoverwrench : wrench}
                alt=""
                className="pr-4 "
              />
              Serviços
            </Button>
          ) : (
            ""
          )}
        </div>

        <div className="flex flex-col gap-4">
          <div className="h-0.5 bg-gray-200"></div>

          <div className="flex gap-4" onClick={() => setIsOpen(true)}>
            <img src={User} alt="" className="rounded-full h-10 " />
            <div>
              <h2 className="text-sm text-gray-600">{user.session?.user.name}</h2>
              <span className="text-xs text-gray-400">
                {user.session?.user.email}
              </span>
            </div>
          </div>
        </div>
      </aside>

      <div className="w-7/8 borde-none rounded-tl-2xl p-12 pt-2 mt-5 bg-gray-600">
        <Outlet />
      </div>

      <Modal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
        }}
      />

      <Profile
        isOpen={profileOpen}
        onClose={() => {
          setProfileOpen(false);
        }}
          children={undefined}
      />
      
    </main>
  );
}
