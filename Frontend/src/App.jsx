import {RouterProvider} from 'react-router'
import {router} from './app.routes.jsx'
import { AuthProvider } from './features/auth/auth.context.jsx'
function App() {
 

  return (
    <AuthProvider>  {/* Wrap the application with AuthProvider to provide authentication context to all components */}
    <RouterProvider router={router} />
     </AuthProvider>
  )
}

export default App
