# Notas: PUT /users/:id

## O que havia no plano, e eu editei algo?

O plano previa um helper `store.updateUser` em `db/store.js` e uma rota
`PUT /users/:id` em `routes/users.js`. A rota valida `name` e `email` antes de
buscar o usuário, retorna 400 para entrada inválida e 404 para usuário
inexistente, e acessa os dados pelo store, como as outras rotas. O plano também
cobria os commits e a verificação com `npm test` e `npm run lint`.

Não editei o conteúdo do plano. Interrompi na etapa de aprovação e então pedi ao
Claude que o executasse conforme o passo 4 do README.

## Qual modelo escolhi, e por quê?

Usei o `opusplan`, que roda o Opus no modo de planejamento e o Sonnet fora dele.
Considerei o custo-benefício de cada modelo em relação às atividades envolvidas
(planejamento e implementação) e ao volume delas: o modelo mais forte e mais caro
no planejamento, onde as decisões de design pesam mais, e um mais econômico no
trabalho de maior volume. Nesta sessão, o Opus 5.5 escreveu o plano e os dois
primeiros commits, e o Sonnet 5.5 fez a revisão e as correções que saíram dela.
As linhas de coautoria dos commits mostram isso.

## Como dividi os commits, e por quê?

Uma mudança lógica por commit, para que cada um possa ser lido e revertido
separadamente:

1. Adicionar o helper `updateUser` ao store (acesso a dados).
2. Adicionar a rota `PUT /users/:id` com validação e a resposta 404.
3. Remover os espaços nas pontas do `name` (correção da revisão).
4. Rejeitar com 404 ids que não sejam apenas dígitos (correção da revisão).
5. Adicionar estas notas.

## O que a revisão encontrou ou confirmou?

A revisão (`/code-review` mais requisições avulsas de casos de borda) não achou
bugs no caminho de atualização bem-sucedida nem no de usuário não encontrado, e
confirmou que valores ausentes, em branco, que não são texto ou mal formados
recebem 400. Ela apontou dois problemas que corrigi:

- Um nome como `"  Ada  "` era salvo com os espaços nas pontas.
- `/users/0x1`, `/users/1e0` e `/users/1.0` sobrescreviam o usuário 1.

Ficaram fora do escopo: JSON malformado retorna uma página de erro em HTML com
stack trace fora de produção, o `POST /users` valida com menos rigor que o `PUT`,
emails duplicados são aceitos e o `GET /users/:id` ainda aceita ids como `0x1`.
Os novos casos de validação, além do campo ausente, não têm testes automatizados.
