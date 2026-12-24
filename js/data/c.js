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
      ], hint:"Dentro do main escreve printf(\"Olá!\\n\");"}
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
      ], hint:"double media = (nota1 + nota2) / 2.0; printf(\"%.2f\\n\", media);"}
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
      ], hint:"for (int i = 1; i <= 100; i++) { if (i % 2 == 0) soma += i; }"}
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
      ], hint:"return (a > b) ? a : b;"}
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
      ], hint:"for (int i = 1; i < n; i++) { if (v[i] > m) m = v[i]; }"}
    ],
    quiz: {
      q: "O que devolve strcmp(\"abc\", \"abc\") em C?",
      options: ["0", "1", "true", "3"],
      answer: 0,
      explain: "strcmp devolve 0 quando as duas strings têm conteúdo idêntico."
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
      ], hint:"int tmp = *a; *a = *b; *b = tmp;"}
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
      ], hint:"int *v = malloc(n * sizeof(int)); if (v == NULL) return NULL;"}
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
      ], hint:"return a->media >= 9.5;"}
    ],
    quiz: {
      q: "Se p é um ponteiro para uma struct Aluno, como acedes ao campo media?",
      options: ["p->media", "p.media", "*p.media", "&p->media"],
      answer: 0,
      explain: "O operador seta (->) desreferencia o ponteiro e acede ao campo, equivalendo a (*p).media."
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
      ], hint:"fp = fopen(\"saida.txt\", \"w\"); if (fp == NULL) return 1; fprintf(fp, \"OK\\n\"); fclose(fp);"}
    ],
    quiz: {
      q: "Porque se deve preferir fgets em vez de gets para ler texto em C?",
      options: ["Porque fgets limita o número máximo de carateres lidos, evitando buffer overflow.", "Porque fgets não precisa de stdio.h.", "Porque gets só lê números.", "Porque fgets fecha o ficheiro sozinho."],
      answer: 0,
      explain: "gets não verifica o tamanho do buffer e foi removida do padrão C11 por ser insegura."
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
      ], hint:"int total = 0; for (int i = 0; i < n; i++) { if (v[i].media >= 9.5) total++; } return total;"}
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
  "Sei compilar com gcc -Wall -Wextra -std=c11 e corrigir avisos.",
  "Domino tipos primitivos, sizeof e especificadores de printf/scanf (%d, %lf, %s, %zu).",
  "Sei usar & corretamente no scanf e evitar = dentro de condições if.",
  "Consigo declarar protótipos de funções e perceber passagem por valor.",
  "Sei passar arrays com o respetivo tamanho e manipular strings com '\\0' e <string.h>.",
  "Domino ponteiros (&, *, NULL) e sei alterar variáveis através de funções.",
  "Consigo alocar memória dinâmica (malloc/calloc), testar NULL e libertar com free.",
  "Sei criar typedef struct e distinguir acesso com . e operador seta (->).",
  "Consigo ler/escrever ficheiros com fopen, fgets, fprintf e fechar com fclose.",
  "Consigo simular ponteiros e arrays em papel sem acessos fora de limites."
];

const cFlashcards = [
  ["Porque precisa scanf de & nas variáveis int/double?", "Porque scanf precisa do endereço em memória para poder gravar o valor lido."],
  ["Como terminam todas as strings em C?", "Com o caráter nulo '\\0'."],
  ["Como comparar duas strings em C?", "Com strcmp(a, b) == 0 (nunca com a == b)."],
  ["O que faz o operador * num ponteiro?", "Desreferencia o ponteiro, acedendo ao valor guardado nesse endereço."],
  ["Qual a diferença entre . e -> em structs?", ". acede a campos numa struct direta; -> acede através de um ponteiro para struct."],
  ["O que deves fazer sempre logo após malloc ou fopen?", "Verificar se o resultado é == NULL antes de usar o ponteiro."],
  ["O que é um memory leak?", "Memória alocada na heap com malloc/calloc que nunca é libertada com free."],
  ["Porque não se deve usar gets()?", "Porque não limita o tamanho da entrada e provoca buffer overflow."]
];
