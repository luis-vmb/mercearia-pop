# ============================================================
#  seed.py — Dados iniciais da Mercearia Popular
#
#  Cria o usuário admin e alguns produtos/clientes de exemplo.
#  Rode com: python seed.py
# ============================================================

import os, sys
os.environ["PYTHONUTF8"] = "1"
sys.stdout.reconfigure(encoding="utf-8", errors="replace")

from dotenv import load_dotenv
load_dotenv()

from prisma import Prisma

db = Prisma()
db.connect()
print("Conectado ao banco!\n")

# ----- USUÁRIO ADMIN -----
admin = db.usuario.find_first(where={"login": "admin"})
if not admin:
    admin = db.usuario.create(data={"nome": "Administrador", "login": "admin", "senha": "admin"})
    print(f"Usuario criado: {admin.nome} (login: admin / senha: admin)")
else:
    print(f"Usuario admin ja existe (id={admin.id})")

# ----- PRODUTOS -----
produtos = [
    {"nome": "Arroz 5kg",         "preco": 24.90, "estoque": 50},
    {"nome": "Feijao 1kg",        "preco": 8.50,  "estoque": 40},
    {"nome": "Acucar 1kg",        "preco": 5.20,  "estoque": 60},
    {"nome": "Cafe 500g",         "preco": 15.90, "estoque": 30},
    {"nome": "Oleo de Soja 900ml","preco": 7.80,  "estoque": 35},
    {"nome": "Leite Integral 1L", "preco": 5.50,  "estoque": 80},
    {"nome": "Macarrao 500g",     "preco": 4.30,  "estoque": 45},
    {"nome": "Sal 1kg",           "preco": 2.90,  "estoque": 70},
    {"nome": "Farinha de Trigo 1kg","preco": 6.40, "estoque": 25},
    {"nome": "Molho de Tomate",   "preco": 3.50,  "estoque": 55},
]

criados = 0
for p in produtos:
    existe = db.produto.find_first(where={"nome": p["nome"]})
    if not existe:
        db.produto.create(data=p)
        criados += 1
print(f"Produtos: {criados} criados, {len(produtos) - criados} ja existiam")

# ----- CLIENTES -----
clientes = [
    {"nome": "Maria Silva",    "telefone": "(11) 99999-1111", "cpf": "111.222.333-44"},
    {"nome": "Joao Santos",    "telefone": "(11) 99999-2222", "cpf": "555.666.777-88"},
    {"nome": "Ana Oliveira",   "telefone": "(11) 99999-3333", "cpf": "999.000.111-22"},
]

criados = 0
for c in clientes:
    existe = db.cliente.find_first(where={"nome": c["nome"]})
    if not existe:
        db.cliente.create(data=c)
        criados += 1
print(f"Clientes: {criados} criados, {len(clientes) - criados} ja existiam")

db.disconnect()
print("\nSeed finalizado com sucesso!")
