import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { ArrowLeft, Plus, Trash2, PlusCircle } from 'lucide-react';

export default function Vendas() {
    const navigate = useNavigate();
    const [vendas, setVendas] = useState([]);
    const [clientes, setClientes] = useState([]);
    const [produtos, setProdutos] = useState([]);
    const [loading, setLoading] = useState(true);

    const [formConfig, setFormConfig] = useState({ open: false });
    const [clienteId, setClienteId] = useState('');
    const [itens, setItens] = useState([{ produtoId: '', quantidade: 1 }]);

    useEffect(() => {
        carregarTudo();
    }, []);

    const carregarTudo = async () => {
        try {
            setLoading(true);
            const [resVendas, resClientes, resProdutos] = await Promise.all([
                api.get('/vendas'),
                api.get('/clientes'),
                api.get('/produtos')
            ]);
            setVendas(resVendas.data);
            setClientes(resClientes.data);
            setProdutos(resProdutos.data);
        } catch (err) {
            console.error("Erro ao carregar dados:", err);
            alert("Erro ao carregar dados para vendas.");
        } finally {
            setLoading(false);
        }
    };

    const adicionarItem = () => {
        setItens([...itens, { produtoId: '', quantidade: 1 }]);
    };

    const removerItem = (index) => {
        if (itens.length <= 1) return;
        setItens(itens.filter((_, i) => i !== index));
    };

    const atualizarItem = (index, campo, valor) => {
        const novosItens = [...itens];
        novosItens[index] = { ...novosItens[index], [campo]: valor };
        setItens(novosItens);
    };

    // Calcula o subtotal de um item
    const calcularSubtotal = (item) => {
        const produto = produtos.find(p => p.id === parseInt(item.produtoId, 10));
        if (!produto || !item.quantidade) return 0;
        return produto.preco * parseInt(item.quantidade, 10);
    };

    // Total da venda em andamento
    const totalVenda = itens.reduce((acc, item) => acc + calcularSubtotal(item), 0);

    const handleSalvar = async (e) => {
        e.preventDefault();

        const itensValidos = itens.filter(i => i.produtoId && i.quantidade > 0);
        if (itensValidos.length === 0) {
            alert("Adicione ao menos um produto à venda.");
            return;
        }

        try {
            const payload = {
                clienteId: clienteId ? parseInt(clienteId, 10) : null,
                itens: itensValidos.map(i => ({
                    produtoId: parseInt(i.produtoId, 10),
                    quantidade: parseInt(i.quantidade, 10),
                }))
            };

            await api.post('/vendas', payload);
            setFormConfig({ open: false });
            setClienteId('');
            setItens([{ produtoId: '', quantidade: 1 }]);
            carregarTudo();
        } catch (err) {
            console.error("Erro ao salvar venda:", err);
            alert("Erro ao registrar venda. Verifique se há estoque suficiente.");
        }
    };

    const handleExcluir = async (id) => {
        if (!window.confirm("Certeza que deseja excluir esta venda? (Isso não devolve o estoque no momento)")) return;
        try {
            await api.delete(`/vendas/${id}`);
            carregarTudo();
        } catch (err) {
            console.error("Erro ao excluir:", err);
            alert("Erro ao excluir venda.");
        }
    };

    const abrirCriacao = () => {
        setClienteId('');
        setItens([{ produtoId: '', quantidade: 1 }]);
        setFormConfig({ open: true });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6">
            <div className="max-w-5xl mx-auto space-y-6">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" onClick={() => navigate('/dashboard')} className="bg-white border-gray-200 text-gray-600 hover:text-orange-600 hover:border-orange-300 shadow-sm">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <h1 className="text-2xl font-bold text-gray-800">Gerenciar Vendas</h1>
                    </div>
                    <Button onClick={abrirCriacao} className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white shadow-md shadow-orange-200">
                        <Plus className="mr-2 h-4 w-4" /> Nova Venda
                    </Button>
                </div>

                {/* Form Panel */}
                {formConfig.open && (
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">Registrar Nova Venda</h2>
                        <form onSubmit={handleSalvar} className="space-y-5">

                            {/* Cliente */}
                            <div className="space-y-2 max-w-sm">
                                <label className="text-sm font-medium text-gray-600">Cliente (Opcional)</label>
                                <select
                                    value={clienteId}
                                    onChange={(e) => setClienteId(e.target.value)}
                                    className="flex h-10 w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                                >
                                    <option value="">-- Cliente Balcão --</option>
                                    {clientes.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
                                </select>
                            </div>

                            {/* Produtos da venda */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <label className="text-sm font-semibold text-gray-700">Produtos</label>
                                    <Button type="button" variant="outline" size="sm" onClick={adicionarItem} className="border-orange-300 text-orange-600 hover:bg-orange-50 hover:text-orange-700">
                                        <PlusCircle className="mr-1.5 h-4 w-4" /> Adicionar Produto
                                    </Button>
                                </div>

                                <div className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="bg-orange-50 border-b border-gray-200">
                                                <th className="text-left text-orange-700 font-semibold px-4 py-2.5">Produto</th>
                                                <th className="text-center text-orange-700 font-semibold px-4 py-2.5 w-28">Qtd</th>
                                                <th className="text-right text-orange-700 font-semibold px-4 py-2.5 w-32">Subtotal</th>
                                                <th className="text-right px-4 py-2.5 w-16"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {itens.map((item, index) => {
                                                const subtotal = calcularSubtotal(item);
                                                return (
                                                    <tr key={index} className="border-b border-gray-100 last:border-0">
                                                        <td className="px-4 py-2">
                                                            <select
                                                                required
                                                                value={item.produtoId}
                                                                onChange={(e) => atualizarItem(index, 'produtoId', e.target.value)}
                                                                className="h-9 w-full rounded-lg border border-gray-200 bg-white px-2.5 text-sm text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                                                            >
                                                                <option value="">-- Selecione --</option>
                                                                {produtos.map(p => (
                                                                    <option key={p.id} value={p.id}>
                                                                        {p.nome} (R$ {p.preco}) — Estq: {p.estoque}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </td>
                                                        <td className="px-4 py-2">
                                                            <Input
                                                                type="number"
                                                                min="1"
                                                                required
                                                                value={item.quantidade}
                                                                onChange={(e) => atualizarItem(index, 'quantidade', e.target.value)}
                                                                className="h-9 bg-white border-gray-200 text-gray-900 text-center focus-visible:ring-orange-500"
                                                            />
                                                        </td>
                                                        <td className="px-4 py-2 text-right text-gray-700 font-medium">
                                                            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(subtotal)}
                                                        </td>
                                                        <td className="px-4 py-2 text-right">
                                                            {itens.length > 1 && (
                                                                <Button type="button" variant="ghost" size="icon" onClick={() => removerItem(index)} className="h-8 w-8 text-gray-400 hover:text-red-600 hover:bg-red-100">
                                                                    <Trash2 className="h-4 w-4" />
                                                                </Button>
                                                            )}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Total */}
                                <div className="flex justify-end">
                                    <div className="bg-orange-50 border border-orange-200 rounded-lg px-5 py-2.5">
                                        <span className="text-sm text-orange-700 font-medium">Total: </span>
                                        <span className="text-lg text-orange-800 font-bold">
                                            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalVenda)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end space-x-2 pt-2 border-t border-gray-100">
                                <Button type="button" variant="outline" onClick={() => setFormConfig({ open: false })} className="border-gray-200 text-gray-600 hover:bg-gray-50">
                                    Cancelar
                                </Button>
                                <Button type="submit" className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white shadow-sm">
                                    Concluir Venda
                                </Button>
                            </div>
                        </form>
                    </div>
                )}

                {/* List Panel */}
                <div className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
                    <Table>
                        <TableHeader className="bg-orange-50">
                            <TableRow className="border-gray-200 hover:bg-transparent">
                                <TableHead className="text-orange-700 font-semibold">ID Venda</TableHead>
                                <TableHead className="text-orange-700 font-semibold">Data</TableHead>
                                <TableHead className="text-orange-700 font-semibold">Cliente</TableHead>
                                <TableHead className="text-orange-700 font-semibold text-right">Total</TableHead>
                                <TableHead className="text-right text-orange-700 font-semibold">Ações</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loading ? (
                                <TableRow className="border-gray-100">
                                    <TableCell colSpan={5} className="text-center py-8 text-gray-400">
                                        Carregando...
                                    </TableCell>
                                </TableRow>
                            ) : vendas.length === 0 ? (
                                <TableRow className="border-gray-100">
                                    <TableCell colSpan={5} className="text-center py-8 text-gray-400">
                                        Nenhuma venda registrada.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                vendas.map((v) => (
                                    <TableRow key={v.id} className="border-gray-100 hover:bg-orange-50/50">
                                        <TableCell className="font-medium text-gray-500">{v.id}</TableCell>
                                        <TableCell className="text-gray-600">
                                            {new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(v.createdAt))}
                                        </TableCell>
                                        <TableCell className="text-gray-800 font-medium">
                                            {v.cliente ? v.cliente.nome : <span className="text-gray-400 italic">Balcão</span>}
                                        </TableCell>
                                        <TableCell className="text-gray-600 text-right font-medium">
                                            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v.total)}
                                        </TableCell>
                                        <TableCell className="text-right space-x-1">
                                            <Button variant="ghost" size="icon" onClick={() => handleExcluir(v.id)} className="h-8 w-8 text-gray-400 hover:text-red-600 hover:bg-red-100">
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
