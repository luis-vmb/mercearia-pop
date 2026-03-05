# ============================================================
#  Mercearia Popular — API Flask + Prisma (v0.15.0)
#
#  Entidades:
#    - Usuario     (login básico)
#    - Produto
#    - Cliente
#    - Venda + ItensVenda
#    - Config do banco (arquivo config_banco.json)
# ============================================================

import json
import os
import socket

from flask import Flask, jsonify, request
from flask_cors import CORS
from prisma import Prisma
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)
db = Prisma()


# ==================================================================
#  Helpers
# ==================================================================

def conectar():
    """Abre a conexão com o banco se ainda não estiver aberta."""
    if not db.is_connected():
        db.connect()

def erro(mensagem, codigo=400):
    return jsonify({"erro": mensagem}), codigo

ARQUIVO_CONFIG = "config_banco.json"

def ler_config():
    if not os.path.exists(ARQUIVO_CONFIG):
        return {}
    with open(ARQUIVO_CONFIG, "r") as f:
        return json.load(f)

def salvar_config(dados):
    with open(ARQUIVO_CONFIG, "w") as f:
        json.dump(dados, f, indent=2)


# ==================================================================
#  AUTH — Login básico
# ==================================================================

@app.route("/auth/login", methods=["POST"])
def login():
    conectar()
    dados = request.get_json()
    usuario = db.usuario.find_first(
        where={
            "login": dados.get("login"),
            "senha": dados.get("senha"),
            "ativo": True,
        }
    )
    if not usuario:
        return erro("Login ou senha inválidos", 401)
    return jsonify({
        "mensagem": "Login realizado com sucesso",
        "usuario": {
            "id":    usuario.id,
            "nome":  usuario.nome,
            "login": usuario.login,
        }
    })


# ==================================================================
#  USUÁRIOS
# ==================================================================

@app.route("/usuarios", methods=["GET"])
def listar_usuarios():
    conectar()
    usuarios = db.usuario.find_many()
    resultado = [{"id": u.id, "nome": u.nome, "login": u.login, "ativo": u.ativo} for u in usuarios]
    return jsonify(resultado)

@app.route("/usuarios/<int:id>", methods=["GET"])
def buscar_usuario(id):
    conectar()
    u = db.usuario.find_unique(where={"id": id})
    if not u:
        return erro("Usuário não encontrado", 404)
    return jsonify({"id": u.id, "nome": u.nome, "login": u.login, "ativo": u.ativo})

@app.route("/usuarios", methods=["POST"])
def criar_usuario():
    conectar()
    dados = request.get_json()
    u = db.usuario.create(data={
        "nome":  dados["nome"],
        "login": dados["login"],
        "senha": dados["senha"],
    })
    return jsonify({"id": u.id, "nome": u.nome, "login": u.login}), 201

@app.route("/usuarios/<int:id>", methods=["PUT"])
def atualizar_usuario(id):
    conectar()
    dados = request.get_json()
    u = db.usuario.update(
        where={"id": id},
        data={
            "nome":  dados.get("nome"),
            "login": dados.get("login"),
            "senha": dados.get("senha"),
            "ativo": dados.get("ativo"),
        }
    )
    return jsonify({"id": u.id, "nome": u.nome, "login": u.login, "ativo": u.ativo})

@app.route("/usuarios/<int:id>", methods=["DELETE"])
def deletar_usuario(id):
    conectar()
    db.usuario.delete(where={"id": id})
    return jsonify({"mensagem": "Usuário deletado"})


# ==================================================================
#  PRODUTOS
# ==================================================================

@app.route("/produtos", methods=["GET"])
def listar_produtos():
    conectar()
    produtos = db.produto.find_many()
    return jsonify([p.model_dump() for p in produtos])

@app.route("/produtos/<int:id>", methods=["GET"])
def buscar_produto(id):
    conectar()
    p = db.produto.find_unique(where={"id": id})
    if not p:
        return erro("Produto não encontrado", 404)
    return jsonify(p.model_dump())

@app.route("/produtos", methods=["POST"])
def criar_produto():
    conectar()
    dados = request.get_json()
    p = db.produto.create(data={
        "nome":    dados["nome"],
        "preco":   dados["preco"],
        "estoque": dados["estoque"],
    })
    return jsonify(p.model_dump()), 201

@app.route("/produtos/<int:id>", methods=["PUT"])
def atualizar_produto(id):
    conectar()
    dados = request.get_json()
    p = db.produto.update(
        where={"id": id},
        data={
            "nome":    dados.get("nome"),
            "preco":   dados.get("preco"),
            "estoque": dados.get("estoque"),
        }
    )
    return jsonify(p.model_dump())

@app.route("/produtos/<int:id>", methods=["DELETE"])
def deletar_produto(id):
    conectar()
    db.produto.delete(where={"id": id})
    return jsonify({"mensagem": "Produto deletado"})


# ==================================================================
#  CLIENTES
# ==================================================================

@app.route("/clientes", methods=["GET"])
def listar_clientes():
    conectar()
    clientes = db.cliente.find_many()
    return jsonify([c.model_dump() for c in clientes])

@app.route("/clientes/<int:id>", methods=["GET"])
def buscar_cliente(id):
    conectar()
    c = db.cliente.find_unique(where={"id": id})
    if not c:
        return erro("Cliente não encontrado", 404)
    return jsonify(c.model_dump())

@app.route("/clientes", methods=["POST"])
def criar_cliente():
    conectar()
    dados = request.get_json()
    c = db.cliente.create(data={
        "nome":     dados["nome"],
        "telefone": dados.get("telefone"),
        "cpf":      dados.get("cpf"),
    })
    return jsonify(c.model_dump()), 201

@app.route("/clientes/<int:id>", methods=["PUT"])
def atualizar_cliente(id):
    conectar()
    dados = request.get_json()
    c = db.cliente.update(
        where={"id": id},
        data={
            "nome":     dados.get("nome"),
            "telefone": dados.get("telefone"),
            "cpf":      dados.get("cpf"),
        }
    )
    return jsonify(c.model_dump())

@app.route("/clientes/<int:id>", methods=["DELETE"])
def deletar_cliente(id):
    conectar()
    db.cliente.delete(where={"id": id})
    return jsonify({"mensagem": "Cliente deletado"})


# ==================================================================
#  VENDAS
# ==================================================================

@app.route("/vendas", methods=["GET"])
def listar_vendas():
    conectar()
    vendas = db.venda.find_many(include={"itens": True, "cliente": True})
    return jsonify([v.model_dump() for v in vendas])

@app.route("/vendas/<int:id>", methods=["GET"])
def buscar_venda(id):
    conectar()
    v = db.venda.find_unique(where={"id": id}, include={"itens": True, "cliente": True})
    if not v:
        return erro("Venda não encontrada", 404)
    return jsonify(v.model_dump())

@app.route("/vendas", methods=["POST"])
def criar_venda():
    conectar()
    dados       = request.get_json()
    itens_input = dados.get("itens", [])
    total       = 0.0
    itens_criar = []

    for item in itens_input:
        produto = db.produto.find_unique(where={"id": item["produtoId"]})
        if not produto:
            return erro(f"Produto {item['produtoId']} não encontrado", 404)
        quantidade = item["quantidade"]
        total     += produto.preco * quantidade
        db.produto.update(where={"id": produto.id}, data={"estoque": produto.estoque - quantidade})
        itens_criar.append({
            "produtoId":  produto.id,
            "quantidade": quantidade,
            "precoUni":   produto.preco,
        })

    v = db.venda.create(
        data={
            "total":     total,
            "clienteId": dados.get("clienteId"),
            "itens":     {"create": itens_criar},
        },
        include={"itens": True, "cliente": True}
    )
    return jsonify(v.model_dump()), 201

@app.route("/vendas/<int:id>", methods=["DELETE"])
def deletar_venda(id):
    conectar()
    db.itensvenda.delete_many(where={"vendaId": id})
    db.venda.delete(where={"id": id})
    return jsonify({"mensagem": "Venda deletada"})


# ==================================================================
#  CONFIGURAÇÃO DO BANCO
# ==================================================================

@app.route("/config/banco", methods=["GET"])
def obter_config_banco():
    config = ler_config()
    config.pop("senha", None)
    return jsonify(config)

@app.route("/config/banco", methods=["PUT"])
def salvar_config_banco():
    dados = request.get_json()
    salvar_config(dados)
    return jsonify({"mensagem": "Configuração salva com sucesso"})

@app.route("/config/banco/testar", methods=["POST"])
def testar_config_banco():
    dados    = request.get_json()
    provider = dados.get("provider", "sqlite").lower()

    if provider == "sqlite":
        arquivo = dados.get("arquivo", "")
        if not arquivo:
            return erro("Informe o caminho do arquivo SQLite")
        return jsonify({"ok": True, "mensagem": "Configuração SQLite válida"})

    host  = dados.get("host", "localhost")
    porta = int(dados.get("porta", 5432))
    try:
        conexao = socket.create_connection((host, porta), timeout=3)
        conexao.close()
        return jsonify({"ok": True, "mensagem": f"Conexão com {host}:{porta} bem-sucedida"})
    except (socket.timeout, ConnectionRefusedError, OSError) as e:
        return jsonify({"ok": False, "mensagem": f"Não foi possível conectar: {str(e)}"})


# ==================================================================
#  Inicialização
# ==================================================================

if __name__ == "__main__":
    conectar()
    print("Conectado ao banco de dados!")
    app.run(debug=True)