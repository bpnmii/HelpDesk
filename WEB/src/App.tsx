import { AuthProvider } from "./contexts/AuthContext.tsx"

import { Index } from "./routes/index.tsx"

export function App(){
  return ( 
  <AuthProvider>
    <Index/>
  </AuthProvider>
  )
}