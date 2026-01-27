// import { z, ZodError } from "zod";
// import { AxiosError } from "axios";
// import { api } from "../services/api";
// import { useEffect, useState } from "react";
// import { useAuth } from "../hooks/useAuth";

import left from "../assets/icons/inative/arrow-left.svg"

import { useNavigate } from "react-router-dom";

export function CallDetail(){
    const navigate = useNavigate()

    return( 
        <main className="p-10">
            <button onClick={() => navigate(-1)} className="border-transparent bg-transparent flex ">
                <img src={left} alt="" className="flex flex-col"/>
                <span className="text-gray-300 text-xs mt-0.5">Voltar</span>
            </button>

            <h1 className="text-xl text-blue-dark font-semibold mt-3">
                Detalhes do Chamado
            </h1>

          <form className="flex gap-12 mb-10">
                    <div className="border border-gray-500 p-4 rounded-2xl w-120 h-75">
                      <div className="pb-6">
                        <h2 className="text-xs text-gray-300">0004</h2>
                        <span className="text-mb text-gray-200">
                          Backup não está funcionando	
                        </span>
                      </div>

                      <span className="text-xs text-gray-400 ">Descrição</span>
                      <p className="text-sm text-gray-200 mb-5">O sistema de backup automático parou de funcionar. Última execução bem-sucedida foi há uma semana.</p>

                      <span className="text-xs text-gray-400">Categoria</span>
                      <p className="text-sm text-gray-200 mb-5">Recuperação de Dados</p>

                    <div className="flex justify-between">
                      <div>
                        <span className="text-xs text-gray-400">Criado em</span>
                        <p className="text-sm text-gray-200 mb-5">12/04/25 09:12</p>
                      </div>
                      <div>
                        <span className="text-xs text-gray-400">Atualizado em</span>
                        <p className="text-sm text-gray-200">12/04/25 15:20</p>
                      </div>
                    </div>
                    
                    </div>


                    <div className="border border-gray-500 p-4 rounded-2xl w-100 h-70">
                        <p className="text-sm text-gray-200">Técnico responsável</p>
                      <h2 className="text-md text-gray-200">Carlos Silva</h2>
                      <p className="text-xs text-gray-300 relative pb-5">
                        carlos.silva@test.com
                      </p>
                      <p className="text-xs text-gray-400">Valores</p>
                      <div className="flex justify-between">
                        <p className="text-xs text-gray-200 pb-3.5">Preço base</p>
                        <p className="text-xs text-gray-200 pb-3.5">
                            R${" "}
                            <span className="text-xs text-gray-200 relative pb-10">
                            
                            </span>
                        </p>
                      </div>

                      <p className="text-xs text-gray-400"> Adicionais</p>
                      <div className="flex justify-between">
                        <p className="text-xs text-gray-200"> Assinatura de backup</p>
                        <p className="text-xs text-gray-200 relative pb-5">
                            R${" "}
                            <span className="text-xs text-gray-200 relative pb-10">
                            </span>
                        </p>
                      </div>
                      <div className="flex justify-between">
                        <p className="text-xs text-gray-200"> Formatação do PC</p>
                        <p className="text-xs text-gray-200 relative pb-5">
                            R${" "}
                            <span className="text-xs text-gray-200 relative pb-10">
                            
                            </span>
                        </p>
                      </div>

                      <div className="bg-gray-500 h-0.5 w-full"/>
                        
                      <div className="flex justify-between">
                        <p className="text-sm text-gray-200"> Total</p>
                        <p className="text-sm text-gray-200 relative pb-5">
                            R${" "}
                            <span className="text-sm text-gray-200 relative pb-10">
                            
                            </span>
                        </p>
                      </div>
                    </div>
                  </form>
        </main>
    )
}