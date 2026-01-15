import { Input } from "../components/Input"
import { Button } from "../components/Button"

export function SignUp(){
    return (
        <main className="">
            <div>
                <form className="border border-gray-500 rounded-2xl p-15 pt-2 mt-8 bg-white">
                    <div className="mb-9">
                        <h1 className="text-lg mt-5" >Crie sua conta</h1>
                        <span className="text-xs text-gray-300 ">Informe seu nome, e-mail e senha </span>
                    </div>            
                    <Input name="name" required legend="NOME" placeholder="Digite o nome completo" />

                    <br />
                    <br />

                    <Input name="email" required legend="E-MAIL" placeholder="exemplo@email.com" />

                    <br />
                    <br />

                    <Input name="password" required legend="SENHA" placeholder="Digite sua senha" />
                    
                    <span className=" text-xs text-gray-300 italic ">Minimo de 6 digitos</span>
                    
                    <br />
                    <br />
                    
                    <Button type="submit">
                        Cadastrar
                    </Button>
                    
                </form>
                <div className="bg-white border border-gray-500 rounded-2xl p-15 pt-2 pb-5 mt-8">
                    <h2  className="text-heading-md mt-5">Já tem uma conta?</h2>

                    <span className="text-xs text-gray-300 ">Entre agora mesmo</span>

                    <br />
                    <br />

                    <a href="SignIn">
                        <Button className="bg-gray-500 text-black hover:bg-gray-400 hover:text-white">
                    Acessar conta
                        </Button>
                    </a>
                    
                </div>

            </div>
        </main>
    )
    
}