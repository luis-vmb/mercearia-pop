import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Store } from 'lucide-react';

export default function Login() {
    const [login, setLogin] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setErro('');

        try {
            const response = await api.post('/auth/login', { login, senha });
            if (response.data.mensagem === 'Login realizado com sucesso') {
                // Salvar user info no localStorage
                localStorage.setItem('usuario', JSON.stringify(response.data.usuario));
                navigate('/dashboard');
            }
        } catch (err) {
            setErro(err.response?.data?.erro || 'Erro ao conectar com o servidor. Verifique se o backend está rodando.');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 via-white to-orange-50 p-4">
            <div className="w-full max-w-md space-y-8 rounded-2xl bg-white border border-gray-200 p-8 shadow-xl shadow-purple-100/50">
                <div className="flex flex-col items-center space-y-4">
                    <div className="rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-4 shadow-lg shadow-purple-200">
                        <Store className="h-10 w-10 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        Mercearia Popular
                    </h2>
                    <p className="text-sm text-gray-500 text-center">
                        Entre com suas credenciais para acessar o sistema
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6 mt-8">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none text-gray-700">
                                Usuário
                            </label>
                            <Input
                                type="text"
                                placeholder="admin"
                                value={login}
                                onChange={(e) => setLogin(e.target.value)}
                                required
                                className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 focus-visible:ring-purple-500"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none text-gray-700">
                                Senha
                            </label>
                            <Input
                                type="password"
                                placeholder="••••"
                                value={senha}
                                onChange={(e) => setSenha(e.target.value)}
                                required
                                className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 focus-visible:ring-purple-500"
                            />
                        </div>
                    </div>

                    {erro && (
                        <div className="rounded-lg bg-red-50 border border-red-200 p-3 flex items-center justify-center">
                            <p className="text-sm text-red-600 font-medium text-center">{erro}</p>
                        </div>
                    )}

                    <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold shadow-lg shadow-purple-200 transition-all duration-200"
                    >
                        Entrar no Sistema
                    </Button>
                </form>
            </div>
        </div>
    );
}
