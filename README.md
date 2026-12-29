# MeuEixo

**Controle financeiro pessoal, doméstico e empresarial em um único lugar.**

MeuEixo é um aplicativo Android de controle e organização financeira, desenvolvido para centralizar as movimentações da vida pessoal, da casa e da empresa, mantendo cada área financeiramente independente.

O projeto tem como objetivo oferecer uma ferramenta privada, intuitiva e funcional, com armazenamento local e funcionamento independente de conexão com a internet.

> Status: Em desenvolvimento.

## Problema que o projeto pretende resolver

Administrar diferentes áreas financeiras exige acompanhar contas, recebimentos, despesas, transferências, reservas e compromissos em ferramentas separadas.

O MeuEixo propõe centralizar essas informações, permitindo acompanhar a situação financeira completa sem misturar os resultados de cada área.

## Funcionalidades planejadas

### Início

- Resumo dos saldos.
- Vencimentos próximos.
- Receitas e despesas.
- Lançamento rápido de movimentações.

### Casa

- Lista mensal de compras.
- Controle de água e energia elétrica.
- Histórico de troca do gás.
- Estimativa de consumo e duração do botijão.

### Pessoal

- Controle de gastos individuais.
- Reservas financeiras.
- Acompanhamento de metas.

### Empresa

- Mensalidades a receber.
- Contas a pagar.
- Controle de capital de giro.
- Retiradas e transferências.

### Evolução financeira

- Comparação entre situação inicial e atual.
- Acompanhamento do patrimônio.
- Evolução das reservas.
- Identificação de retrocessos.
- Análise de metas alcançadas e não alcançadas.

### Backup e restauração

- Exportação dos dados.
- Restauração em outro dispositivo.
- Validação da integridade dos arquivos.

## Tecnologias planejadas

- React
- Vite
- TypeScript
- Tailwind CSS
- Capacitor
- SQLite
- GitHub Actions
- Vitest

## Arquitetura

O aplicativo seguirá uma arquitetura Local-First.

Os dados financeiros serão armazenados no próprio dispositivo Android, utilizando SQLite.

O funcionamento principal não dependerá de servidores externos ou conexão com a internet.

## Decisões técnicas

- Valores monetários armazenados em centavos inteiros.
- Separação entre casa, pessoal e empresa.
- Transferências internas sem duplicidade de receitas ou despesas.
- Banco de dados preparado para múltiplas contas.
- Persistência local.
- Backup independente da instalação do aplicativo.
- Interface mobile-first.
- Código desenvolvido em TypeScript.

## Desenvolvimento

O projeto está sendo desenvolvido em ambiente Ubuntu Linux.

A instalação de dependências, execução dos testes e geração do APK serão automatizadas progressivamente.

## Licença

Este projeto possui licença proprietária.

O código-fonte é público para visualização e avaliação profissional. Sua reprodução, modificação, distribuição ou exploração comercial dependem de autorização expressa do titular dos direitos autorais.

Copyright (c) 2026 Rafael Garcia. Todos os direitos reservados.

Consulte o arquivo [LICENSE](LICENSE).

---

**Desenvolvido por Rafael Garcia.**
