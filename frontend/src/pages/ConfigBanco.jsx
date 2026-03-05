import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { ArrowLeft, Save, Activity, Database } from 'lucide-react';

export default function ConfigBanco() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        provider: 'postgresql',
        host: '',
        porta: '5432',
        banco: '',
        usuario: '',
        senha: '',
    });

    useEffect(() => {
        carregarConfig();
    }, []);

    const carregarConfig = async () => {
        try {
            const response = await api.get('/config/banco');
            if (response.data && Object.keys(response.data).length > 0) {
                setFormData(prev => ({
                    ...prev,
                    ...response.data,
                    provider: 'postgresql', // Sempre forçar PostgreSQL
                }));
            }
        } catch (err) {
            console.error("Erro ao carregar configuração:", err);
        }
    };

    const handleSalvar = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            await api.put('/config/banco', { ...formData, provider: 'postgresql' });
            alert("Configuração salva com sucesso!");
        } catch (err) {
            console.error("Erro ao salvar:", err);
            alert("Erro ao salvar configuração.");
        } finally {
            setLoading(false);
        }
    };

    const handleTestar = async () => {
        try {
            setLoading(true);
            const response = await api.post('/config/banco/testar', { ...formData, provider: 'postgresql' });
            if (response.data.ok) {
                alert("Sucesso: " + response.data.mensagem);
            } else {
                alert("Atenção: " + response.data.mensagem);
            }
        } catch (err) {
            console.error("Erro no teste:", err);
            alert("Falha na requisição de teste. Verifique o console ou conexão.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50 p-6">
            <div className="max-w-3xl mx-auto space-y-6">

                {/* Header */}
                <div className="flex items-center space-x-4 mb-8">
                    <Button variant="outline" size="icon" onClick={() => navigate('/dashboard')} className="bg-white border-gray-200 text-gray-600 hover:text-slate-700 hover:border-slate-300 shadow-sm">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <h1 className="text-2xl font-bold text-gray-800">Configuração do Banco de Dados</h1>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">

                    {/* PostgreSQL badge */}
                    <div className="flex items-center gap-3 mb-6 bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
                        <Database className="h-5 w-5 text-blue-600" />
                        <div>
                            <span className="text-sm font-semibold text-blue-800">PostgreSQL</span>
                            <p className="text-xs text-blue-600">Banco de dados relacional configurado</p>
                        </div>
                    </div>

                    <form onSubmit={handleSalvar} className="space-y-6">

                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-gray-800 pb-2 border-b border-gray-200">Conexão Principal</h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-600">Host</label>
                                    <Input
                                        placeholder="localhost"
                                        value={formData.host}
                                        onChange={(e) => setFormData({ ...formData, host: e.target.value })}
                                        className="bg-gray-50 border-gray-200 text-gray-900 focus-visible:ring-blue-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-600">Porta</label>
                                    <Input
                                        placeholder="5432"
                                        value={formData.porta}
                                        onChange={(e) => setFormData({ ...formData, porta: e.target.value })}
                                        className="bg-gray-50 border-gray-200 text-gray-900 focus-visible:ring-blue-500"
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-medium text-gray-600">Nome do Banco</label>
                                    <Input
                                        placeholder="mercearia"
                                        value={formData.banco}
                                        onChange={(e) => setFormData({ ...formData, banco: e.target.value })}
                                        className="bg-gray-50 border-gray-200 text-gray-900 focus-visible:ring-blue-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-600">Usuário</label>
                                    <Input
                                        placeholder="postgres"
                                        value={formData.usuario}
                                        onChange={(e) => setFormData({ ...formData, usuario: e.target.value })}
                                        className="bg-gray-50 border-gray-200 text-gray-900 focus-visible:ring-blue-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-600">Senha</label>
                                    <Input
                                        type="password"
                                        placeholder="••••••••"
                                        value={formData.senha}
                                        onChange={(e) => setFormData({ ...formData, senha: e.target.value })}
                                        className="bg-gray-50 border-gray-200 text-gray-900 focus-visible:ring-blue-500"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-end space-x-4 pt-4 border-t border-gray-200">
                            <Button type="button" variant="outline" onClick={handleTestar} disabled={loading} className="border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-800">
                                <Activity className="mr-2 h-4 w-4" />
                                Testar Conexão
                            </Button>
                            <Button type="submit" disabled={loading} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md shadow-blue-200">
                                <Save className="mr-2 h-4 w-4" />
                                Salvar Configurações
                            </Button>
                        </div>

                    </form>
                </div>

            </div>
        </div>
    );
}
