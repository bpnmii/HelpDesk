import { Outlet } from "react-router-dom";
import { Button } from "./Button";


import ClientLogo from "../assets/ClientLogo.svg"
import clipboard from "../assets/icons/inative/clipboard-list.svg"
import plus from "../assets/icons/inative/plus1.svg"

// import hoverclipboard from "../assets/icons/hover/hover-clipboard-list.svg"
// import hoverplus from "../assets/icons/hover/hover-plus.svg"


export function LoginLayout() {
  return (
    <main className=" h-lvh flex bg-gray-100">
        <aside className="w-1/8 flex flex-col p-3 justify-between">
            <div >
                <img src={ClientLogo} alt="" />
                <a href="">
                    <Button className="bg-gray-100 border-none hover:bg-blue-dark">
                        <img src={clipboard} alt="" className="pr-2"/>
                        Meus chamados
                    </Button>
                </a>
            
                <a href="">
                    <Button className="bg-gray-100 border-none hover:bg-blue-dark">
                        <img src={plus} alt="" className="pr-4 "/>
                        Criar chamado
                    </Button>
                </a>
            </div >

            <div>
                <div className="h-0.5 bg-gray-200"></div>
                <img src="" alt="" />

                <div>
                    <h2 className="text-sm text-gray-600">Usuário Cliente</h2>
                    <span className="text-xs text-gray-400">user.client@test.com</span>
                </div>
            </div>
        </aside>
        <Outlet />
    </main>
  );
}
