# Junior Nails
### Sistema de Gestão de Salão de Unhas

Sistema web desenvolvido para apoiar a gestão de um salão de unhas, centralizando clientes, profissionais, serviços, atendimentos, marcações e operações financeiras numa única plataforma.

---

## 1. Sobre o projeto

O Junior Nails é um sistema de gestão desenvolvido com PHP, MySQL, HTML, CSS e JavaScript.

O objetivo é facilitar as atividades administrativas e operacionais de um salão de unhas, permitindo gerir clientes, serviços, profissionais, atendimentos, pagamentos e despesas.

A aplicação possui uma interface para clientes e uma área administrativa destinada à gestão do salão.

---

## 2. Funcionalidades

### Autenticação e utilizadores
- Autenticação de utilizadores.
- Gestão de sessões.
- Diferentes perfis de acesso.
- Registo de clientes.
- Gestão de utilizadores.
- Controlo de permissões.

### Gestão de clientes
- Registo de clientes.
- Consulta e pesquisa.
- Edição de informações.
- Paginação dos resultados.
- Associação entre clientes e contas de acesso.

### Gestão de serviços
- Registo de serviços.
- Definição de preços.
- Definição da duração dos serviços.
- Edição de serviços.
- Ativação e desativação.
- Apresentação dos serviços ativos na área pública.

### Gestão de profissionais
- Consulta dos profissionais disponíveis.
- Associação dos profissionais aos atendimentos e marcações.
- Controlo de acesso de acordo com o perfil.

### Gestão de atendimentos
- Registo de atendimentos.
- Seleção de cliente, serviço e profissional.
- Gestão da fila de atendimento.
- Início, conclusão e cancelamento de atendimentos.
- Histórico de atendimentos.
- Atualização automática da posição do cliente na fila.

### Gestão de marcações
- Marcação de serviços.
- Seleção de profissional, data e hora.
- Consulta das marcações.
- Cancelamento de marcações futuras.
- Prevenção de sobreposição de marcações para o mesmo profissional.

### Gestão financeira

**Pagamentos**
- Consulta de atendimentos concluídos ainda por receber.
- Registo de pagamentos.
- Registo do método de pagamento.
- Histórico de pagamentos.

**Receitas**
- Consulta de receitas por dia, semana ou mês.
- Filtros por período.
- Totais por método de pagamento.

**Despesas**
- Registo de despesas.
- Consulta de despesas.
- Filtros por período.
- Cálculo dos totais.

**Histórico financeiro**
- Consulta dos movimentos financeiros.
- Identificação de entradas e saídas.
- Filtros por tipo e período.

**Relatórios**
- Comparação entre receitas e despesas.
- Cálculo do lucro.
- Agrupamento por dia, semana ou mês.
- Gráficos financeiros.

**Dashboard financeiro**
- Receitas do dia.
- Receitas da semana.
- Receitas do mês.
- Despesas.
- Lucro.
- Saldo.
- Valores por receber.
- Gráficos de evolução financeira.

### Perfil do utilizador
- Consulta dos dados pessoais.
- Atualização do nome e email.
- Atualização do contacto para contas de clientes.

---

## 3. Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e responsividade |
| JavaScript | Interatividade e comunicação com a API |
| PHP | Backend e regras de negócio |
| MySQL / MariaDB | Gestão da base de dados |
| PDO | Comunicação com a base de dados |
| SVG | Construção dos gráficos |
| Fetch API | Comunicação entre frontend e backend |

O projeto utiliza tecnologias nativas, sem depender de frameworks JavaScript para a interface.

---

## 4. Arquitetura do sistema

O sistema está organizado em camadas.

| Camada | Diretório | Responsabilidade |
|---|---|---|
| Interface | `publico/` | Páginas HTML, CSS e JavaScript |
| API | `publico/api/` | Receção e resposta aos pedidos |
| Controladores | `controladores/` | Processamento das operações |
| Modelos | `modelos/` | Acesso e operações sobre os dados |
| Núcleo | `nucleo/` | Autenticação, sessões, segurança e validações |
| Configuração | `config/` | Configurações da aplicação e base de dados |
| SQL | `sql/` | Estrutura e instalação da base de dados |
| Testes | `testes/` | Testes automatizados |

### Funcionamento

1. O utilizador interage com a interface.
2. O JavaScript envia pedidos à API.
3. Os controladores recebem e processam os pedidos.
4. Os modelos executam as operações na base de dados.
5. A API devolve respostas em JSON.
6. O JavaScript atualiza a interface.

---

## 5. Estrutura do projeto

```text
Junior-Nails/
│
├── config/
│   ├── base_dados.php
│   └── configuracao.php
│
├── controladores/
│   ├── ControladorAdmin.php
│   ├── ControladorAgendamento.php
│   ├── ControladorAtendimento.php
│   ├── ControladorCliente.php
│   ├── ControladorConta.php
│   ├── ControladorFila.php
│   ├── ControladorFinanca.php
│   ├── ControladorPagamento.php
│   ├── ControladorPerfil.php
│   ├── ControladorServico.php
│   ├── ControladorSessao.php
│   └── ControladorSetupAdmin.php
│
├── modelos/
│   ├── Agendamento.php
│   ├── Atendimento.php
│   ├── Cliente.php
│   ├── Despesa.php
│   ├── Financas.php
│   ├── Pagamento.php
│   ├── Perfil.php
│   ├── Servico.php
│   ├── TentativaAcesso.php
│   └── Utilizador.php
│
├── nucleo/
│   ├── arranque.php
│   ├── Autenticacao.php
│   ├── Configuracao.php
│   ├── Pedido.php
│   ├── Resposta.php
│   ├── Seguranca.php
│   ├── Sessao.php
│   └── Validacao.php
│
├── publico/
│   ├── admin/
│   ├── api/
│   ├── conta/
│   ├── css/
│   ├── js/
│   └── index.html
│
├── sql/
│   ├── agendamentos.sql
│   ├── esquema.sql
│   ├── financas.sql
│   └── instalar.php
│
├── testes/
│
├── criar_admin.php
├── Dockerfile
└── README.md
```

---

## 6. Requisitos de instalação

Para executar o projeto localmente, são necessários:

- PHP 8.1 ou superior.
- MySQL ou MariaDB.
- Extensão PDO para MySQL (`pdo_mysql`).
- Extensão `mbstring`.
- Navegador atualizado.
- Servidor PHP ou Apache.

---

## 7. Instalação no Ubuntu

### 7.1. Instalar as dependências

Atualizar os pacotes:

```bash
sudo apt update
```

Instalar PHP e MariaDB:

```bash
sudo apt install php php-mysql php-mbstring mariadb-server unzip
```

Verificar a instalação:

```bash
php -v
```

Verificar os módulos:

```bash
php -m
```

Confirmar que aparecem `PDO`, `pdo_mysql` e `mbstring`.

### 7.2. Configurar a base de dados

Entrar no MariaDB:

```bash
sudo mariadb
```

Criar a base de dados e um utilizador próprio:

```sql
CREATE DATABASE barbearia
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

CREATE USER 'junior_nails'@'localhost'
IDENTIFIED BY 'DEFINIR_UMA_SENHA_SEGURA';

GRANT ALL PRIVILEGES ON barbearia.*
TO 'junior_nails'@'localhost';

FLUSH PRIVILEGES;

EXIT;
```

### 7.3. Configurar a ligação

Editar:

```bash
nano config/configuracao.php
```

Configurar os dados de ligação à base de dados de acordo com a estrutura já definida no ficheiro.

Não publicar senhas ou credenciais no GitHub.

### 7.4. Instalar as tabelas

Na raiz do projeto, executar:

```bash
php sql/instalar.php
```

O instalador prepara a base de dados e permite configurar o primeiro Administrador.

### 7.5. Executar o sistema

Na raiz do projeto:

```bash
php -S localhost:8000 -t publico
```

Abrir no navegador:

**Área pública:**

```text
http://localhost:8000/
```

**Área administrativa:**

```text
http://localhost:8000/admin/entrar.html
```

Para parar o servidor, utilizar `Ctrl + C` no terminal.

---

## 8. Perfis de acesso

O sistema possui diferentes perfis:

| Perfil | Responsabilidades |
|---|---|
| Administrador | Gestão geral do sistema e acesso à área financeira |
| Funcionário | Gestão dos atendimentos e operações autorizadas |
| Cliente | Consulta de serviços, fila, marcações e perfil pessoal |

As permissões são verificadas no backend, não dependendo apenas da interface.

---

## 9. Segurança

O sistema utiliza mecanismos de segurança, incluindo:

- Autenticação baseada em sessões.
- Controlo de permissões por perfil.
- Consultas preparadas através de PDO.
- Validação de dados no servidor.
- Proteção CSRF nos pedidos que alteram dados.
- Separação entre interface pública e código interno.
- Controlo de tentativas de acesso.

Os pedidos que alteram dados utilizam POST, JSON e o cabeçalho `X-CSRF-Token`.

---

## 10. Regras financeiras

O cálculo financeiro segue as seguintes regras:

- As receitas correspondem aos pagamentos registados.
- As despesas correspondem às saídas financeiras registadas.
- O lucro é calculado pela diferença entre receitas e despesas.
- Um atendimento só pode ter um pagamento.
- Os pagamentos são associados aos atendimentos.
- Os valores financeiros são calculados a partir dos registos da base de dados.

**Nota:** o registo de métodos como M-Pesa, e-Mola, mKesh e cartão representa a identificação do método de pagamento. Não significa, por si só, que exista integração automática com as plataformas desses serviços.

---

## 11. Testes

O projeto contém testes automatizados:

| Ficheiro | Área |
|---|---|
| `teste_etapa2.sh` | Autenticação e utilizadores |
| `teste_etapa3.sh` | Serviços |
| `teste_etapa4.sh` | Clientes |
| `teste_etapa5.sh` | Atendimentos e fila |
| `teste_agendamentos.sh` | Marcações |
| `teste_financas.sh` | Operações financeiras |
| `teste_perfil.sh` | Perfil do utilizador |
| `navegador_simulado.js` | Navegação e interface |

Os testes devem ser executados num ambiente preparado para testes, com uma base de dados adequada.

Exemplo:

```bash
bash testes/teste_financas.sh http://localhost:8000
```

O navegador simulado requer Node.js e a dependência `jsdom`:

```bash
npm install jsdom@24
```

---

## 12. Base de dados e atualizações

Os principais ficheiros SQL encontram-se em `sql/`.

- `esquema.sql`: estrutura principal.
- `agendamentos.sql`: alterações relacionadas com marcações.
- `financas.sql`: estrutura financeira.
- `instalar.php`: instalação inicial.

Antes de aplicar alterações à base de dados existente, recomenda-se criar uma cópia de segurança.

---

## 13. Implantação

O projeto inclui um `Dockerfile` para preparação da aplicação num ambiente com Docker.

As configurações de produção devem ser definidas através de variáveis de ambiente e mantidas fora do repositório.

Antes de disponibilizar uma nova versão, recomenda-se:

1. Testar as funcionalidades localmente.
2. Confirmar a ligação à base de dados.
3. Verificar as permissões de acesso.
4. Fazer uma cópia de segurança.
5. Publicar a versão atualizada.
6. Testar novamente a aplicação no ambiente de produção.

---

## 14. Manutenção

Para manter o sistema:

- Atualizar as dependências e o PHP quando necessário.
- Fazer cópias de segurança regulares.
- Verificar os registos de erros.
- Testar as operações depois de cada alteração.
- Proteger as credenciais de acesso.
- Manter a documentação atualizada.

---

## 15. Identificação

**Projeto:** Junior Nails  
**Tipo:** Sistema Web de Gestão de Salão de Unhas  
**Backend:** PHP  
**Frontend:** HTML, CSS e JavaScript  
**Base de dados:** MySQL / MariaDB

---

*Junior Nails — Gestão simples, organizada e integrada.*