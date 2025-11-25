# ✅ **TESTE PRÁTICO – Full-Stack + Dados (2h)**

## **📌 Instruções gerais**

- Você pode usar qualquer editor de código.
- Linguagens: **TypeScript (Node + React)** e **Python** para a parte de dados.
- Não é necessário subir nada para produção.
- Entrega: **um zip**, ou **repositório Git**, contendo:

  - `/backend`
  - `/frontend`
  - `/python`
  - Respostas das perguntas no README.
  - Orientações para execução da API, Frontend e Python.

---

# 🟦 **PARTE 1 — Node.js + Postgres (CRUD + lógica)**

**Tempo estimado:** 40–50 min
Stack sugerida: Node.js + Express + TypeORM (ou Prisma) + PostgreSQL.

---

## **Tarefa**

Crie uma pequena API com **2 rotas**:

---

### **1. POST /employees**

Salvar um funcionário no banco.

**Campos:**

```json
{
  "name": "string",
  "email": "string",
  "salary": 1234
}
```

**Regras:**

- Validar e-mail.
- O salário deve ser maior que 0.
- Não permitir dois funcionários com e-mails iguais (unique).
- Retornar o registro criado.

---

### **2. GET /employees/summary**

Retornar:

```json
{
  "totalEmployees": number,
  "averageSalary": number
}
```

**Regras:**

- Calcular valores usando **agregações no Postgres** (não em JS).
- Tratar erros comuns do banco (ex.: problemas de conexão).

---

# 🟩 **PARTE 2 — React (lista + filtro + chamada à API)**

**Tempo estimado:** 30 min
Stack sugerida: React 18+, Vite, TypeScript.

---

## **Tarefa**

Crie uma interface simples:

- Página `/employees`.
- Botão **"Carregar Funcionários"**.
- Tabela exibindo os funcionários retornados pelo backend.
- Campo de busca por nome (filtro **client-side**).
- Exibir abaixo da tabela o resumo vindo de `/employees/summary`.

> Não é necessário layout sofisticado — apenas funcional.

---

# 🟨 **PARTE 3 — Python (dados estruturados + não estruturados)**

**Tempo estimado:** 30 min
Bibliotecas permitidas: `pandas`, `json`, `re`.

---

## **Tarefa**

Na pasta `/python`, crie um script `process_data.py` contendo:

---

### **Função 1 — Ler CSV e gerar estatísticas**

Dado um CSV `employees.csv` com colunas:

```
name,email,salary
```

Gerar:

```python
{
  "total": X,
  "average_salary": Y,
  "highest_salary": { ... }
}
```

---

### **Função 2 — Extrair e-mails de um texto não estruturado**

Recebe uma string grande e retorna uma lista de e-mails encontrados via **regex**.

Exemplo:

```python
extract_emails("Olá, fale com lucas@email.com ou contato@empresa.com")
```

---

# 🟥 **PARTE 4 — Perguntas rápidas (responder no README)**

**Tempo estimado:** 10 min

Responda em 1–2 frases:

1. **O que é uma transação no Postgres e quando você usaria?**
como um commit, uma trasação unica que falha ou da certo. Caso falha, volta ao estado inicial. Usado para alterações complexas ou que não podem causar danos caso falhem.
2. **Explique a diferença entre `useState` e `useRef` no React.**
useState é um hook para gerenciar estados, atualizando alguma informação faz o React renderizar a página. useRef cria uma referencia unica que preserva determinado componente, persistinto no ciclo de vida sem renderizar caso mude ou apenas seguindo regras personalizadas.
3. **O que é idempotência em APIs e por que é importante?**
É uma operação de API que garante que executar várias vezes produzirá o mesmo resultado. Importante para garantir que em momentos de falhas de rede ou comunicação não sejam criados dados duplicados ou operações extras repetidas.
4. **Descreva uma situação real em que você usaria Python em conjunto com Node.**
Processamento de dados ou usando provedores de IA para processar prompts. Ex: analisar dados de relatórios em dashboards para mostrar na tela um componente com sugestões de ações ou melhorias baseado nos dados.
5. **Como você estruturaria logs no Node em produção?**
Usando uma biblioteca como Winston, por simplicidade de manutenção, para configurar logs em json. Categorias com base em nivel de urgencia, como info, warn e error. Para monitoramento, usar algo como o Sentry para alertas.
