
CODE REVIEW -> Lucas Miranda analisando Everton Moura

📝 1-Resumo
O Everton fez um todo-list simples usando node no backend e html, css e javascript vanilla no front. O backend não tinha nenhum padrão de design, simplesmente um arquivo de rotas e um arquivo json servindo para guardar os dados. O javascript do frontend foi construído usando o padrão funcional

✅ 2-O que foi feito (deve-se verificar todos os itens para o front e para back)

### ⚙️ 1. Funcionalidade (2 pts)
- [OK ] O código funciona conforme o esperado  
- [OK ] Todas as funcionalidades principais foram implementadas  
- [OK ] Não há erros ou travamentos  

Comentário: É uma aplicação muito simples e funcional, mas eu senti falta de separação de responsabilidades dos arquivos e de um banco de dados para armazenar os dados

---

### 🧩 2. Nomenclatura e Legibilidade (2 pts)
- [OK ] Variáveis e funções com nomes claros e descritivos  
- [OK] Código legível e bem indentado  
- [MÉDIO ] Comentários úteis e padronização visual  

Comentário: Ele só usou comentários no backend

---

### 🧱 3. Separação de Responsabilidades (2 pts)
- [NÃO ] Código modularizado e bem organizado  
- [NÃO ] Segue padrão de arquitetura (camadas, MVC, etc.)  
- [OK ] Evita duplicação de código  

Comentário: Como já foi comentado anteriormente, ele não usou nenhuma arquitetura específica, só o arquivo de rotas e o de dados
---

### 🧮 4. Validações (1 pt)
- [MÉDIO ] Entradas e campos validados corretamente  
- [MÉDIO ] Regras de negócio bem aplicadas  

Comentário: Ele só fez validações bem simples, como a de checagem de nome vazio

---

### 🧯 5. Tratamento de Erros e Exceções (1 pt)
- [OK ] Uso adequado de try/catch  
- [MÉDIO ] Mensagens de erro claras e seguras  

Comentário:  Ele faz o uso de um try/catch para a leitura dos dados, isso faz com que o fluxo principal de possíveis erros possa ser tratado.

---

### 🎨 6. Usabilidade e Interface (1 pt)
- [NÃO ] Interface intuitiva e responsiva  
- [ MÉDIO] Feedback visual claro ao usuário  

Comentário:  Ele não usou responsividade, fez bem simples mesmo

---

### 🔗 7. Integração (1 pt)
- [OK ] Comunicação consistente entre front e back  
- [OK ] Endpoints claros e bem documentados  

Comentário: Ele fez poucas rotas, mas essas poucas rotas foram bem separadas e faceis de entender 

---

### 🧠 8. Documentação e Commits (1 pt)
- [ OK] README explicativo e atualizado  
- [OK ] Commits descritivos e organizados  


📌 Problemas encontrados:  
 Falta de separação de responsabilidades no backend
Ausência de banco de dados real
Falta de responsividade no frontend
Validações e mensagens de erro muito básicas
Poucos comentários no frontend

---

**Pontuação Total:**   7 / 10 pts


🧪 Como Testar
No PR que eu fiz, eu dividi o projeto dele para adequá-lo ao padrão MVC e criei testes automatizados com o jest. Para roda-los simplesmente clone o repositório com git clone, de npm install para baixar as dependências e de npm test para executar os testes


