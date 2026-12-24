const cLessons = [
  {
    id: "c-plano",
    module: "Começar bem",
    title: "Como estudar C e compilar",
    level: "base",
    minutes: 14,
    exam: true,
    summary: "Compilação com gcc, avisos obrigatórios, #include, main() e mentalidade de baixo nível.",
    body: [
      {type:"text", html:`
        <p>C é uma linguagem compilada próxima do hardware: dá controlo total sobre memória e desempenho, mas não te protege de erros de índices ou ponteiros inválidos.</p>
        <ul>
          <li><strong>Compilar sempre com avisos:</strong> <code>gcc -Wall -Wextra -std=c11 main.c -o main</code>.</li>
          <li><strong>Executar:</strong> <code>./main</code> (Linux/macOS) ou <code>.\\main.exe</code> (Windows).</li>
          <li><strong>Cabeçalhos:</strong> <code>#include &lt;stdio.h&gt;</code> traz <code>printf</code> e <code>scanf</code>.</li>
          <li><strong>Ponto de entrada:</strong> <code>int main(void)</code> termina com <code>return 0;</code> quando tudo corre bem.</li>
        </ul>`},
      {type:"callout", tone:"good", html:"Ativa sempre <code>-Wall -Wextra</code> no compilador. A maioria dos bugs clássicos em C aparece logo como aviso antes sequer de correres o programa."},
      {type:"code", title:"main.c", code:`#include <stdio.h>

int main(void) {
    printf("Olá, C!\\n");
    return 0;
}`},
      {type:"table", rows:[
        ["gcc", "Compilador que transforma código C em executável nativo."],
        ["-Wall -Wextra", "Flags essenciais para mostrar avisos de potenciais bugs."],
        ["#include <stdio.h>", "Diretiva do pré-processador para entrada/saída padrão."],
        ["return 0;", "Indica ao sistema operativo que o programa terminou sem erros."],
        ["Undefined Behavior", "Comportamento imprevisível (ex: ler fora de um array)."]
      ]},
      {type:"exercise", id:"ex-c-plano", prompt:"Escreve um programa C completo com #include <stdio.h> e main que imprime o teu nome com printf.", starter:`#include <stdio.h>

int main(void) {
    // escreve aqui
    return 0;
}`, checks:[
        {re:"#include\\s*<stdio\\.h>", msg:"Inclui #include <stdio.h>."},
        {re:"int\\s+main\\s*\\(", msg:"Define int main(...)."},
        {re:"printf\\s*\\(", msg:"Usa printf para imprimir."},
        {re:"return\\s+0\\s*;", msg:"Termina o main com return 0;."}
      ], hint:"Dentro do main escreve printf(\"Olá!\\n\");", solution:`#include <stdio.h>

int main(void) {
    // Imprime uma saudação com quebra de linha
    printf("Olá, eu sou o David!\\n");
    return 0;
}`}
    ],
    quiz: {
      q: "Para que servem as flags -Wall -Wextra ao compilar com gcc?",
      options: ["Ativam avisos detalhados que ajudam a detetar erros comuns.", "Aceleram automaticamente a execução do programa.", "Incluem todas as bibliotecas do C.", "Corrigem erros de sintaxe automaticamente."],
      answer: 0,
      explain: "-Wall e -Wextra pedem ao compilador que avise sobre variáveis não usadas, comparações suspeitas, formatos errados em printf/scanf, etc."
    }
  },
  {
    id: "c-tipos",
    module: "Fundamentos",
    title: "Tipos, variáveis, printf e scanf",
    level: "base",
    minutes: 24,
    exam: true,
    summary: "int, double, char, sizeof, especificadores de formato e o operador & no scanf.",
    body: [
      {type:"text", html:`
        <p>Em C, cada variável ocupa um número fixo de bytes em memória e <strong>não é inicializada automaticamente</strong> quando é local — tem lixo de memória até lhe atribuíres um valor.</p>
        <ul>
          <li>Tipos principais: <code>int</code>, <code>long</code>, <code>float</code>, <code>double</code>, <code>char</code>.</li>
          <li><code>sizeof(tipo)</code> devolve o tamanho em bytes (tipo <code>size_t</code>, impresso com <code>%zu</code>).</li>
          <li><code>scanf</code> precisa do <strong>endereço</strong> da variável (<code>&amp;x</code>) para poder gravar o valor lido.</li>
          <li>Em <code>scanf</code>, usa <code>%lf</code> para <code>double</code>; em <code>printf</code>, <code>%f</code> serve para <code>float</code> e <code>double</code>.</li>
        </ul>`},
      {type:"code", title:"tipos.c", code:`#include <stdio.h>

int main(void) {
    int idade = 20;
    double n1 = 14.0, n2 = 17.0;
    double media = (n1 + n2) / 2.0;
    char escalao = 'A';

    printf("Idade: %d | Média: %.2f | Escalão: %c\\n", idade, media, escalao);
    printf("Bytes de int: %zu\\n", sizeof(int));
    return 0;
}`},
      {type:"callout", tone:"warn", html:"Erro clássico em exame: esquecer o <code>&amp;</code> em <code>scanf(\"%d\", &amp;n)</code> causa falha de segmentação (Segmentation Fault)."},
      {type:"table", rows:[
        ["%d", "int em printf e scanf."],
        ["%f / %lf", "double em printf (%f) e em scanf (%lf)."],
        ["%c", "Um único caráter (char)."],
        ["%s", "String (não leva & no scanf porque o array já decai para ponteiro)."],
        ["%zu", "size_t (resultado de sizeof e strlen)."]
      ]},
      {type:"exercise", id:"ex-c-tipos", prompt:"Declara dois double (nota1 e nota2), calcula a média e imprime-a com printf.", starter:`#include <stdio.h>

int main(void) {
    double nota1 = 12.5;
    double nota2 = 15.5;

    // calcula a media e imprime
    return 0;
}`, checks:[
        {re:"double\\s+nota1", msg:"Declara nota1 como double."},
        {re:"double\\s+nota2", msg:"Declara nota2 como double."},
        {re:"media\\s*=\\s*\\(?\\s*nota1\\s*\\+\\s*nota2", msg:"Calcula a média a partir de nota1 e nota2."},
        {re:"printf\\s*\\(", msg:"Imprime com printf."}
      ], hint:"double media = (nota1 + nota2) / 2.0; printf(\"%.2f\\n\", media);", solution:`#include <stdio.h>

int main(void) {
    double nota1 = 12.5;
    double nota2 = 15.5;

    // Calcula a média e formata com 2 casas decimais
    double media = (nota1 + nota2) / 2.0;
    printf("Média: %.2f\\n", media);
    return 0;
}`}
    ],
    quiz: {
      q: "Que especificador deve ser usado em scanf para ler uma variável do tipo double?",
      options: ["%lf", "%d", "%c", "%s"],
      answer: 0,
      explain: "Em scanf, %f lê float e %lf lê double."
    }
  },
  {
    id: "c-controlo",
    module: "Fundamentos",
    title: "If, switch e ciclos",
    level: "base",
    minutes: 24,
    exam: true,
    summary: "Condições booleanas em C (0 vs != 0), switch com break e ciclos for/while/do-while.",
    body: [
      {type:"text", html:`
        <p>Em C, qualquer expressão com valor <code>0</code> é falsa e qualquer valor diferente de <code>0</code> é verdadeiro (podes incluir <code>&lt;stdbool.h&gt;</code> para usar <code>bool</code>, <code>true</code> e <code>false</code>).</p>
        <ul>
          <li><code>if (x = 5)</code> atribui 5 e é sempre verdadeiro — usa sempre <code>==</code> para comparar!</li>
          <li>No <code>switch</code>, esquece um <code>break;</code> e a execução continua pelo <code>case</code> seguinte (fall-through).</li>
          <li><code>for</code>, <code>while</code> e <code>do { ... } while (...);</code> funcionam de forma idêntica a Java.</li>
        </ul>`},
      {type:"code", title:"ciclos.c", code:`#include <stdio.h>

int main(void) {
    int soma = 0;
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) {
            soma += i;
        }
    }
    printf("Soma pares: %d\\n", soma);
    return 0;
}`},
      {type:"callout", tone:"warn", html:"Atenção ao <code>do { ... } while (cond);</code>: leva sempre ponto e vírgula <code>;</code> no final."},
      {type:"exercise", id:"ex-c-controlo", prompt:"Escreve um ciclo for em C que soma todos os números pares de 1 a 100.", starter:`#include <stdio.h>

int main(void) {
    int soma = 0;

    // ciclo aqui

    printf("%d\\n", soma);
    return 0;
}`, checks:[
        {re:"for\\s*\\(", msg:"Usa um ciclo for."},
        {re:"%\\s*2\\s*==\\s*0", msg:"Testa pares com % 2 == 0."},
        {re:"soma\\s*(\\+=|=)", msg:"Atualiza soma."}
      ], hint:"for (int i = 1; i <= 100; i++) { if (i % 2 == 0) soma += i; }", solution:`#include <stdio.h>

int main(void) {
    int soma = 0;

    // Percorre de 1 a 100 e soma os números pares
    for (int i = 1; i <= 100; i++) {
        if (i % 2 == 0) {
            soma += i;
        }
    }

    printf("%d\\n", soma); // 2550
    return 0;
}`}
    ],
    quiz: {
      q: "Em C, que valor inteiro representa falso numa condição if?",
      options: ["0", "1", "-1", "Qualquer número negativo"],
      answer: 0,
      explain: "Em C, apenas 0 é falso; qualquer valor diferente de zero (incluindo negativos) é avaliado como verdadeiro."
    }
  },
  {
    id: "c-funcoes",
    module: "Fundamentos",
    title: "Funções e protótipos",
    level: "base",
    minutes: 24,
    exam: true,
    summary: "Protótipos antes de main, passagem por valor, void e modularidade.",
    body: [
      {type:"text", html:`
        <p>O compilador lê o ficheiro C de cima para baixo: se chamares uma função em <code>main</code> que só é definida depois, tens de declarar o <strong>protótipo</strong> no topo.</p>
        <ul>
          <li><strong>Protótipo:</strong> <code>int maior(int a, int b);</code> antes de <code>main</code>.</li>
          <li><strong>Passagem por valor:</strong> C copia os argumentos; alterar o parâmetro não altera a variável original (a menos que passes um ponteiro).</li>
          <li><code>void</code> indica que a função não devolve valor ou não recebe parâmetros (<code>int main(void)</code>).</li>
        </ul>`},
      {type:"code", title:"funcoes.c", code:`#include <stdio.h>

double media(double a, double b);

int main(void) {
    printf("Média: %.2f\\n", media(12.0, 15.0));
    return 0;
}

double media(double a, double b) {
    return (a + b) / 2.0;
}`},
      {type:"exercise", id:"ex-c-funcoes", prompt:"Implementa uma função int maior(int a, int b) que devolve o maior dos dois inteiros.", starter:`#include <stdio.h>

int maior(int a, int b) {
    // completa
}

int main(void) {
    printf("%d\\n", maior(5, 9));
    return 0;
}`, checks:[
        {re:"int\\s+maior\\s*\\(\\s*int\\s+a\\s*,\\s*int\\s+b\\s*\\)", msg:"Define int maior(int a, int b)."},
        {re:"return", msg:"Usa return para devolver o resultado."},
        {re:"if|\\?", msg:"Compara a e b com if ou operador ternário."}
      ], hint:"return (a > b) ? a : b;", solution:`#include <stdio.h>

int maior(int a, int b) {
    // Devolve o maior dos dois inteiros
    if (a > b) {
        return a;
    }
    return b;
}

int main(void) {
    printf("%d\\n", maior(5, 9)); // 9
    return 0;
}`}
    ],
    quiz: {
      q: "Porque é necessário declarar protótipos de funções antes de main em C?",
      options: ["Para o compilador conhecer o tipo de retorno e os parâmetros antes da chamada.", "Para a função correr mais depressa.", "Para poder usar variáveis globais.", "Porque C não permite mais do que uma função por ficheiro."],
      answer: 0,
      explain: "O protótipo informa o compilador da assinatura da função quando a sua definição aparece mais abaixo ou noutro ficheiro."
    }
  },
  {
    id: "c-arrays-strings",
    module: "Dados",
    title: "Arrays e strings ('\\0')",
    level: "médio",
    minutes: 34,
    exam: true,
    summary: "Arrays sem .length, passagem de tamanho, terminador nulo '\\0' e <string.h>.",
    body: [
      {type:"text", html:`
        <p>Em C, os arrays <strong>não sabem o próprio tamanho</strong> quando são passados a uma função — tens sempre de passar o número de elementos <code>int n</code> como parâmetro extra. Strings são arrays de <code>char</code> terminados por <code>'\\0'</code>.</p>
        <ul>
          <li><code>char nome[10]</code> guarda no máximo <strong>9 carateres</strong> úteis + <code>'\\0'</code>.</li>
          <li>Comparar strings: usa <code>strcmp(a, b) == 0</code> (nunca <code>a == b</code>).</li>
          <li>Copiar strings: usa <code>strcpy</code> / <code>strncpy</code> (nunca <code>dest = orig</code>).</li>
          <li><code>strlen(s)</code> conta carateres até ao <code>'\\0'</code> (não inclui o <code>'\\0'</code>).</li>
        </ul>`},
      {type:"code", title:"strings.c", code:`#include <stdio.h>
#include <string.h>

int soma_array(const int v[], int n) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        total += v[i];
    }
    return total;
}

int main(void) {
    char a[] = "JavaDex";
    char b[] = "JavaDex";
    int notas[] = {12, 15, 18};

    if (strcmp(a, b) == 0) {
        printf("Iguais! Comprimento: %zu\\n", strlen(a));
    }
    printf("Soma: %d\\n", soma_array(notas, 3));
    return 0;
}`},
      {type:"table", rows:[
        ["'\\0'", "Terminador nulo que marca o fim de uma string em C."],
        ["strlen(s)", "Número de carateres antes de '\\0'."],
        ["strcmp(a, b)", "Devolve 0 se as strings forem iguais."],
        ["strcpy(dst, src)", "Copia string (garante espaço suficiente em dst)."],
        ["const int v[], int n", "Assinatura padrão para passar arrays a funções."]
      ]},
      {type:"exercise", id:"ex-c-arrays", prompt:"Implementa int maior(const int v[], int n) que devolve o maior elemento de um array.", starter:`int maior(const int v[], int n) {
    int m = v[0];
    // percorre o array

    return m;
}`, checks:[
        {re:"int\\s+maior\\s*\\(", msg:"Define a função int maior(...)."},
        {re:"v\\[0\\]", msg:"Inicializa com v[0]."},
        {re:"for\\s*\\(", msg:"Percorre com um ciclo for."},
        {re:"if\\s*\\(", msg:"Compara cada elemento com m."},
        {re:"return\\s+m", msg:"Devolve m."}
      ], hint:"for (int i = 1; i < n; i++) { if (v[i] > m) m = v[i]; }", solution:`int maior(const int v[], int n) {
    int m = v[0];
    // Percorre a partir do índice 1 até n - 1
    for (int i = 1; i < n; i++) {
        if (v[i] > m) {
            m = v[i];
        }
    }
    return m;
}`}
    ],
    quiz: {
      q: "O que devolve strcmp(\"abc\", \"abc\") em C?",
      options: ["0", "1", "true", "3"],
      answer: 0,
      explain: "strcmp devolve 0 quando as duas strings têm conteúdo idêntico."
    }
  },
  {
    id: "c-matrizes-recursao",
    module: "Dados",
    title: "Matrizes 2D, Recursividade e Aritmética de Ponteiros",
    level: "médio",
    minutes: 34,
    exam: true,
    summary: "int m[][COLS], *(p + i) vs p[i], argumentos int main(int argc, char *argv[]) e recursividade com caso base.",
    body: [
      {type:"text", html:`
        <p>Em C, os elementos de uma matriz 2D ficam guardados de forma contígua na memória (linha após linha). Quando passas uma matriz a uma função, <strong>o número de colunas tem de ser conhecido</strong> na assinatura (ex.: <code>int m[][COLS]</code>) para o compilador saber quanto avançar de linha para linha.</p>
        <ul>
          <li><strong>Aritmética de ponteiros:</strong> se <code>p</code> aponta para o início de um array de <code>int</code>, então <code>*(p + i)</code> é exatamente equivalente a <code>p[i]</code> — somar <code>1</code> a <code>p</code> avança <code>sizeof(int)</code> bytes!</li>
          <li><strong>Argumentos da linha de comandos:</strong> <code>int main(int argc, char *argv[])</code> recebe o número de argumentos (<code>argc</code>) e o vetor de strings (<code>argv[0]</code> é o nome do executável).</li>
          <li><strong>Recursividade:</strong> exige sempre caso base explícito para não rebentar a stack (Segmentation Fault / Stack Overflow).</li>
        </ul>`},
      {type:"callout", tone:"warn", html:"<strong>Clássico de exame de C:</strong> lembra-te que <code>argc</code> inclui o nome do próprio programa (<code>argv[0]</code>). Se correres <code>./prog 10</code>, então <code>argc == 2</code> e <code>argv[1]</code> é a string <code>\"10\"</code> (usa <code>atoi</code> ou <code>strtol</code> para converter para inteiro)."},
      {type:"code", title:"matrizes_ponteiros.c", code:`#include <stdio.h>
#define COLS 3

int soma_matriz(int m[][COLS], int linhas) {
    int soma = 0;
    for (int i = 0; i < linhas; i++) {
        for (int j = 0; j < COLS; j++) {
            soma += m[i][j];
        }
    }
    return soma;
}

int fatorial(int n) {
    if (n <= 1) return 1; // caso base
    return n * fatorial(n - 1);
}

int main(int argc, char *argv[]) {
    int v[] = {10, 20, 30};
    int *p = v;
    printf("*(p + 2) = %d\\n", *(p + 2)); // 30
    printf("Argumentos recebidos: %d (%s)\\n", argc, argv[0]);
    return 0;
}`},
      {type:"table", rows:[
        ["int m[][COLS]", "Obrigatório especificar o número de colunas ao passar matrizes estáticas."],
        ["*(p + i)", "Equivalente a p[i]; o compilador escala automaticamente pelo sizeof do tipo."],
        ["argc / argv[]", "Contagem de argumentos e array de strings da linha de comandos."],
        ["Caso base", "Condição obrigatória que impede recursão infinita na stack."]
      ]},
      {type:"exercise", id:"ex-c-matriz-rec", prompt:"Escreve a função recursiva int soma_ate(int n) em C que devolve 1 + 2 + ... + n (0 se n <= 0).", starter:`int soma_ate(int n) {
    // caso base + passo recursivo
}`, checks:[
        {re:"int\\s+soma_ate\\s*\\(\\s*int\\s+n\\s*\\)", msg:"Define int soma_ate(int n)."},
        {re:"if\\s*\\(\\s*n\\s*<=\\s*0|if\\s*\\(\\s*n\\s*<=\\s*1", msg:"Define o caso base (if (n <= 0) return 0;)."},
        {re:"soma_ate\\s*\\(\\s*n\\s*-\\s*1\\s*\\)", msg:"Faz a chamada recursiva soma_ate(n - 1)."},
        {re:"return", msg:"Retorna o resultado."}
      ], hint:"if (n <= 0) return 0; return n + soma_ate(n - 1);", solution:`int soma_ate(int n) {
    if (n <= 0) {
        return 0; // caso base
    }
    return n + soma_ate(n - 1);
}`}
    ],
    quiz: {
      q: "Se int v[] = {5, 10, 15}; e int *p = v;, quanto vale *(p + 1)?",
      options: ["10", "6", "5", "O endereço de v[1]"],
      answer: 0,
      explain: "p + 1 aponta para v[1] (avança sizeof(int) bytes) e * desreferencia, devolvendo 10."
    }
  },
  {
    id: "c-ponteiros",
    module: "Memória",
    title: "Ponteiros e endereços",
    level: "médio",
    minutes: 38,
    exam: true,
    summary: "Operadores & e *, NULL, alterar variáveis por endereço e relação com arrays.",
    body: [
      {type:"text", html:`
        <p>Um <strong>ponteiro</strong> é uma variável que guarda o endereço de memória de outra variável. É o coração de C e o tema que mais distingue notas em exame.</p>
        <ul>
          <li><code>&amp;x</code> obtém o endereço de <code>x</code>.</li>
          <li><code>int *p = &amp;x;</code> declara um ponteiro para <code>int</code> a apontar para <code>x</code>.</li>
          <li><code>*p = 20;</code> desreferencia o ponteiro e altera diretamente o valor de <code>x</code>.</li>
          <li>Inicializa ponteiros sem alvo a <code>NULL</code> e verifica sempre antes de desreferenciar.</li>
        </ul>`},
      {type:"code", title:"ponteiros.c", code:`#include <stdio.h>

void trocar(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int main(void) {
    int x = 10, y = 25;
    trocar(&x, &y);
    printf("x=%d, y=%d\\n", x, y); // x=25, y=10
    return 0;
}`},
      {type:"callout", tone:"warn", html:"Desreferenciar um ponteiro <code>NULL</code> ou não inicializado provoca <strong>Segmentation Fault</strong>. Confirma sempre de onde vem o endereço."},
      {type:"exercise", id:"ex-c-ponteiros", prompt:"Implementa void trocar(int *a, int *b) que troca os valores apontados por a e b.", starter:`void trocar(int *a, int *b) {
    // usa uma variável temporária
}`, checks:[
        {re:"void\\s+trocar\\s*\\(\\s*int\\s*\\*\\s*a\\s*,\\s*int\\s*\\*\\s*b\\s*\\)", msg:"Assinatura: void trocar(int *a, int *b)."},
        {re:"\\*a", msg:"Acede ao valor apontado por a com *a."},
        {re:"\\*b", msg:"Acede ao valor apontado por b com *b."}
      ], hint:"int tmp = *a; *a = *b; *b = tmp;", solution:`void trocar(int *a, int *b) {
    // Guarda temporariamente o valor apontado por a
    int tmp = *a;
    *a = *b;
    *b = tmp;
}`}
    ],
    quiz: {
      q: "Se int x = 5; int *p = &x;, o que altera o valor de x para 12?",
      options: ["*p = 12;", "p = 12;", "&p = 12;", "x = &p;"],
      answer: 0,
      explain: "*p acede ao conteúdo no endereço apontado por p, modificando diretamente x."
    }
  },
  {
    id: "c-memoria",
    module: "Memória",
    title: "Memória dinâmica: malloc e free",
    level: "avançado",
    minutes: 40,
    exam: true,
    summary: "Heap vs stack, malloc, calloc, realloc, verificação de NULL e prevenção de memory leaks.",
    body: [
      {type:"text", html:`
        <p>Quando o tamanho dos dados só é conhecido em tempo de execução, alocamos memória na <strong>heap</strong> usando funções de <code>&lt;stdlib.h&gt;</code> — e somos responsáveis por libertá-la.</p>
        <ul>
          <li><code>int *v = malloc(n * sizeof(int));</code> aloca <code>n</code> inteiros (conteúdo não inicializado).</li>
          <li><code>calloc(n, sizeof(int))</code> aloca e inicializa tudo a zeros.</li>
          <li>Testa sempre <code>if (v == NULL)</code> logo após alocar.</li>
          <li>Por cada <code>malloc</code>/<code>calloc</code>, tem de existir exatamente um <code>free(v);</code> (depois faz <code>v = NULL;</code>).</li>
        </ul>`},
      {type:"code", title:"memoria.c", code:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 5;
    int *v = malloc(n * sizeof(int));
    if (v == NULL) {
        return 1;
    }

    for (int i = 0; i < n; i++) {
        v[i] = (i + 1) * 10;
    }

    printf("Último: %d\\n", v[n - 1]);
    free(v);
    v = NULL;
    return 0;
}`},
      {type:"table", rows:[
        ["Stack", "Memória automática de variáveis locais; rápida mas limitada."],
        ["Heap", "Memória dinâmica gerida manualmente com malloc/free."],
        ["Memory leak", "Alocar memória e perder a referência sem chamar free."],
        ["Dangling pointer", "Ponteiro que continua a apontar para memória já libertada."],
        ["valgrind", "Ferramenta essencial em Linux para detetar leaks e acessos inválidos."]
      ]},
      {type:"exercise", id:"ex-c-memoria", prompt:"Aloca dinamicamente um array de n inteiros com malloc, verifica se é NULL e liberta-o no fim com free.", starter:`#include <stdlib.h>

int *criar_array(int n) {
    int *v = NULL;
    // aloca e testa NULL
    return v;
}`, checks:[
        {re:"malloc\\s*\\(", msg:"Usa malloc(...) para alocar memória."},
        {re:"sizeof\\s*\\(", msg:"Calcula os bytes com sizeof(...)."},
        {re:"==\\s*NULL|!\\s*v", msg:"Verifica se a alocação devolveu NULL."}
      ], hint:"int *v = malloc(n * sizeof(int)); if (v == NULL) return NULL;", solution:`#include <stdlib.h>

int *criar_array(int n) {
    // Aloca n inteiros na heap
    int *v = malloc(n * sizeof(int));
    if (v == NULL) {
        return NULL; // Falha de alocação
    }
    // Quem chama criar_array deve chamar free(v) quando terminar
    return v;
}`}
    ],
    quiz: {
      q: "Qual é a diferença principal entre malloc e calloc?",
      options: ["calloc inicializa todos os bytes alocados a zero; malloc deixa lixo de memória.", "malloc não precisa de free.", "calloc só funciona para strings.", "malloc aloca na stack."],
      answer: 0,
      explain: "calloc(n, tamanho) inicializa a memória a zero, enquanto malloc(bytes) não inicializa."
    }
  },
  {
    id: "c-structs",
    module: "Estruturas",
    title: "Structs, typedef e operador ->",
    level: "médio",
    minutes: 32,
    exam: true,
    summary: "Agrupar campos em registos, typedef struct, acesso por . e por ponteiro (->).",
    body: [
      {type:"text", html:`
        <p>Em C não existem classes; agrupamos dados relacionados com <code>struct</code>. Com <code>typedef</code>, evitamos escrever <code>struct</code> em todo o lado.</p>
        <ul>
          <li>Acesso direto numa variável struct: <code>a.media</code>.</li>
          <li>Acesso através de ponteiro para struct: <code>p-&gt;media</code> (equivalente a <code>(*p).media</code>).</li>
          <li>Passar ponteiro <code>const Aluno *a</code> evita copiar a estrutura inteira em memória.</li>
        </ul>`},
      {type:"code", title:"structs.c", code:`#include <stdio.h>

typedef struct {
    char nome[50];
    double media;
} Aluno;

int aprovado(const Aluno *a) {
    return a->media >= 9.5;
}

int main(void) {
    Aluno a1 = {"Rita", 15.2};
    printf("%s aprovado? %d\\n", a1.nome, aprovado(&a1));
    return 0;
}`},
      {type:"exercise", id:"ex-c-structs", prompt:"Cria uma função int aprovado(const Aluno *a) que devolve 1 se a->media >= 9.5 e 0 caso contrário.", starter:`typedef struct {
    char nome[50];
    double media;
} Aluno;

int aprovado(const Aluno *a) {
    // usa a->media
}`, checks:[
        {re:"int\\s+aprovado\\s*\\(\\s*const\\s+Aluno\\s*\\*\\s*a\\s*\\)", msg:"Mantém a assinatura int aprovado(const Aluno *a)."},
        {re:"a->media", msg:"Acede à média através do operador ->."},
        {re:">=\\s*9\\.5", msg:"Compara com 9.5."},
        {re:"return", msg:"Devolve o resultado com return."}
      ], hint:"return a->media >= 9.5;", solution:`typedef struct {
    char nome[50];
    double media;
} Aluno;

int aprovado(const Aluno *a) {
    // Usa -> porque 'a' é um ponteiro para struct
    return a->media >= 9.5;
}`}
    ],
    quiz: {
      q: "Se p é um ponteiro para uma struct Aluno, como acedes ao campo media?",
      options: ["p->media", "p.media", "*p.media", "&p->media"],
      answer: 0,
      explain: "O operador seta (->) desreferencia o ponteiro e acede ao campo, equivalendo a (*p).media."
    }
  },
  {
    id: "c-listas-ligadas",
    module: "Estruturas",
    title: "Listas Ligadas Dinâmicas",
    level: "avançado",
    minutes: 40,
    exam: true,
    summary: "struct No autorreferenciada, criação com malloc, inserção à cabeça, percurso até NULL e libertação sem use-after-free.",
    body: [
      {type:"text", html:`
        <p>As <strong>listas ligadas</strong> são o tópico-estrela dos exames universitários de C. Em vez de um bloco contíguo como um array, cada nó é alocado dinamicamente com <code>malloc</code> e guarda um ponteiro <code>prox</code> para o nó seguinte (ou <code>NULL</code> no fim).</p>
        <ul>
          <li>Na definição autorreferenciada, tens de dar nome à <code>struct</code> (<code>typedef struct No { int valor; struct No *prox; } No;</code>) porque o alias <code>No</code> só existe no final da declaração.</li>
          <li><strong>Inserção à cabeça (O(1)):</strong> crias o novo nó, apontas <code>novo-&gt;prox = cabeca;</code> e devolves <code>novo</code> como nova cabeça.</li>
          <li><strong>Libertação segura:</strong> nunca faças <code>free(atual); atual = atual-&gt;prox;</code>! Guarda sempre <code>No *seguinte = atual-&gt;prox;</code> <em>antes</em> de chamar <code>free(atual)</code>.</li>
        </ul>`},
      {type:"callout", tone:"warn", html:"<strong>Erro fatal em exame (use-after-free):</strong> aceder a <code>atual-&gt;prox</code> depois de <code>free(atual)</code> lê memória já libertada. Guarda sempre o ponteiro seguinte numa variável temporária antes do <code>free</code>!"},
      {type:"code", title:"lista_ligada.c", code:`#include <stdio.h>
#include <stdlib.h>

typedef struct No {
    int valor;
    struct No *prox;
} No;

No *inserir_cabeca(No *cabeca, int valor) {
    No *novo = malloc(sizeof(No));
    if (novo == NULL) return cabeca;
    novo->valor = valor;
    novo->prox = cabeca;
    return novo;
}

void imprimir(const No *cabeca) {
    const No *atual = cabeca;
    while (atual != NULL) {
        printf("%d -> ", atual->valor);
        atual = atual->prox;
    }
    printf("NULL\\n");
}

void libertar_lista(No *cabeca) {
    No *atual = cabeca;
    while (atual != NULL) {
        No *seguinte = atual->prox; // guarda ANTES de free!
        free(atual);
        atual = seguinte;
    }
}`},
      {type:"table", rows:[
        ["struct No *prox;", "Ponteiro para o nó seguinte (NULL indica o fim da lista)."],
        ["Inserção à cabeça", "novo->prox = cabeca; return novo; (tempo constante O(1))."],
        ["Percurso", "while (atual != NULL) { ... atual = atual->prox; }"],
        ["Libertação segura", "Guarda seguinte = atual->prox, depois free(atual), depois atual = seguinte."]
      ]},
      {type:"exercise", id:"ex-c-lista", prompt:"Implementa void libertar_lista(No *cabeca) percorrendo a lista e libertando cada nó sem use-after-free.", starter:`#include <stdlib.h>

typedef struct No {
    int valor;
    struct No *prox;
} No;

void libertar_lista(No *cabeca) {
    // percorre e liberta sem aceder a memória libertada
}`, checks:[
        {re:"while\\s*\\(\\s*\\w+\\s*!=\\s*NULL\\s*\\)", msg:"Percorre a lista com while (atual != NULL)."},
        {re:"->\\s*prox", msg:"Guarda o ponteiro atual->prox antes de libertar."},
        {re:"free\\s*\\(", msg:"Liberta cada nó com free(...)."}
      ], hint:"No *atual = cabeca; while (atual != NULL) { No *prox = atual->prox; free(atual); atual = prox; }", solution:`#include <stdlib.h>

typedef struct No {
    int valor;
    struct No *prox;
} No;

void libertar_lista(No *cabeca) {
    No *atual = cabeca;
    while (atual != NULL) {
        No *seguinte = atual->prox; // guarda antes do free
        free(atual);
        atual = seguinte;
    }
}`}
    ],
    quiz: {
      q: "Porque está errado fazer free(atual); atual = atual->prox; ao libertar uma lista ligada?",
      options: [
        "Porque acede a atual->prox depois de a memória de atual já ter sido libertada (use-after-free).",
        "Porque free() não funciona com structs.",
        "Porque atual->prox fica automaticamente igual a NULL.",
        "Porque falta usar &atual no free()."
      ],
      answer: 0,
      explain: "Após free(atual), o bloco pertence novamente ao gestor de memória; ler atual->prox é comportamento indefinido."
    }
  },
  {
    id: "c-ficheiros",
    module: "Robustez",
    title: "Ficheiros e leitura segura",
    level: "médio",
    minutes: 30,
    exam: true,
    summary: "FILE *, fopen, fclose, fgets, fprintf e verificação obrigatória de NULL.",
    body: [
      {type:"text", html:`
        <p>A manipulação de ficheiros em C usa um ponteiro <code>FILE *</code> de <code>&lt;stdio.h&gt;</code>. Tal como no <code>malloc</code>, tens sempre de validar se <code>fopen</code> devolveu <code>NULL</code> e fechar com <code>fclose</code>.</p>
        <ul>
          <li><code>FILE *fp = fopen("dados.txt", "r");</code></li>
          <li><code>if (fp == NULL) { perror("Erro"); return 1; }</code></li>
          <li>Para ler linhas de texto com segurança, prefere <code>fgets(buf, sizeof(buf), fp)</code> — nunca uses <code>gets()</code>!</li>
          <li>Fecha sempre o ficheiro com <code>fclose(fp);</code>.</li>
        </ul>`},
      {type:"code", title:"ficheiros.c", code:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("notas.txt", "r");
    if (fp == NULL) {
        printf("Não foi possível abrir o ficheiro.\\n");
        return 1;
    }

    char linha[128];
    while (fgets(linha, sizeof(linha), fp) != NULL) {
        printf("%s", linha);
    }

    fclose(fp);
    return 0;
}`},
      {type:"exercise", id:"ex-c-ficheiros", prompt:"Abre um ficheiro \"saida.txt\" em modo \"w\", testa se fp == NULL, escreve com fprintf e fecha com fclose.", starter:`#include <stdio.h>

int main(void) {
    FILE *fp = NULL;
    // abre, verifica NULL, escreve e fecha
    return 0;
}`, checks:[
        {re:"fopen\\s*\\(", msg:"Abre o ficheiro com fopen(...)."},
        {re:"==\\s*NULL|!\\s*fp", msg:"Verifica se fp é NULL."},
        {re:"fprintf\\s*\\(", msg:"Escreve no ficheiro com fprintf."},
        {re:"fclose\\s*\\(\\s*fp\\s*\\)", msg:"Fecha o ficheiro com fclose(fp)."}
      ], hint:"fp = fopen(\"saida.txt\", \"w\"); if (fp == NULL) return 1; fprintf(fp, \"OK\\n\"); fclose(fp);", solution:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("saida.txt", "w");
    if (fp == NULL) {
        return 1; // Erro ao abrir o ficheiro
    }

    fprintf(fp, "Registo guardado com sucesso.\\n");
    fclose(fp);
    return 0;
}`}
    ],
    quiz: {
      q: "Porque se deve preferir fgets em vez de gets para ler texto em C?",
      options: ["Porque fgets limita o número máximo de carateres lidos, evitando buffer overflow.", "Porque fgets não precisa de stdio.h.", "Porque gets só lê números.", "Porque fgets fecha o ficheiro sozinho."],
      answer: 0,
      explain: "gets não verifica o tamanho do buffer e foi removida do padrão C11 por ser insegura."
    }
  },
  {
    id: "c-modular-debug",
    module: "Qualidade",
    title: "Ficheiros .h/.c, Include Guards e Debug",
    level: "médio",
    minutes: 28,
    exam: false,
    summary: "Separar protótipos (.h) e implementação (.c), #ifndef/#define/#endif, compilação multi-ficheiro, gdb e valgrind.",
    body: [
      {type:"text", html:`
        <p>Em projetos reais em C, não escreves tudo num único <code>main.c</code>. Separas a interface (protótipos e <code>typedef struct</code>) num ficheiro de cabeçalho <code>.h</code> e a implementação das funções num ficheiro <code>.c</code> correspondente.</p>
        <ul>
          <li><strong>Include Guards:</strong> envolver o <code>.h</code> com <code>#ifndef</code>, <code>#define</code> e <code>#endif</code> evita erros de redefinição se o cabeçalho for incluído várias vezes.</li>
          <li><strong>Compilação multi-ficheiro:</strong> passa todos os <code>.c</code> ao <code>gcc</code> (nunca compiles <code>.h</code> diretamente) e adiciona <code>-g</code> para gerar símbolos de debug.</li>
          <li><strong><code>gdb</code> e <code>valgrind</code>:</strong> o <code>gdb</code> permite inspecionar a linha exata de um <em>Segmentation Fault</em> (comando <code>bt</code> — backtrace); o <code>valgrind --leak-check=full ./prog</code> deteta memory leaks e leituras inválidas.</li>
        </ul>`},
      {type:"callout", tone:"good", html:"<strong>Comando de ouro para debug em Linux/WSL:</strong> compila com <code>gcc -Wall -Wextra -std=c11 -g main.c aluno.c -o app</code> e corre <code>valgrind --leak-check=full ./app</code> para garantir 0 bytes perdidos e 0 acessos inválidos."},
      {type:"code", title:"aluno.h (com include guard)", code:`#ifndef ALUNO_H
#define ALUNO_H

typedef struct {
    char nome[50];
    double media;
} Aluno;

int aluno_aprovado(const Aluno *a);

#endif

/* Compilar ambos os .c:
   gcc -Wall -Wextra -std=c11 -g main.c aluno.c -o programa
   Analisar memória:
   valgrind --leak-check=full ./programa
*/`},
      {type:"table", rows:[
        ["Ficheiro .h", "Contém typedefs, constantes e protótipos de funções (a interface pública)."],
        ["Ficheiro .c", "Contém o corpo/implementação das funções e faz #include \"modulo.h\"."],
        ["#ifndef / #define / #endif", "Include guard que impede inclusões duplicadas do mesmo .h."],
        ["gcc -g", "Inclui informação de linhas/variáveis para usar no debugger gdb."],
        ["valgrind --leak-check=full", "Deteta memory leaks, use-after-free e acessos fora de limites."]
      ]},
      {type:"exercise", id:"ex-c-header", prompt:"Escreve um ficheiro de cabeçalho math_utils.h com include guard MATH_UTILS_H contendo o protótipo double media(double a, double b);.", starter:`// Adiciona #ifndef, #define, o protótipo e #endif
`, checks:[
        {re:"#ifndef\\s+MATH_UTILS_H", msg:"Abre o include guard com #ifndef MATH_UTILS_H."},
        {re:"#define\\s+MATH_UTILS_H", msg:"Define a macro #define MATH_UTILS_H."},
        {re:"double\\s+media\\s*\\(\\s*double\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*\\)\\s*;", msg:"Declara o protótipo double media(double a, double b);."},
        {re:"#endif", msg:"Fecha o include guard com #endif."}
      ], hint:"#ifndef MATH_UTILS_H\n#define MATH_UTILS_H\ndouble media(double a, double b);\n#endif", solution:`#ifndef MATH_UTILS_H
#define MATH_UTILS_H

double media(double a, double b);

#endif`}
    ],
    quiz: {
      q: "Para que servem os include guards (#ifndef / #define / #endif) num ficheiro .h?",
      options: [
        "Impedem que o conteúdo do cabeçalho seja incluído várias vezes na mesma unidade de compilação.",
        "Libertam automaticamente memória alocada com malloc.",
        "Impedem que outras funções chamem o main.",
        "Substituem a necessidade de compilar os ficheiros .c."
      ],
      answer: 0,
      explain: "Se dois ficheiros incluírem o mesmo .h, o include guard garante que tipos e structs não são redefinidos."
    }
  },
  {
    id: "c-exame",
    module: "Preparação",
    title: "Treino de exame e erros clássicos em C",
    level: "avançado",
    minutes: 45,
    exam: true,
    summary: "Checklist para provas em papel: ponteiros, memória, terminador nulo e structs.",
    body: [
      {type:"text", html:`
        <p>Em exames de C, pequenos descuidos custam muitos pontos. Antes de entregar, percorre sempre estas verificações mentais:</p>
        <ol>
          <li><strong>Inicialização:</strong> todos os acumuladores (<code>int soma = 0;</code>) e ponteiros estão inicializados?</li>
          <li><strong>Limites de array:</strong> os índices vão de <code>0</code> a <code>n - 1</code> (nunca <code>&lt;= n</code>)?</li>
          <li><strong>Strings:</strong> deixaste espaço para <code>'\\0'</code> e usaste <code>strcmp(a, b) == 0</code>?</li>
          <li><strong>Memória e ficheiros:</strong> verificaste <code>== NULL</code> e chamaste <code>free</code> / <code>fclose</code>?</li>
          <li><strong>Scanf:</strong> colocaste <code>&amp;</code> em inteiros/doubles e <code>%lf</code> para <code>double</code>?</li>
        </ol>`},
      {type:"callout", tone:"good", html:"Dica de prova: desenha caixas com endereços e setas para simular ponteiros e structs em papel — elimina 90% dos erros de <code>*</code>, <code>&amp;</code> e <code>-&gt;</code>."},
      {type:"code", title:"exame_c.c", code:`#include <stdio.h>

typedef struct {
    char nome[40];
    double media;
} Aluno;

int contar_aprovados(const Aluno v[], int n) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        if (v[i].media >= 9.5) {
            total++;
        }
    }
    return total;
}`},
      {type:"exercise", id:"ex-c-exame", prompt:"Implementa contar_aprovados(const Aluno v[], int n) que devolve quantos alunos têm media >= 9.5.", starter:`typedef struct {
    double media;
} Aluno;

int contar_aprovados(const Aluno v[], int n) {
    // completa aqui
}`, checks:[
        {re:"int\\s+contar_aprovados\\s*\\(", msg:"Define int contar_aprovados(...)."},
        {re:"int\\s+\\w+\\s*=\\s*0", msg:"Inicializa um contador a 0."},
        {re:"for\\s*\\(", msg:"Percorre o array com for."},
        {re:"\\.media\\s*>=\\s*9\\.5", msg:"Testa se v[i].media >= 9.5."},
        {re:"return", msg:"Devolve o contador."}
      ], hint:"int total = 0; for (int i = 0; i < n; i++) { if (v[i].media >= 9.5) total++; } return total;", solution:`typedef struct {
    double media;
} Aluno;

int contar_aprovados(const Aluno v[], int n) {
    int total = 0;
    // Percorre todos os elementos do array de structs
    for (int i = 0; i < n; i++) {
        if (v[i].media >= 9.5) {
            total++;
        }
    }
    return total;
}`}
    ],
    quiz: {
      q: "O que pode causar um memory leak em C?",
      options: ["Alocar memória com malloc e não chamar free antes de perder o ponteiro.", "Usar variáveis locais dentro de um ciclo for.", "Declarar um ponteiro como NULL.", "Usar const num parâmetro de função."],
      answer: 0,
      explain: "Toda a memória alocada na heap com malloc/calloc/realloc deve ser libertada com free."
    }
  }
];

const cChecklist = [
  "Sei compilar com gcc -Wall -Wextra -std=c11 -g e corrigir avisos.",
  "Domino tipos primitivos, sizeof e especificadores de printf/scanf (%d, %lf, %s, %zu).",
  "Sei usar & corretamente no scanf e evitar = dentro de condições if.",
  "Consigo declarar protótipos de funções e perceber passagem por valor.",
  "Sei passar arrays/matrizes (int m[][COLS]), aritmética de ponteiros e strings com '\\0'.",
  "Consigo escrever funções recursivas com caso base e ler argc/argv.",
  "Domino ponteiros (&, *, NULL) e sei alterar variáveis através de funções.",
  "Consigo alocar memória dinâmica (malloc/calloc), testar NULL e libertar com free.",
  "Sei criar typedef struct e distinguir acesso com . e operador seta (->).",
  "Domino listas ligadas dinâmicas (inserção, percurso e free sem use-after-free).",
  "Consigo ler/escrever ficheiros com fopen, fgets, fprintf e organizar projetos .h/.c.",
  "Sei usar gdb/valgrind e simular ponteiros em papel sem acessos fora de limites."
];

const cFlashcards = [
  ["Porque precisa scanf de & nas variáveis int/double?", "Porque scanf precisa do endereço em memória para poder gravar o valor lido."],
  ["Como terminam todas as strings em C?", "Com o caráter nulo '\\0'."],
  ["Como comparar duas strings em C?", "Com strcmp(a, b) == 0 (nunca com a == b)."],
  ["O que faz o operador * num ponteiro?", "Desreferencia o ponteiro, acedendo ao valor guardado nesse endereço."],
  ["Qual a diferença entre . e -> em structs?", ". acede a campos numa struct direta; -> acede através de um ponteiro para struct."],
  ["O que deves fazer sempre logo após malloc ou fopen?", "Verificar se o resultado é == NULL antes de usar o ponteiro."],
  ["O que é um memory leak?", "Memória alocada na heap com malloc/calloc que nunca é libertada com free."],
  ["Porque não se deve usar gets()?", "Porque não limita o tamanho da entrada e provoca buffer overflow."],
  ["A que equivale *(p + i) em C?", "Equivale exatamente a p[i] (aritmética de ponteiros escalada pelo sizeof do tipo)."],
  ["O que são argc e argv em main(int argc, char *argv[])?", "argc é o número de argumentos da linha de comandos e argv é o array de strings (argv[0] é o programa)."],
  ["Porque é que int m[][COLS] exige indicar o número de colunas?", "Para o compilador conseguir calcular o deslocamento em bytes entre linhas consecutivas."],
  ["Qual o perigo de free(atual); atual = atual->prox; numa lista ligada?", "Use-after-free: acede a memória já libertada; guarda sempre seguinte = atual->prox antes do free."],
  ["Para que servem #ifndef / #define / #endif num .h?", "Include guards que impedem erros de redefinição quando um .h é incluído várias vezes."],
  ["Para que serve a flag -g no gcc?", "Inclui símbolos de debug para inspecionar o programa com gdb e obter linhas exatas no valgrind."],
  ["Qual a ferramenta usada em Linux para detetar memory leaks em C?", "Valgrind (ex.: valgrind --leak-check=full ./programa)."]
];

const cExamBank = [
  {
    q: "Qual é o bug crítico neste código C?",
    code: `int n;\nscanf("%d", n);\nprintf("%d\\n", n);`,
    options: ["Falta o operador & em &n no scanf, causando comportamento indefinido / Segmentation Fault.", "printf precisa de &n.", "Falta incluir <stdlib.h>.", "%d não funciona para int."],
    answer: 0,
    explain: "scanf precisa do endereço da variável (&n) para gravar o valor lido em memória.",
    lessonId: "c-tipos"
  },
  {
    q: "Qual é o output deste código com sizeof e strlen?",
    code: `char s[] = "abc";\nprintf("%zu %zu\\n", strlen(s), sizeof(s));`,
    options: ["3 4", "3 3", "4 4", "4 3"],
    answer: 0,
    explain: "strlen conta apenas os 3 carateres úteis; sizeof inclui também o terminador nulo '\\0', dando 4 bytes.",
    lessonId: "c-arrays-strings"
  },
  {
    q: "O que imprime este código com ponteiros?",
    code: `int x = 10;\nint *p = &x;\n*p += 5;\nprintf("%d\\n", x);`,
    options: ["15", "10", "5", "Endereço de x"],
    answer: 0,
    explain: "*p acede diretamente ao conteúdo de x, somando 5 ao valor original (10 -> 15).",
    lessonId: "c-ponteiros"
  },
  {
    q: "Qual é a armadilha nesta condição if?",
    code: `int x = 0;\nif (x = 3) {\n    printf("Sim\\n");\n}`,
    options: ["Atribui 3 a x em vez de comparar (==) e imprime Sim.", "Não imprime nada porque x começa a 0.", "Erro de sintaxe obrigatório.", "Imprime 3."],
    answer: 0,
    explain: "Em C, x = 3 é uma atribuição cujo valor é 3 (diferente de 0 = verdadeiro), entrando sempre no if.",
    lessonId: "c-controlo"
  },
  {
    q: "Quantos carateres úteis cabem no máximo em char nome[8];?",
    code: `char nome[8];`,
    options: ["7 carateres + '\\0'", "8 carateres + '\\0'", "9 carateres", "Depende do compilador"],
    answer: 0,
    explain: "Uma string em C precisa sempre de 1 byte reservado para o terminador '\\0', logo sobram 7 carateres.",
    lessonId: "c-arrays-strings"
  },
  {
    q: "O que acontece se desreferenciares um ponteiro NULL?",
    code: `int *p = NULL;\nprintf("%d\\n", *p);`,
    options: ["Comportamento indefinido / Segmentation Fault.", "Imprime 0.", "Imprime NULL.", "O compilador corrige automaticamente."],
    answer: 0,
    explain: "NULL não aponta para nenhuma posição válida de memória; desreferenciá-lo provoca falha de segmentação.",
    lessonId: "c-ponteiros"
  },
  {
    q: "Qual é o problema deste código com memória dinâmica?",
    code: `void f(void) {\n    int *v = malloc(10 * sizeof(int));\n    if (v != NULL) v[0] = 42;\n}`,
    options: ["Memory leak: falta chamar free(v) antes da função terminar.", "malloc não aceita multiplicação.", "v[0] é inválido para ponteiros.", "v devia ser passado com &v."],
    answer: 0,
    explain: "Ao sair de f(), o ponteiro local v desaparece mas a memória na heap nunca foi libertada com free(v).",
    lessonId: "c-memoria"
  },
  {
    q: "O que imprime este código sobre passagem por valor?",
    code: `void inc(int x) { x++; }\nint main(void) {\n    int a = 7;\n    inc(a);\n    printf("%d\\n", a);\n}`,
    options: ["7", "8", "0", "Erro de compilação"],
    answer: 0,
    explain: "C passa argumentos por valor (cópia). Para alterar 'a' seria necessário passar &a e usar int *x.",
    lessonId: "c-funcoes"
  },
  {
    q: "Como aceder corretamente ao campo nota através do ponteiro p?",
    code: `typedef struct { double nota; } Exame;\nExame e = {16.5};\nExame *p = &e;`,
    options: ["p->nota (ou (*p).nota)", "p.nota", "*p.nota", "&p.nota"],
    answer: 0,
    explain: "Quando temos um ponteiro para struct, usa-se o operador seta p->nota (equivalente a (*p).nota).",
    lessonId: "c-structs"
  },
  {
    q: "Qual é o resultado impresso por esta divisão em C?",
    code: `double r = 5 / 2;\nprintf("%.1f\\n", r);`,
    options: ["2.0", "2.5", "2", "Erro de tipo"],
    answer: 0,
    explain: "5 e 2 são inteiros, pelo que 5 / 2 calcula 2 antes de converter para double (2.0). Usa 5.0 / 2.",
    lessonId: "c-tipos"
  },
  {
    q: "Qual é o output deste código com aritmética de ponteiros?",
    code: `int v[] = {4, 8, 12, 16};\nint *p = v;\nprintf("%d\\n", *(p + 2));`,
    options: ["12", "6", "8", "16"],
    answer: 0,
    explain: "*(p + 2) acede ao elemento de índice 2 do array v, que é 12.",
    lessonId: "c-matrizes-recursao"
  },
  {
    q: "Se executares ./app dados.txt 10 no terminal, quanto vale argc?",
    code: `int main(int argc, char *argv[])`,
    options: ["3", "2", "1", "4"],
    answer: 0,
    explain: "argv[0] é \"./app\", argv[1] é \"dados.txt\" e argv[2] é \"10\", logo argc vale 3.",
    lessonId: "c-matrizes-recursao"
  },
  {
    q: "Qual é a forma correta de inserir um novo nó à cabeça de uma lista ligada?",
    code: `No *novo = malloc(sizeof(No));\nnovo->valor = 42;`,
    options: ["novo->prox = cabeca; cabeca = novo;", "cabeca = novo; novo->prox = cabeca;", "cabeca->prox = novo;", "free(cabeca); cabeca = novo;"],
    answer: 0,
    explain: "Primeiro liga-se novo->prox à antiga cabeça para não perder a lista, e só depois se atualiza cabeca = novo.",
    lessonId: "c-listas-ligadas"
  },
  {
    q: "Qual é o erro grave neste ciclo de libertação de lista ligada?",
    code: `while (atual != NULL) {\n    free(atual);\n    atual = atual->prox;\n}`,
    options: ["Use-after-free: lê atual->prox depois de libertar atual.", "Ciclo infinito garantido.", "Falta converter atual para void *.", "Devia usar delete em vez de free."],
    answer: 0,
    explain: "Tens de guardar No *seg = atual->prox; antes de chamar free(atual).",
    lessonId: "c-listas-ligadas"
  },
  {
    q: "O que imprime esta função recursiva em C?",
    code: `int pot2(int n) {\n    if (n == 0) return 1;\n    return 2 * pot2(n - 1);\n}\nprintf("%d\\n", pot2(3));`,
    options: ["8", "6", "4", "9"],
    answer: 0,
    explain: "pot2(3) = 2 * 2 * 2 * 1 = 8.",
    lessonId: "c-matrizes-recursao"
  },
  {
    q: "Porque falha comparar duas strings C com if (a == b)?",
    code: `char a[] = "C";\nchar b[] = "C";\nif (a == b) printf("Iguais");`,
    options: ["Porque compara os endereços de memória dos dois arrays e não o seu conteúdo.", "Porque C não permite == em if.", "Porque falta o terminador '\\0'.", "Porque a e b precisam de ser const."],
    answer: 0,
    explain: "Em C, nomes de arrays decaem para ponteiros; compara sempre strings com strcmp(a, b) == 0.",
    lessonId: "c-arrays-strings"
  },
  {
    q: "O que faz o comando valgrind --leak-check=full ./prog?",
    code: `gcc -Wall -Wextra -g prog.c -o prog\nvalgrind --leak-check=full ./prog`,
    options: ["Deteta fugas de memória (memory leaks) e acessos inválidos em execução.", "Compila automaticamente ficheiros .h.", "Otimiza o binário para correr mais depressa.", "Formata o código C automaticamente."],
    answer: 0,
    explain: "Valgrind instrumenta o executável para reportar blocos malloc sem free e leituras/escritas fora de limites.",
    lessonId: "c-modular-debug"
  },
  {
    q: "Qual é o especificador correto em scanf para ler um double?",
    code: `double preco;\nscanf("...", &preco);`,
    options: ["%lf", "%f", "%d", "%ld"],
    answer: 0,
    explain: "Em scanf, %f lê float e %lf lê double (diferente de printf onde %f imprime ambos).",
    lessonId: "c-tipos"
  }
];
