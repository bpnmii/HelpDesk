import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useState } from "react";
import { Input } from "./Input";
import close from "../assets/icons/inative/Button.svg"
import { Button } from "./Button";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function Update({ isOpen, onClose }: ModalProps) {
  if (!isOpen) return null;

  const navigate = useNavigate();
  const user = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false)

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black opacity-20 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="fixed left-200 top-40 w-120 h-100 
                   bg-gray-600 rounded-2xl z-50 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <button onClick={onClose} className="absolute top-4 right-4">
            <img src={close} alt="Fechar" />
          </button>
          <h1 className="text-gray-200 text-heading-md mb-5">Cadastro de serviço</h1>
          <div className="h-0.5 bg-gray-500 mb-5"/>
        
        </div>
        <form>
          <Input 
            name="name" 
            required 
            legend="TITULO"
            type="name"
            placeholder="Nome do serviço"
            >
          </Input>
          <br />
          <Input 
            name="amount"
            required
            legend="VALOR"
            type="amount"

            placeholder="0,00"
           >
          </Input>
        </form>
        <br />
        
        <div className="h-0.5 bg-gray-500 mb-10"/>
        <div>
          <Button type="submit" isLoading={isLoading} >Salvar</Button>
        </div>
      </div>
    </>
  );
}
