# Analisador Léxico

BERNARDO BATISTELLI E LUÍS FELIPE MONTINI GIARETTA

> TDE de Linguagens Formais implementado com **React + TypeScript + Vite** - WEB. Fizemos deploy do projeto pra facilitar os testes

## Como funciona o nosso trabalho

Construímos esse análisador léxico para que aceite palavras terminadas em ar, er ou ir. Por padrão foi permitido que o teclado aceite apenas letras (linha 103 do arq lexicalDfa.ts), porém caso o usuário ache um jeito de colocar um símbolo inválido (diferente de a...z), vai ir pro estado q8, estado criado para erro.

Em resumo ele funciona assim:
**q0 (Estado Inicial)**
O que significa: O autômato acabou de começar ou foi resetado. Nenhuma letra relevante para o sufixo foi lida ainda.
Comportamento: Se ler 'a', vai para q1. Se ler 'e', vai para q2. Se ler 'i', vai para q3. Qualquer outra letra vai para q4.

**q1 (Memória da vogal 'a')**

O que significa: A última letra lida foi um 'a'.
Importância: Se a próxima letra for um 'r', formaremos "ar".
Transição chave: q1 + 'r' ➔ q5 (Aceita "ar").

**q2 (Memória da vogal 'e')**

O que significa: A última letra lida foi um 'e'.
Importância: Se a próxima letra for um 'r', formaremos "er".
Transição chave: q2 + 'r' ➔ q6 (Aceita "er").

**q3 (Memória da vogal 'i')**

O que significa: A última letra lida foi um 'i'.
Importância: Se a próxima letra for um 'r', formaremos "ir".
Transição chave: q3 + 'r' ➔ q7 (Aceita "ir").

**q4 (Estado Intermediário / Outros)**
O que significa: A última letra lida não foi 'a', 'e' ou 'i'. Pode ter sido uma consoante (ex: 't', 's') ou outras vogais ('o', 'u').
Importância: Esse estado "quebra" a sequência de aceitação. Se vier um 'r' agora, não formará uma palavra (ex: "or", "ur", "tr" não são aceitos).

## Como executar

É PRECISO TER NODE INSTALADO NA MÁQUINA

1. Acesse o projeto e instale as dependências:

   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

3. Acesse o endereço exibido no terminal (por padrão, `http://localhost:5173`).

## Funcionamento do autômato

O usuário vai digitando as letras e ir verificando o 'resultado parcial' a direita, contendo: o token atual (que vai sendo atualizado conforme o usuário digita), a quantidade de símbolos, o estado final e se ele é aceito ou rejeitado. É possível enviar um token clicando no botão 'verificar token' ou apertando a tecla de espaço.

Abaixo, é possível ver as transições que o token foi tendo e o histórico de tokens enviados (o botão de limpar histórico de tokens aparece quando há algum token no histórico).

Ao final, temos a matriz de transição entre o estado e o símbolo, podendo ser visto o estado de transição atual e os que forma visitados (em azul claro e azul escuro).

### Estrutura do código

- `src/automaton/lexicalDfa.ts`: definição da matriz, estados, avaliador de tokens e tipos auxiliares.
- `src/components/TokenInput.tsx`: campo de digitação que impõe o alfabeto e dispara a finalização por espaço ou Enter.
- `src/components/TransitionViewer.tsx`: tabela com todas as transições do token em andamento.
- `src/components/TransitionMatrixView.tsx`: matriz completa com destaque das transições visitadas e da última leitura.
- `src/components/TokenResult.tsx`: mostra estado final atual e se o token já é aceito.
- `src/components/TokenHistory.tsx`: histórico dos tokens finalizados.

### Arquivo chave do projeto - LEXICALDFA.TS

O autômato finito determinístico implementado no arquivo lexicalDfa.ts é o arquivo chave do analisador léxico, projetado para reconhecer verbos terminados em "ar", "er" ou "ir". Ele opera através de um conjunto de estados (q0 a q8) que funcionam como uma memória de contexto imediato. O estado inicial q0 representa o ponto de partida, enquanto os estados q1, q2 e q3 memorizam, respectivamente, a leitura das vogais 'a', 'e' e 'i', preparando o autômato para uma possível terminação válida. O estado q4 atua como um estado intermediário para qualquer outra letra que não inicie um sufixo válido. Se o autômato estiver em q1, q2 ou q3 e receber a letra 'r', ele transita para os estados finais de aceitação q5 (ar), q6 (er) ou q7 (ir). Caso a palavra continue após atingir um estado final, o autômato reavalia o novo símbolo e retorna a um estado de memória ou intermediário, garantindo que apenas palavras que efetivamente terminem com os sufixos corretos sejam aceitas. Toda essa lógica é pré-calculada em uma matriz, permitindo que a função evaluateToken processe a entrada do usuário de forma instantânea e determinística, consultando a tabela para decidir o próximo estado a cada caractere digitado.
