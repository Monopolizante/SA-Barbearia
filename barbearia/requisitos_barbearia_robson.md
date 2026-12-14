# Requisitos da Barbearia

## Agendamento online

* O cliente precisa estar cadastrado/logado  
* O Sistema deve disponibilizar as escolhas de local(Caso seja franquia), horários e barbeiros

## Módulo de Gestão de Agenda

* Só pode ser acessado por Roles específicas (recepcionista..)  
* O Sistema deve disponibilizar o controle de agenda, com reagendamento ou mudanças(caso mudança de corte antes da data) e deletamento de compromissos

## Módulo de Gestão de Funcionários

* Só pode ser acessado por Roles específicas  
* O Sistema teve disponibilizar o CRUD dos funcionários

## Módulo de Gestão de Cortes/Produtos

* Só pode ser acessado por Roles específicas  
* O Sistema deve disponibilizar o CRUD dos produtos e cortes

&nbsp;

## Módulo de Gestão de Estoque

* Só pode ser acessado por Roles específicas  
* O Sistema deve disponibilizar o CRUD dos itens de estoque  
* O Sistema deve salvar os logs de cada saída/movimentação

## Módulo de Gestão de Cargos

* O sistema deve disponibilizar um CRUD de cargos disponíveis  
* Cargos diferentes tem acesso a funcionalidades diferentes

## 

## Módulo de Gestão de Logs

* O Sistema deve disponibilizar uma visualização aprofundada das ações feitas no sistema (vendas, movimentações de estoque)

## Módulo de gestão de clientes

* O Sistema deve disponibilizar um CRUD de clientes&nbsp;  
  * O banco de dados registrará o nome, telefone, senha (6 dígitos, só números), data de criação (da conta) e data de aniversário/idade(para descontos de aniversário e mensagens especializadas)  
* O dashboard só pode ser acessado por usuários com credenciais verificadas  
* A conta criada do cliente deve servir também para a navegação e agendamento de cortes no site

## Módulo de Gerenciamento de Assinaturas

* Os clientes devem ter a possibilidade de se inscreverem em assinaturas, com opções de planos escolhidas por usuários autorizados da gestão  
* Os usuários autorizados devem ter a opção de integrar ou não assinaturas, e se sim, escolher suas opções e recompensas

## Módulo de gerenciamento de pagamentos

* Os usuários autenticados devem ter a opção de escolherem as formas de pagamento disponíveis  
* Todos os pagamentos devem ser utilizados, gerenciados e efetuados via Stripe

&nbsp;