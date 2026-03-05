import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Usuarios from './pages/Usuarios';
import Produtos from './pages/Produtos';
import Clientes from './pages/Clientes';
import Vendas from './pages/Vendas';
import ConfigBanco from './pages/ConfigBanco';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50/30 text-gray-900 font-sans selection:bg-purple-500/20">
                <Routes>
                    <Route path="/" element={<Navigate to="/login" replace />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/usuarios" element={<Usuarios />} />
                    <Route path="/produtos" element={<Produtos />} />
                    <Route path="/clientes" element={<Clientes />} />
                    <Route path="/vendas" element={<Vendas />} />
                    <Route path="/config-banco" element={<ConfigBanco />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
