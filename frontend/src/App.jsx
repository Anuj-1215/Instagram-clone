import AppRoutes from './AppRoutes'
import "./features/shared/global.scss"
import "./style.scss"
import { AuthProvider } from './features/auth/auth.context'

const App = () => {
  return (
    <div>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </div>
  )
}

export default App
