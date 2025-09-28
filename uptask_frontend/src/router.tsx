import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppLayout from '@/layouts/AppLayout'
import DashboardView from '@/views/DashboardView'
import CreateProjectView from './views/projects/CreateProjectView'

export default function Router() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Layout Principal */}
                <Route element={<AppLayout/>}> 
                    {/* Ruta Principal */}
                    <Route path='/' element={<DashboardView/>} index/>
                    <Route path='/projects/create' element={<CreateProjectView/>}/>
                    
                </Route>
            </Routes>
        </BrowserRouter>
    )
}