import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CMSProvider } from './context/CMSContext'
import { SnackbarProvider } from './context/SnackbarContext'
import AppRoutes from './routes/AppRoutes'

export default function App() {
  return (
    <BrowserRouter>
      <SnackbarProvider>
        <AuthProvider>
          <CMSProvider>
            <AppRoutes />
          </CMSProvider>
        </AuthProvider>
      </SnackbarProvider>
    </BrowserRouter>
  )
}
