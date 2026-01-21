import { AuthProvider } from "./contexts/AuthContext.tsx"

import { Routes } from "./routes/index.tsx"

export function App(){
  return ( 
  <AuthProvider>
    <Routes/>
  </AuthProvider>
  )
}