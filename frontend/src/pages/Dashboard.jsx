import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Package, ShoppingCart, Settings, UsersRound, LogOut, Store, User } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Dashboard() {
    const navigate = useNavigate();
    const [usuario, setUsuario] = useState(null);

    useEffect(() => {
        const stored = localStorage.getItem('usuario');
        if (stored) {
            setUsuario(JSON.parse(stored));
        }
    }, []);

    const handleLogoff = () => {
        localStorage.removeItem('usuario');
        navigate('/login');
    };

    const cards = [
        {
            label: 'Usuários',
            icon: UsersRound,
            path: '/usuarios',
            color: 'from-violet-500 to-purple-600',
            shadow: 'shadow-violet-200',
            iconBg: 'bg-violet-100 text-violet-600',
        },
        {
            label: 'Produtos',
            icon: Package,
            path: '/produtos',
            color: 'from-emerald-500 to-green-600',
            shadow: 'shadow-emerald-200',
            iconBg: 'bg-emerald-100 text-emerald-600',
        },
        {
            label: 'Clientes',
            icon: Users,
            path: '/clientes',
            color: 'from-sky-500 to-blue-600',
            shadow: 'shadow-sky-200',
            iconBg: 'bg-sky-100 text-sky-600',
        },
        {
            label: 'Vendas',
            icon: ShoppingCart,
            path: '/vendas',
            color: 'from-orange-500 to-amber-600',
            shadow: 'shadow-orange-200',
            iconBg: 'bg-orange-100 text-orange-600',
        },
        {
            label: 'Config. Banco',
            icon: Settings,
            path: '/config-banco',
            color: 'from-slate-500 to-gray-600',
            shadow: 'shadow-slate-200',
            iconBg: 'bg-slate-100 text-slate-600',
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-orange-50 p-4 md:p-8">
            <div className="w-full max-w-5xl mx-auto space-y-8">

                {/* Top bar: User info + Logoff */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-2 shadow-md">
                            <Store className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-lg font-semibold text-gray-700 hidden sm:block">Sistema de Gestão</span>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* User info badge */}
                        {usuario && (
                            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm">
                                <User className="h-4 w-4 text-purple-500" />
                                <span className="text-sm font-medium text-gray-700">{usuario.nome}</span>
                            </div>
                        )}

                        {/* Logoff button */}
                        <Button
                            onClick={handleLogoff}
                            className="bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white shadow-md shadow-rose-200 transition-all duration-200"
                        >
                            <LogOut className="mr-2 h-4 w-4" />
                            Sair
                        </Button>
                    </div>
                </div>

                {/* Title */}
                <div className="text-center space-y-2 pt-4">
                    <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
                        Mercearia Popular
                    </h1>
                    <p className="text-gray-500 text-lg">Painel de Controle</p>
                </div>

                {/* Navigation Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                    {cards.map((card) => (
                        <button
                            key={card.path}
                            onClick={() => navigate(card.path)}
                            className={`group relative overflow-hidden rounded-2xl bg-white border border-gray-100 p-6 shadow-lg ${card.shadow} hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer text-left`}
                        >
                            {/* Colored gradient strip at top */}
                            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.color}`} />

                            <div className="flex flex-col items-center gap-4 pt-2">
                                <div className={`rounded-xl ${card.iconBg} p-4 transition-transform duration-300 group-hover:scale-110`}>
                                    <card.icon className="h-8 w-8" />
                                </div>
                                <span className="text-lg font-semibold text-gray-800">{card.label}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
