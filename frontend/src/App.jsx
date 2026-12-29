import AppRoutes from './AppRoutes'
import "./features/shared/global.scss"
import "./style.scss"
import { AuthProvider } from './features/auth/auth.context'
import { PostContextProvider } from './features/post/post.context'

const App = () => {
  return (
    <div>
      <AuthProvider>
        <PostContextProvider>
          <AppRoutes />
        </PostContextProvider>
      </AuthProvider>
    </div>
  )
}

export default App
