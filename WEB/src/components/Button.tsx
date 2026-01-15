
import { classMerge } from "../utils/classMerge"


type Props = React.ComponentProps<"button"> & {
    isLoading?: boolean
    variant?: "xs" | "sm" | "md" | "lg"
}

const variants = {
    button: {
        xs: "h4 w-4",
        sm: "h-12 ",
        md: "h-12 w-12 ",
        lg: "h-10 w-full",
    }
}

export function Button({ children, isLoading, className, type="button", variant= "lg", ...rest }: Props){
    return <button type={type} disabled={isLoading} className={classMerge(["flex items-center justify-center bg-black rounded-lg text-white cursor-pointer hover:bg-gray-300 transition ease-linear", variants.button[variant], isLoading && "cursor-progress" ,className])} {...rest} >
        { children }
    </button>
}