import './App.css'
import { BrowserRouter } from "react-router-dom";
import PrivateRoutesComponent from './components/private/PrivateRoutesComponent';
import PublicRoutesComponent from './components/public/PublicRoutesComponent';
// Import your components
function App() {
const isLoggedIn = true; // later this comes from auth
  return (
    
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <BrowserRouter>
           {isLoggedIn ? <PrivateRoutesComponent /> : <PublicRoutesComponent />}
      </BrowserRouter>
    </div>
  )
}

export default App