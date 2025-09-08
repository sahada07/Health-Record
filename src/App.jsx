import React from 'react'

import './App.css'
import {Route,Routes} from 'react-router-dom'
import Dashboard from './Pages/Dashboard.tsx'
import Family from './Pages/FamilyIdentification.tsx'
import Sidebar from './Components/Sidebar.tsx'
import Create from './Pages/Create_family.tsx'
import Authentication from './Components/Auth/Authentication.tsx'
import { AuthProvider } from './AuthContext.tsx'
import Pregnancy_record from './Pages/Pregnancy_record.tsx'
import Pregnancy_mesage from './Pages/Pregnancy_mesage.tsx'
function App() {
 return (
    <AuthProvider>
      <Routes>
        <Route path="" element={<Dashboard/>} />
         <Route path="family" element={<Family/>} />
          <Route path="create" element={<Create/>} />
          <Route path="auth" element={<Authentication/>} />
          <Route path="record" element={<Pregnancy_record/>}/>
          <Route path ='pregnancy' element={<Pregnancy_mesage/>}/>
        </Routes>

     </AuthProvider>
  )
}

export default App;
