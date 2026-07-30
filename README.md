# The 100-Card Night 🂠

Gerador de pods para jogatina de **Commander (EDH)**. Cadastre os jogadores presentes, gere pods de 4 (ou 3, quando o total for ímpar) e siga gerando novas rodadas priorizando confrontos ainda não realizados no dia.

## Stack

- [Gatsby](https://www.gatsbyjs.com/) (React)
- [Tailwind CSS](https://tailwindcss.com/)
- [Font Awesome](https://fontawesome.com/) (`@fortawesome/react-fontawesome`)
- Persistência 100% local via `localStorage` (não há backend/banco de dados)

## Como rodar

```bash
npm install
npm run develop
```

O app sobe em `http://localhost:8000`.

Para gerar a build de produção:

```bash
npm run build
npm run serve
```

## Como funciona a geração de pods

1. **Cadastro**: adicione o nome de cada jogador presente. A lista fica travada assim que o primeiro round é gerado (resete a jogatina para editá-la novamente).
2. **Pods iniciais**: distribui todos os jogadores em pods de 4 (com um ou mais pods de 3 quando necessário).
3. **Próximos pods**: a cada nova rodada, o algoritmo testa várias combinações aleatórias e escolhe a que tiver o menor número de duplas que já jogaram juntas no dia. Quando é possível zerar as repetições, ele para assim que encontra essa combinação.
4. **Histórico**: todas as rodadas geradas ficam salvas e podem ser consultadas na seção "Histórico de rounds".
5. **Resetar jogatina**: apaga jogadores e histórico do `localStorage` (com confirmação), preparando o app para um novo dia de jogo.

## Estrutura do projeto

```
src/
  components/   # Componentes de UI reutilizáveis
  hooks/         # useLocalStorage — persistência client-side
  utils/         # podLogic.js — lógica pura de sorteio/pareamento
  pages/         # index.js — página única do app
  styles/        # global.css (Tailwind + tema)
```

## Observação sobre os dados

Como não há banco de dados, tudo é salvo no `localStorage` do navegador. Isso significa que a jogatina fica atrelada ao navegador/dispositivo usado — ideal para uso local durante o evento, em uma única máquina/tablet compartilhado.
