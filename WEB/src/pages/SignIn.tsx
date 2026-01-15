import { Input } from "../components/Input"
import { Button } from "../components/Button"

export function SignIn(){
    return (
        <div className="space-y-6">
            <form className="bg-white border border-gray-500 rounded-2xl p-15 pt-2 mt-8 shadow-sm">
                <div className="mb-9">
                    <h1 className="text-lg mt-5" >Acesse o portal</h1>
                    <span className="text-xs text-gray-300 ">Entre usando seu e-mail e senha cadastrados</span>
                </div>            

                <Input name="email" required legend="E-MAIL" placeholder="exemplo@email.com" />

                <br />
                <br />

                <Input name="password" required legend="SENHA" placeholder="Digite sua senha" />
                
                <br />
                <br />
                
                <Button type="submit">
                    Entrar
                </Button>
                
            </form>

            <div className="bg-white border border-gray-500 rounded-2xl p-15 pt-2 pb-5 mt-8">
                <h2  className="text-heading-md mt-5">Ainda não tem uma conta?</h2>

                <span className="text-xs text-gray-300 ">Cadastre agora mesmo</span>

                <br />
                <br />

                
                <a href="SignUp">
                    <Button className="bg-gray-500 text-black hover:bg-gray-400 hover:text-white">
                        Criar conta
                    </Button>
                </a>
               
            </div>

        </div>
    )
    
}