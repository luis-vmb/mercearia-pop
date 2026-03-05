# Mercearia Popular — API Flask + Prisma

## Pré-requisitos
- Python 3.10+

---

## Instalação e execução

```bash
# 1. Instalar dependências
pip install -r requirements.txt

# 2. Gerar o cliente Prisma (lê o schema.prisma e cria o código Python)
prisma generate --schema=schema.prisma

# 3. Criar o banco de dados (aplica o schema ao SQLite)
prisma db push --schema=schema.prisma

# 4. Rodar o servidor
python app.py
```

O servidor sobe em: `http://127.0.0.1:5000`

---

## Rotas disponíveis

### Produtos
| Método | Rota              | O que faz                  |
|--------|-------------------|----------------------------|
| GET    | /produtos         | Lista todos os produtos    |
| GET    | /produtos/<id>    | Busca um produto pelo ID   |
| POST   | /produtos         | Cria um novo produto       |
| PUT    | /produtos/<id>    | Atualiza um produto        |
| DELETE | /produtos/<id>    | Deleta um produto          |

### Vendas
| Método | Rota           | O que faz                 |
|--------|----------------|---------------------------|
| GET    | /vendas        | Lista todas as vendas     |
| GET    | /vendas/<id>   | Busca uma venda pelo ID   |
| POST   | /vendas        | Registra uma nova venda   |
| DELETE | /vendas/<id>   | Deleta uma venda          |

---

## Exemplos de corpo (POST)

### Criar produto
```json
{
  "nome": "Arroz 5kg",
  "preco": 24.90,
  "estoque": 100
}
```

### Registrar venda
```json
{
  "itens": [
    { "produtoId": 1, "quantidade": 2 },
    { "produtoId": 3, "quantidade": 1 }
  ]
}
```

---

## Estrutura dos arquivos
```
.
├── app.py           # Toda a lógica da API
├── schema.prisma    # Definição das tabelas do banco
├── .env             # URL de conexão com o banco
├── requirements.txt # Dependências Python
└── README.md
```
