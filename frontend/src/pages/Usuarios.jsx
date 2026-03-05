import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { ArrowLeft, Plus, Trash2, Pencil } from 'lucide-react';

export default function Usuarios() {
    const navigate = useNavigate();
    const [usuarios, setUsuarios] = useState([]);
    const [loading, setLoading] = useState(true);

    const [formConfig, setFormConfig] = useState({ open: false, isEditing: false, id: null });
    const [formData, setFormData] = useState({ nome: '', login: '', senha: '' });

    useEffect(() => {
        carregarUsuarios();
    }, []);

    const carregarUsuarios = async () => {
        try {
            setLoading(true);
            const response = await api.get('/usuarios');
            setUsuarios(response.data);
        } catch (err) {
            console.error("Erro ao carregar usuários:", err);
            alert("Erro ao carregar usuários. Verifique a conexão com o servidor.");
        } finally {
            setLoading(false);
        }
    };

    const handleSalvar = async (e) => {
        e.preventDefault();
        try {
            if (formConfig.isEditing) {
                await api.put(`/usuarios/${formConfig.id}`, { ...formData, ativo: true });
            } else {
                await api.post('/usuarios', formData);
            }
            setFormConfig({ open: false, isEditing: false, id: null });
            setFormData({ nome: '', login: '', senha: '' });
            carregarUsuarios();
        } catch (err) {
            console.error("Erro ao salvar usuário:", err);
            alert("Erro ao salvar usuário.");
        }
    };

    const handleExcluir = async (id) => {
        if (!window.confirm("Certeza que deseja excluir este usuário?")) return;
        try {
            await api.delete(`/usuarios/${id}`);
            carregarUsuarios();
        } catch (err) {
            console.error("Erro ao excluir:", err);
            alert("Erro ao excluir usuário.");
        }
    };

    const abrirEdicao = (u) => {
        setFormData({ nome: u.nome, login: u.login, senha: '' });
        setFormConfig({ open: true, isEditing: true, id: u.id });
    };

    const abrirCriacao = () => {
        setFormData({ nome: '', login: '', senha: '' });
        setFormConfig({ open: true, isEditing: false, id: null });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-violet-50 p-6">
            <div className="max-w-5xl mx-auto space-y-6">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" onClick={() => navigate('/dashboard')} className="bg-white border-gray-200 text-gray-600 hover:text-violet-600 hover:border-violet-300 shadow-sm">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <h1 className="text-2xl font-bold text-gray-800">Gerenciar Usuários</h1>
                    </div>
                    <Button onClick={abrirCriacao} className="bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white shadow-md shadow-violet-200">
                        <Plus className="mr-2 h-4 w-4" /> Novo Usuário
                    </Button>
                </div>

                {/* Form Panel */}
                {formConfig.open && (
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">
                            {formConfig.isEditing ? 'Editar Usuário' : 'Novo Usuário'}
                        </h2>
                        <form onSubmit={handleSalvar} className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-600">Nome</label>
                                    <Input
                                        value={formData.nome}
                                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                                        required
                                        className="bg-gray-50 border-gray-200 text-gray-900 focus-visible:ring-violet-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-600">Login</label>
                                    <Input
                                        value={formData.login}
                                        onChange={(e) => setFormData({ ...formData, login: e.target.value })}
                                        required
                                        className="bg-gray-50 border-gray-200 text-gray-900 focus-visible:ring-violet-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-600">
                                        Senha {formConfig.isEditing && <span className="text-gray-400 font-normal">(deixe em branco para manter)</span>}
                                    </label>
                                    <Input
                                        type="password"
                                        value={formData.senha}
                                        onChange={(e) => setFormData({ ...formData, senha: e.target.value })}
                                        required={!formConfig.isEditing}
                                        className="bg-gray-50 border-gray-200 text-gray-900 focus-visible:ring-violet-500"
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end space-x-2 pt-2">
                                <Button type="button" variant="outline" onClick={() => setFormConfig({ open: false, isEditing: false, id: null })} className="border-gray-200 text-gray-600 hover:bg-gray-50">
                                    Cancelar
                                </Button>
                                <Button type="submit" className="bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white shadow-sm">
                                    Salvar
                                </Button>
                            </div>
                        </form>
                    </div>
                )}

                {/* List Panel */}
                <div className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
                    <Table>
                        <TableHeader className="bg-violet-50">
                            <TableRow className="border-gray-200 hover:bg-transparent">
                                <TableHead className="text-violet-700 font-semibold">ID</TableHead>
                                <TableHead className="text-violet-700 font-semibold">Nome</TableHead>
                                <TableHead className="text-violet-700 font-semibold">Login</TableHead>
                                <TableHead className="text-violet-700 font-semibold">Status</TableHead>
                                <TableHead className="text-right text-violet-700 font-semibold">Ações</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loading ? (
                                <TableRow className="border-gray-100">
                                    <TableCell colSpan={5} className="text-center py-8 text-gray-400">
                                        Carregando...
                                    </TableCell>
                                </TableRow>
                            ) : usuarios.length === 0 ? (
                                <TableRow className="border-gray-100">
                                    <TableCell colSpan={5} className="text-center py-8 text-gray-400">
                                        Nenhum usuário encontrado.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                usuarios.map((u) => (
                                    <TableRow key={u.id} className="border-gray-100 hover:bg-violet-50/50">
                                        <TableCell className="font-medium text-gray-500">{u.id}</TableCell>
                                        <TableCell className="text-gray-800 font-medium">{u.nome}</TableCell>
                                        <TableCell className="text-gray-600">{u.login}</TableCell>
                                        <TableCell>
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${u.ativo ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                                                {u.ativo ? 'Ativo' : 'Inativo'}
                                            </span>
                                        </TableCell>
                                        <TableCell className="text-right space-x-1">
                                            <Button variant="ghost" size="icon" onClick={() => abrirEdicao(u)} className="h-8 w-8 text-gray-400 hover:text-violet-600 hover:bg-violet-100">
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleExcluir(u.id)} className="h-8 w-8 text-gray-400 hover:text-red-600 hover:bg-red-100">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>

            </div>
        </div>
    );
}
