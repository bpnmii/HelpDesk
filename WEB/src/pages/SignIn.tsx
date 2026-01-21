import { useActionState } from "react"
import { z, ZodError} from "zod"
import { AxiosError } from "axios"
import { useNavigate } from "react-router-dom"

import { api } from "../services/api"
import { useAuth } from "../hooks/useAuth"

import { Input } from "../components/Input"
import { Button } from "../components/Button"


const SignInScheme = z.object({
    email: z.string({message: "Invalid Email"}),
    password: z.string().trim().min(1, {message: "Write the password"})
})

export function SignIn(){
    const [state, formAction, isLoading] = useActionState( SignIn, null)

    const auth = useAuth()

    // const navigate = useNavigate()

    async function SignIn(_: any ,formData: FormData){
        try {
            const data = SignInScheme.parse({
                email: formData.get("email"),
                password: formData.get("password"),
            })

            const response = await api.post("/sessions", data)
            auth.save(response.data)

            // navigate("/")
        } catch (error) {
            console.log(error)

            if(error instanceof ZodError){
                return { message: error.issues[0].message}
            }

            if(error instanceof AxiosError){
                return { message: error.response?.data.message}
            }

            return { message: "Não foi possível entrar!" }
        }
    }

    return (
        <div className="space-y-6">
            <form action={formAction} className="bg-white border border-gray-500 rounded-2xl p-12 pt-2 mt-8 shadow-sm">
                <div className="mb-9">
                    <h1 className="text-lg mt-5" >Acesse o portal</h1>
                    <span className="text-xs text-gray-300 ">Entre usando seu e-mail e senha cadastrados</span>
                </div>            

                <Input name="email" required legend="E-MAIL" placeholder="exemplo@email.com" />

                <br />

                <Input name="password" required legend="SENHA" placeholder="Digite sua senha" />
                
                <br />
                <br />
                
                <p className="text-sm text-feedback-danger text-center my-4 font-medium">
                    {
                        state?.message
                    }
                </p>
                
                <Button type="submit" isLoading={isLoading}>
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