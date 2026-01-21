import { useState } from "react"
import { z, ZodError } from "zod"
import { AxiosError } from "axios"
import { useNavigate } from "react-router-dom"

import { api } from "../services/api"

import { Input } from "../components/Input"
import { Button } from "../components/Button"

const signUpSchema = z.object({
    name: z.string().trim().min(1, {message: "Informe o nome"}),
    email: z.string().email({ message: "Informe o e-mail" }),
    password: z.string().min(6, { message: "Senha deve ter pelo menos 6 dígitos" }),
    passwordConfirm: z.string({message: "Confirme a senha"})
}).refine((data) => data.password === data.passwordConfirm, {
    message: "As senhas não são iguais",
    path: ["passwordConfirm"]
})

export function SignUp(){
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const navigate = useNavigate()

    async function onSubmit(e: React.FormEvent){
        e.preventDefault()

        try {
            setIsLoading(true)

            const data = signUpSchema.parse({
                name, 
                email, 
                password,
            })

            await api.post("/users", data)
            if(confirm("Cadastrado com sucesso, Ir para tela de entrar?")){
                navigate("/")
            }   

        } catch (error) {
            console.log(error)

            if (error instanceof ZodError){
                return alert(error.issues[0].message)
            }

            if (error instanceof AxiosError){
                return alert(error.response?.data.message)
            }

            alert("Não foi possível cadastrar!")
        } finally {
            setIsLoading(false)
        }

    }

    return (
        <main className="">
            <div>
                <form onSubmit={onSubmit} className="border border-gray-500 rounded-2xl p-12 pt-2 mt-8 bg-white">
                    <div className="mb-9">
                        <h1 className="text-lg mt-5" >Crie sua conta</h1>
                        <span className="text-xs text-gray-300 ">Informe seu nome, e-mail e senha </span>
                    </div>            
                    <Input name="name" required legend="NOME" placeholder="Digite o nome completo"  onChange={(e) => setName(e.target.value)}/>

                    <br />
                  

                    <Input name="email" required legend="E-MAIL" placeholder="exemplo@email.com" onChange={(e) => setEmail(e.target.value)}/>

                    <br />
                

                    <Input name="password" required legend="SENHA" placeholder="Digite sua senha" onChange={(e) => setPassword(e.target.value) }/>
                    
                    <span className=" text-xs text-gray-300 italic ">Minimo de 6 digitos</span>
                    
                    <br />
                    <br />
                    
                    <Button type="submit" isLoading = {isLoading} >
                        Cadastrar
                    </Button>
                    
                </form>
                <div className="bg-white border border-gray-500 rounded-2xl p-15 pt-2 pb-5 mt-8">
                    <h2  className="text-heading-md mt-5">Já tem uma conta?</h2>

                    <span className="text-xs text-gray-300 ">Entre agora mesmo</span>

                    <br />
                    <br />

                    <a href="/">
                        <Button isLoading={isLoading} className="bg-gray-500 text-black hover:bg-gray-400 hover:text-white">
                    Acessar conta
                        </Button>
                    </a>
                    
                </div>

            </div>
        </main>
    )
    
}