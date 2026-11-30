# Guia rápido — Torque (acesso do professor)

Sistema de gestão para oficinas mecânicas · Projeto Integrador · DSM · FATEC Araras · Team Zenitec

## Links

| O que você quer ver | Endereço |
| --- | --- |
| **Sistema em funcionamento** | <https://torque-zenitec.page.gd/> |
| **Documentação do projeto** | <https://torque-zenitec.pages.dev/> |
| Documento oficial (PDF) | <https://torque-zenitec.pages.dev/downloads/PI-ES2-2026.pdf> |
| Diagramas | <https://torque-zenitec.pages.dev/#/diagramas> |
| Relatório de segurança | <https://torque-zenitec.pages.dev/#/engenharia/07-seguranca-ofensiva> |

## Como entrar

1. Abra <https://torque-zenitec.page.gd/> no Chrome ou Edge.
2. Na **primeira visita** pode aparecer um desafio de segurança JavaScript (é do
   provedor da hospedagem gratuita). É só aguardar alguns segundos — a página abre
   sozinha. Se travar, recarregue (F5) ou use uma janela anônima.
3. Informe o e-mail e a senha abaixo e clique em **Entrar**.
4. O login também pede a confirmação do **Turnstile** (caixa de verificação da
   Cloudflare). Basta clicar nela como em qualquer site.

> O sistema online é uma **demonstração com dados fictícios**, hospedada num plano
> gratuito. Pode ser um pouco lento e tem limite de tempo por requisição. Para ver a
> versão completa, sem essas limitações, rode o projeto com Docker (instruções no
> [README](README.md#como-rodar)).

## Contas de demonstração

Use a **primeira** conta — ela tem o acesso mais amplo entre as contas publicadas.

| E-mail | Senha | Perfil |
| --- | --- | --- |
| `juliana.prado@mecanica.com` | `Demo@Mecanica2026` | Secretária — **use esta** |
| `carlos.souza@mecanica.com` | `Demo@Mecanica2026` | Mecânico-chefe |
| `fernanda.lima@mecanica.com` | `Demo@Mecanica2026` | Mecânica |
| `rafael.alves@mecanica.com` | `Demo@Mecanica2026` | Mecânico |
| `andre.santos@mecanica.com` | `Demo@Mecanica2026` | Mecânico |
| `patricia.gomes@mecanica.com` | `Demo@Mecanica2026` | Secretária |

> As contas acima são as contas de demonstração, criadas pelo seed do sistema — todas
> com a mesma senha. O acesso de **administrador não é publicado** (configurações,
> funcionários e auditoria); se precisar dele, solicite à equipe.

## Roteiro rápido para a apresentação (5 a 10 min)

1. **Dashboard** — veja os indicadores, o faturamento e a fila de ordens de serviço (OS).
2. **Clientes e veículos** — abra um cliente existente e confira o histórico de atendimentos.
3. **Nova OS** — use o preenchimento assistido: descreva “Golf prata, barulho na suspensão”
   e revise o que o sistema sugeriu. O CEP vem do ViaCEP e a ficha do veículo, da FIPE.
4. **Orçamento** — monte um orçamento com peça + mão de obra, veja o desconto e imprima.
5. **Peças e pedidos** — aprove o orçamento, crie o pedido de peça e acompanhe os status
   (Solicitado → Pedido → A caminho → Recebido).
6. **Execução e entrega** — conclua as tarefas, leve a OS até “Pronta para entrega” e
   registre a retirada (o KM do veículo é atualizado).
7. **Assistente de IA** — no menu **Assistente**, peça um “resumo do dia”. As propostas de
   alteração só são aplicadas depois de aprovação humana.
8. **Relatórios e auditoria** — filtre por período, exporte CSV e veja o histórico de ações.

## Perfis e permissões

| Perfil | O que vê |
| --- | --- |
| Secretária | Dashboard, tickets, clientes, veículos, OS, orçamentos, peças, fornecedores, pedidos e relatórios. |
| Mecânico-chefe | Mesmo escopo operacional da secretaria, sem configurações, funcionários e auditoria. |
| Mecânico | Dashboard, tickets, apenas as OS em que participa e solicitação de peças. |
| Administrador | Todo o sistema (não publicado na demo). |

## Se algo não funcionar

- **Página em branco ou “empty reply”**: recarregue; o plano gratuito as vezes demora a responder.
- **Erro “Confirme a verificação de segurança do formulário”**: aguarde o Turnstile carregar
  e marque a caixa antes de clicar em Entrar.
- **Não conseguiu logar**: tente outra conta da tabela (elas usam a mesma senha) e verifique
  se o e-mail foi digitado sem espaços.
- **Quer detalhes técnicos**: a documentação explica arquitetura, requisitos, regras de
  negócio, banco de dados e segurança.
