import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { ArrowLeft, Plus, Trash2, Pencil } from 'lucide-react';

export default function Produtos() {
    const navigate = useNavigate();
    const [produtos, setProdutos] = useState([]);
    const [loading, setLoading] = useState(true);

    const [formConfig, setFormConfig] = useState({ open: false, isEditing: false, id: null });
    const [formData, setFormData] = useState({ nome: '', preco: '', estoque: '' });

    useEffect(() => {
        carregarProdutos();
    }, []);

    const carregarProdutos = async () => {
        try {
            setLoading(true);
            const response = await api.get('/produtos');
            setProdutos(response.data);
        } catch (err) {
            console.error("Erro ao carregar produtos:", err);
            alert("Erro ao carregar produtos. Verifique a conexão com o servidor.");
        } finally {
            setLoading(false);
        }
    };

    const handleSalvar = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                nome: formData.nome,
                preco: parseFloat(formData.preco),
                estoque: parseInt(formData.estoque, 10),
            };

            if (formConfig.isEditing) {
                await api.put(`/produtos/${formConfig.id}`, payload);
            } else {
                await api.post('/produtos', payload);
            }
            setFormConfig({ open: false, isEditing: false, id: null });
            setFormData({ nome: '', preco: '', estoque: '' });
            carregarProdutos();
        } catch (err) {
            console.error("Erro ao salvar produto:", err);
            alert("Erro ao salvar produto.");
        }
    };

    const handleExcluir = async (id) => {
        if (!window.confirm("Certeza que deseja excluir este produto?")) return;
        try {
            await api.delete(`/produtos/${id}`);
            carregarProdutos();
        } catch (err) {
            console.error("Erro ao excluir:", err);
            alert("Erro ao excluir produto.");
        }
    };

    const abrirEdicao = (p) => {
        setFormData({ nome: p.nome, preco: p.preco, estoque: p.estoque });
        setFormConfig({ open: true, isEditing: true, id: p.id });
    };

    const abrirCriacao = () => {
        setFormData({ nome: '', preco: '', estoque: '' });
        setFormConfig({ open: true, isEditing: false, id: null });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 p-6">
            <div className="max-w-5xl mx-auto space-y-6">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" onClick={() => navigate('/dashboard')} className="bg-white border-gray-200 text-gray-600 hover:text-emerald-600 hover:border-emerald-300 shadow-sm">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <h1 className="text-2xl font-bold text-gray-800">Gerenciar Produtos</h1>
                    </div>
                    <Button onClick={abrirCriacao} className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white shadow-md shadow-emerald-200">
                        <Plus className="mr-2 h-4 w-4" /> Novo Produto
                    </Button>
                </div>

                {/* Form Panel */}
                {formConfig.open && (
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">
                            {formConfig.isEditing ? 'Editar Produto' : 'Novo Produto'}
                        </h2>
                        <form onSubmit={handleSalvar} className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-600">Nome</label>
                                    <Input
                                        value={formData.nome}
                                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                                        required
                                        className="bg-gray-50 border-gray-200 text-gray-900 focus-visible:ring-emerald-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-600">Preço (R$)</label>
                                    <Input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={formData.preco}
                                        onChange={(e) => setFormData({ ...formData, preco: e.target.value })}
                                        required
                                        className="bg-gray-50 border-gray-200 text-gray-900 focus-visible:ring-emerald-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-600">Estoque</label>
                                    <Input
                                        type="number"
                                        min="0"
                                        value={formData.estoque}
                                        onChange={(e) => setFormData({ ...formData, estoque: e.target.value })}
                                        required
                                        className="bg-gray-50 border-gray-200 text-gray-900 focus-visible:ring-emerald-500"
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end space-x-2 pt-2">
                                <Button type="button" variant="outline" onClick={() => setFormConfig({ open: false, isEditing: false, id: null })} className="border-gray-200 text-gray-600 hover:bg-gray-50">
                                    Cancelar
                                </Button>
                                <Button type="submit" className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white shadow-sm">
                                    Salvar
                                </Button>
                            </div>
                        </form>
                    </div>
                )}

                {/* List Panel */}
                <div className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
                    <Table>
                        <TableHeader className="bg-emerald-50">
                            <TableRow className="border-gray-200 hover:bg-transparent">
                                <TableHead className="text-emerald-700 font-semibold">ID</TableHead>
                                <TableHead className="text-emerald-700 font-semibold">Nome</TableHead>
                                <TableHead className="text-emerald-700 font-semibold text-right">Preço</TableHead>
                                <TableHead className="text-emerald-700 font-semibold text-right">Estoque</TableHead>
                                <TableHead className="text-right text-emerald-700 font-semibold">Ações</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loading ? (
                                <TableRow className="border-gray-100">
                                    <TableCell colSpan={5} className="text-center py-8 text-gray-400">
                                        Carregando...
                                    </TableCell>
                                </TableRow>
                            ) : produtos.length === 0 ? (
                                <TableRow className="border-gray-100">
                                    <TableCell colSpan={5} className="text-center py-8 text-gray-400">
                                        Nenhum produto encontrado.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                produtos.map((p) => (
                                    <TableRow key={p.id} className="border-gray-100 hover:bg-emerald-50/50">
                                        <TableCell className="font-medium text-gray-500">{p.id}</TableCell>
                                        <TableCell className="text-gray-800 font-medium">{p.nome}</TableCell>
                                        <TableCell className="text-gray-600 text-right">
                                            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(p.preco)}
                                        </TableCell>
                                        <TableCell className="text-gray-600 text-right">{p.estoque}</TableCell>
                                        <TableCell className="text-right space-x-1">
                                            <Button variant="ghost" size="icon" onClick={() => abrirEdicao(p)} className="h-8 w-8 text-gray-400 hover:text-emerald-600 hover:bg-emerald-100">
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleExcluir(p.id)} className="h-8 w-8 text-gray-400 hover:text-red-600 hover:bg-red-100">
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
