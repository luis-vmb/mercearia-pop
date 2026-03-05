import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { ArrowLeft, Plus, Trash2, Pencil } from 'lucide-react';

export default function Clientes() {
    const navigate = useNavigate();
    const [clientes, setClientes] = useState([]);
    const [loading, setLoading] = useState(true);

    const [formConfig, setFormConfig] = useState({ open: false, isEditing: false, id: null });
    const [formData, setFormData] = useState({ nome: '', telefone: '', cpf: '' });

    useEffect(() => {
        carregarClientes();
    }, []);

    const carregarClientes = async () => {
        try {
            setLoading(true);
            const response = await api.get('/clientes');
            setClientes(response.data);
        } catch (err) {
            console.error("Erro ao carregar clientes:", err);
            alert("Erro ao carregar clientes. Verifique a conexão com o servidor.");
        } finally {
            setLoading(false);
        }
    };

    const handleSalvar = async (e) => {
        e.preventDefault();
        try {
            if (formConfig.isEditing) {
                await api.put(`/clientes/${formConfig.id}`, formData);
            } else {
                await api.post('/clientes', formData);
            }
            setFormConfig({ open: false, isEditing: false, id: null });
            setFormData({ nome: '', telefone: '', cpf: '' });
            carregarClientes();
        } catch (err) {
            console.error("Erro ao salvar cliente:", err);
            alert("Erro ao salvar cliente.");
        }
    };

    const handleExcluir = async (id) => {
        if (!window.confirm("Certeza que deseja excluir este cliente?")) return;
        try {
            await api.delete(`/clientes/${id}`);
            carregarClientes();
        } catch (err) {
            console.error("Erro ao excluir:", err);
            alert("Erro ao excluir cliente.");
        }
    };

    const abrirEdicao = (c) => {
        setFormData({ nome: c.nome || '', telefone: c.telefone || '', cpf: c.cpf || '' });
        setFormConfig({ open: true, isEditing: true, id: c.id });
    };

    const abrirCriacao = () => {
        setFormData({ nome: '', telefone: '', cpf: '' });
        setFormConfig({ open: true, isEditing: false, id: null });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 p-6">
            <div className="max-w-5xl mx-auto space-y-6">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" onClick={() => navigate('/dashboard')} className="bg-white border-gray-200 text-gray-600 hover:text-sky-600 hover:border-sky-300 shadow-sm">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <h1 className="text-2xl font-bold text-gray-800">Gerenciar Clientes</h1>
                    </div>
                    <Button onClick={abrirCriacao} className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white shadow-md shadow-sky-200">
                        <Plus className="mr-2 h-4 w-4" /> Novo Cliente
                    </Button>
                </div>

                {/* Form Panel */}
                {formConfig.open && (
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">
                            {formConfig.isEditing ? 'Editar Cliente' : 'Novo Cliente'}
                        </h2>
                        <form onSubmit={handleSalvar} className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-600">Nome</label>
                                    <Input
                                        value={formData.nome}
                                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                                        required
                                        className="bg-gray-50 border-gray-200 text-gray-900 focus-visible:ring-sky-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-600">Telefone</label>
                                    <Input
                                        value={formData.telefone}
                                        onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                                        className="bg-gray-50 border-gray-200 text-gray-900 focus-visible:ring-sky-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-600">CPF</label>
                                    <Input
                                        value={formData.cpf}
                                        onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
                                        className="bg-gray-50 border-gray-200 text-gray-900 focus-visible:ring-sky-500"
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end space-x-2 pt-2">
                                <Button type="button" variant="outline" onClick={() => setFormConfig({ open: false, isEditing: false, id: null })} className="border-gray-200 text-gray-600 hover:bg-gray-50">
                                    Cancelar
                                </Button>
                                <Button type="submit" className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white shadow-sm">
                                    Salvar
                                </Button>
                            </div>
                        </form>
                    </div>
                )}

                {/* List Panel */}
                <div className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
                    <Table>
                        <TableHeader className="bg-sky-50">
                            <TableRow className="border-gray-200 hover:bg-transparent">
                                <TableHead className="text-sky-700 font-semibold">ID</TableHead>
                                <TableHead className="text-sky-700 font-semibold">Nome</TableHead>
                                <TableHead className="text-sky-700 font-semibold">Telefone</TableHead>
                                <TableHead className="text-sky-700 font-semibold">CPF</TableHead>
                                <TableHead className="text-right text-sky-700 font-semibold">Ações</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loading ? (
                                <TableRow className="border-gray-100">
                                    <TableCell colSpan={5} className="text-center py-8 text-gray-400">
                                        Carregando...
                                    </TableCell>
                                </TableRow>
                            ) : clientes.length === 0 ? (
                                <TableRow className="border-gray-100">
                                    <TableCell colSpan={5} className="text-center py-8 text-gray-400">
                                        Nenhum cliente encontrado.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                clientes.map((c) => (
                                    <TableRow key={c.id} className="border-gray-100 hover:bg-sky-50/50">
                                        <TableCell className="font-medium text-gray-500">{c.id}</TableCell>
                                        <TableCell className="text-gray-800 font-medium">{c.nome}</TableCell>
                                        <TableCell className="text-gray-600">{c.telefone || '-'}</TableCell>
                                        <TableCell className="text-gray-600">{c.cpf || '-'}</TableCell>
                                        <TableCell className="text-right space-x-1">
                                            <Button variant="ghost" size="icon" onClick={() => abrirEdicao(c)} className="h-8 w-8 text-gray-400 hover:text-sky-600 hover:bg-sky-100">
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleExcluir(c.id)} className="h-8 w-8 text-gray-400 hover:text-red-600 hover:bg-red-100">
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
