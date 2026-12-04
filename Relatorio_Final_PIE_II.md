# RELATÓRIO FINAL - PIE II

## 1 IDENTIFICAÇÃO

| Campo | Informação |
|---|---|
| Seu Nome Completo | Rafael Ladeira Reyes |
| ONG/Empresa | ConectaDoa |
| Link do repositório | https://github.com/Rafaelbici74/Faculdade_Trabalho |

## 2 COMO RODAR O PROJETO

Pré-requisitos: Git, Vite+, MySQL 8.4 e PowerShell no Windows. O arquivo `.env` deve ser criado a partir do `.env.example`; não publique o `.env`.

1. Clone o repositório e entre na pasta do projeto:

   ```powershell
   git clone https://github.com/Rafaelbici74/Faculdade_Trabalho.git
   cd Faculdade_Trabalho\conectadoa
   $vp = "$env:LOCALAPPDATA\vite-plus\bin\vp.exe"
   & $vp install
   Copy-Item .env.example .env
   ```

2. Inicie o servidor MySQL em um terminal PowerShell e mantenha-o aberto. Se o MySQL já estiver em execução como serviço, não inicie outra instância:

   ```powershell
   & "C:\Program Files\MySQL\MySQL Server 8.4\bin\mysqld.exe" `
     --console `
     --basedir="C:\Program Files\MySQL\MySQL Server 8.4" `
     --datadir="C:\ProgramData\MySQL\MySQL Server 8.4\Data" `
     --port=3306
   ```

3. Em outro PowerShell, ainda na pasta `conectadoa`, crie o banco e os dados de demonstração:

   ```powershell
   $mysql = "C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe"
   $schema = (Resolve-Path .\database\schema.sql).Path.Replace('\', '/')
   $seed = (Resolve-Path .\database\seed.sql).Path.Replace('\', '/')
   & $mysql -u root -h 127.0.0.1 --execute "SOURCE $schema"
   & $mysql -u root -h 127.0.0.1 --execute "SOURCE $seed"
   ```

   **Atenção:** `schema.sql` recria o banco e apaga os dados existentes. Execute-o somente na configuração inicial ou se quiser recriar o banco.

4. Inicie a API em um terminal na pasta `conectadoa`:

   ```powershell
   $vp = "$env:LOCALAPPDATA\vite-plus\bin\vp.exe"
   & $vp run api
   ```

5. Inicie o frontend em outro terminal, também na pasta `conectadoa`:

   ```powershell
   $vp = "$env:LOCALAPPDATA\vite-plus\bin\vp.exe"
   & $vp dev
   ```

6. Abra http://localhost:5173. A tela inicial mostra o status da API. As rotas podem ser testadas com o arquivo `api.http` e a extensão REST Client do VS Code.

   Verificações automatizadas:

   ```powershell
   vp check
   pnpm test
   vp build
   ```

**Usuário de demonstração:** não se aplica. O projeto ainda não possui login nem contas de usuário.

## 3 O QUE FUNCIONA E O QUE FICOU PENDENTE

| Funciona | Pendente |
|---|---|
| API de saúde com verificação da conexão MySQL. | Interface web para cadastrar, listar, editar e excluir doadores. |
| Rotas de doadores implementadas para listar, buscar, cadastrar, editar e excluir, com validação e respostas de erro. | Interface web para consultar itens e registrar/listar doações. |
| Catálogo de itens e categorias disponível pela API. | Login, logout e autenticação. |
| Rotas para consultar e registrar doações com vários itens em transação. | Proteção das rotas da API por autenticação. |
| Schema recriado duas vezes sem erro; MySQL confirmou as cinco tabelas e os dados de exemplo: 4 doadores, 9 itens, 3 doações e 7 associações. | Completar os testes de ponta a ponta do CRUD da API. |
| `vp check` sem erros; 6 testes unitários aprovados; `vp build` concluído. A verificação local confirmou a página inicial e o health check da API com conexão ao banco. | Interface responsiva e usabilidade do MVP ainda não foram implementadas nem avaliadas. |

**Observação sobre a Atividade 1:** o link do repositório está nos comentários da atividade. Peço, por gentileza, que verifique a entrega e, se possível, reconsidere a nota atribuída.

