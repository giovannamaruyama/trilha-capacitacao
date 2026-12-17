# Site das trilhas de capacitação — guia dos editores

| Arquivo | Para que serve |
|---|---|
| `index.html` | Site dos membros: visualizar a trilha e marcar progresso. |
| `editor.html` | Editor dos diretores: monta as trilhas e gera o `trilhas.js`. |
| `trilhas.js` | Dados de todas as trilhas. Muda a cada edição. |
| `config.js` | Endereço da planilha de progresso. Não mexa. |

## Editar uma trilha
1. Abra `editor.html` (mesmo endereço do site, terminando em `/editor.html`).
2. Escolha a área no topo e faça as mudanças. Elas ficam salvas só no seu navegador até você publicar.
3. Clique em **Baixar trilhas.js**.
4. No GitHub, no repositório do site: **Add file → Upload files**, envie o `trilhas.js` baixado e clique em **Commit changes**.
5. Em 1 a 2 minutos o site atualiza para todos.

Para publicar, você precisa ser colaborador do repositório no GitHub. Peça acesso a quem administra.

## Cadastrar membros
Na planilha de progresso, aba **Membros**, uma linha por pessoa:

| Trilha | Nome |
|---|---|
| Data Science | Ana Souza |
| Computação | Bruno Lima |

A coluna Trilha deve ter exatamente o nome da aba do site (ex.: `Data Science`, `Computação`).
O nome aparece na lista "Seu nome" do site na próxima vez que a página for aberta.

## Acompanhar o progresso
A aba **Progresso** da planilha recebe uma linha, com data, para cada etapa que um membro marca como concluída. Quando ele desmarca, a linha some.
Excluir uma etapa no editor não apaga as linhas antigas dela na aba Progresso.

## Como o membro usa
Abre o site, escolhe a área e o próprio nome. O progresso dele é carregado da planilha e cada etapa marcada fica salva lá. O site lembra o nome escolhido naquele navegador.
