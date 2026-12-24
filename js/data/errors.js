const commonErrors = {
  java: [
    {
      id: "java-err-npe",
      title: "NullPointerException",
      tag: "Runtime",
      cause: "Tentaste chamar um método ou aceder a um atributo numa variável de objeto que está a null (sem instância criada com new).",
      wrong: `String nome = null;
System.out.println(nome.length()); // NullPointerException!`,
      fixed: `String nome = null;
if (nome != null) {
    System.out.println(nome.length());
}`,
      lessonId: "testes-debug"
    },
    {
      id: "java-err-oob",
      title: "ArrayIndexOutOfBoundsException",
      tag: "Runtime",
      cause: "Acedeste a um índice negativo ou >= array.length. O erro mais comum é usar <= em vez de < no ciclo for.",
      wrong: `int[] notas = {12, 15, 18};
for (int i = 0; i <= notas.length; i++) {
    System.out.println(notas[i]); // falha em i == 3
}`,
      fixed: `int[] notas = {12, 15, 18};
for (int i = 0; i < notas.length; i++) {
    System.out.println(notas[i]);
}`,
      lessonId: "arrays-strings"
    },
    {
      id: "java-err-equals",
      title: "Comparar Strings com == em vez de .equals()",
      tag: "Lógica",
      cause: "Em Java, == compara se duas variáveis apontam para o mesmo objeto em memória, não se o texto dentro delas é igual.",
      wrong: `String a = new String("Java");
String b = new String("Java");
if (a == b) { // false!
    System.out.println("Iguais");
}`,
      fixed: `String a = new String("Java");
String b = new String("Java");
if (a.equals(b)) { // true
    System.out.println("Iguais");
}`,
      lessonId: "arrays-strings"
    },
    {
      id: "java-err-scanner",
      title: "nextLine() vazio logo após nextInt() / nextDouble()",
      tag: "I/O",
      cause: "nextInt() lê apenas os dígitos e deixa a quebra de linha '\\n' no buffer. O nextLine() imediato lê esse '\\n' e devolve \"\".",
      wrong: `int idade = sc.nextInt();
String nome = sc.nextLine(); // fica ""!`,
      fixed: `int idade = sc.nextInt();
sc.nextLine(); // consome o '\\n' pendente
String nome = sc.nextLine();`,
      lessonId: "scanner-io"
    },
    {
      id: "java-err-div",
      title: "Divisão inteira inesperada (5 / 2 == 2)",
      tag: "Lógica",
      cause: "Dividir dois inteiros (int / int) descarta sempre a parte decimal antes mesmo de guardar o resultado num double.",
      wrong: `int soma = 5, n = 2;
double media = soma / n; // dá 2.0, não 2.5!`,
      fixed: `int soma = 5, n = 2;
double media = (double) soma / n; // 2.5`,
      lessonId: "sintaxe"
    },
    {
      id: "java-err-symbol",
      title: "cannot find symbol / classe pública com nome errado",
      tag: "Compilação",
      cause: "Usaste uma variável/método mal escrito ou sem import, ou o ficheiro .java não tem exatamente o mesmo nome (incluindo maiúsculas) da public class.",
      wrong: `// Ficheiro chamado main.java (minúscula)
public class Main {
    public static void main(String[] args) {
        System.out.println(idade); // variável não declarada
    }
}`,
      fixed: `// Ficheiro chamado Main.java (igual à classe)
public class Main {
    public static void main(String[] args) {
        int idade = 20;
        System.out.println(idade);
    }
}`,
      lessonId: "sintaxe"
    },
    {
      id: "java-err-numberformat",
      title: "NumberFormatException",
      tag: "Runtime",
      cause: "Tentaste converter uma String que contém espaços, letras ou vírgula decimal usando Integer.parseInt() ou Double.parseDouble().",
      wrong: `String texto = " 15,5 ";
double valor = Double.parseDouble(texto); // lança NumberFormatException`,
      fixed: `String texto = " 15,5 ".trim().replace(",", ".");
try {
    double valor = Double.parseDouble(texto);
} catch (NumberFormatException e) {
    System.out.println("Número inválido");
}`,
      lessonId: "exceptions-files"
    },
    {
      id: "java-err-this",
      title: "Esquecer this. no construtor (shadowing)",
      tag: "POO",
      cause: "Quando o parâmetro tem o mesmo nome do atributo, escrever nome = nome atribui o parâmetro a si mesmo e deixa o atributo da classe a null ou 0.",
      wrong: `class Aluno {
    private String nome;
    public Aluno(String nome) {
        nome = nome; // atributo continua null!
    }
}`,
      fixed: `class Aluno {
    private String nome;
    public Aluno(String nome) {
        this.nome = nome; // atribui ao campo do objeto
    }
}`,
      lessonId: "poo"
    }
  ],
  python: [
    {
      id: "py-err-indent",
      title: "IndentationError: expected an indented block",
      tag: "Sintaxe",
      cause: "Em Python os blocos de código são definidos pela indentação. Ocorre quando falta recuar 4 espaços após ':', ou quando misturas Tabs e espaços.",
      wrong: `if nota >= 9.5:
print("Aprovado")  # IndentationError!`,
      fixed: `if nota >= 9.5:
    print("Aprovado")  # 4 espaços consistentes`,
      lessonId: "py-debug-erros"
    },
    {
      id: "py-err-index",
      title: "IndexError: list index out of range",
      tag: "Runtime",
      cause: "Acedeste a um índice que não existe na lista (ex.: lista[len(lista)] ou lista[0] numa lista vazia).",
      wrong: `nums = [10, 20, 30]
print(nums[3])  # só existem índices 0, 1 e 2`,
      fixed: `nums = [10, 20, 30]
if nums:
    print(nums[-1])  # último elemento seguro: 30`,
      lessonId: "py-colecoes"
    },
    {
      id: "py-err-key",
      title: "KeyError ao aceder a um dicionário",
      tag: "Runtime",
      cause: "Usaste d[chave] para uma chave que ainda não existe no dicionário.",
      wrong: `notas = {"Ana": 16}
print(notas["Rui"])  # KeyError: 'Rui'`,
      fixed: `notas = {"Ana": 16}
print(notas.get("Rui", 0))  # devolve 0 sem erro`,
      lessonId: "py-dicts-sets"
    },
    {
      id: "py-err-input-type",
      title: "TypeError com input() sem int() / float()",
      tag: "Tipos",
      cause: "input() devolve sempre texto (str). Tentar somar ou comparar com números gera TypeError (ou concatena texto inesperadamente).",
      wrong: `idade = input("Idade: ")
print(idade + 1)  # TypeError: can only concatenate str to str`,
      fixed: `idade = int(input("Idade: "))
print(idade + 1)`,
      lessonId: "py-sintaxe"
    },
    {
      id: "py-err-sort-none",
      title: "lista.sort() devolve None",
      tag: "Lógica",
      cause: "O método .sort() ordena a lista original no local e devolve None. Atribuir ordenada = nums.sort() apaga a referência da lista.",
      wrong: `nums = [3, 1, 2]
ordenada = nums.sort()
print(ordenada)  # None!`,
      fixed: `nums = [3, 1, 2]
ordenada = sorted(nums)  # devolve nova lista ordenada
print(ordenada)  # [1, 2, 3]`,
      lessonId: "py-colecoes"
    },
    {
      id: "py-err-ref-copy",
      title: "Cópia por referência (b = a)",
      tag: "Lógica",
      cause: "Escrever b = a faz ambas as variáveis apontarem para a mesma lista em memória; alterar b modifica também a.",
      wrong: `a = [1, 2, 3]
b = a
b.append(4)
print(a)  # [1, 2, 3, 4] (alterou a!)`,
      fixed: `a = [1, 2, 3]
b = a.copy()  # ou a[:]
b.append(4)
print(a)  # [1, 2, 3]`,
      lessonId: "py-colecoes"
    },
    {
      id: "py-err-zerodiv",
      title: "ZeroDivisionError com lista vazia",
      tag: "Runtime",
      cause: "Calcular médias dividindo por len(lista) sem verificar primeiro se a lista está vazia (len == 0).",
      wrong: `def media(notas):
    return sum(notas) / len(notas)  # falha se notas == []`,
      fixed: `def media(notas):
    if not notas:
        return 0.0
    return sum(notas) / len(notas)`,
      lessonId: "py-exame"
    },
    {
      id: "py-err-return-none",
      title: "Falta de return devolve None (ou UnboundLocalError)",
      tag: "Funções",
      cause: "Se uma função só usa print() em vez de return, quem a chama recebe None. Além disso, atribuir a uma variável global dentro da função cria uma local não inicializada.",
      wrong: `def dobro(x):
    print(x * 2)  # não tem return!

res = dobro(5)  # res fica None`,
      fixed: `def dobro(x):
    return x * 2

res = dobro(5)  # res == 10`,
      lessonId: "py-funcoes"
    }
  ],
  c: [
    {
      id: "c-err-scanf-amp",
      title: "Segmentation Fault por scanf sem &",
      tag: "Memória",
      cause: "Passaste o valor (lixo) da variável em vez do seu endereço (&x) ao scanf, tentando escrever num endereço inválido de memória.",
      wrong: `int idade;
scanf("%d", idade); // FALTA & -> Segmentation Fault!`,
      fixed: `int idade;
scanf("%d", &idade); // passa o endereço de idade`,
      lessonId: "c-tipos"
    },
    {
      id: "c-err-null-deref",
      title: "Segmentation Fault por ponteiro NULL",
      tag: "Memória",
      cause: "Desreferenciaste (*p ou p->campo) um ponteiro NULL (por exemplo, após malloc ou fopen falharem, ou ponteiro não inicializado).",
      wrong: `int *p = malloc(10 * sizeof(int));
p[0] = 5; // perigoso se malloc devolver NULL`,
      fixed: `int *p = malloc(10 * sizeof(int));
if (p == NULL) {
    return 1;
}
p[0] = 5;`,
      lessonId: "c-ponteiros"
    },
    {
      id: "c-err-buffer-null",
      title: "Buffer overflow / esquecer '\\0' em strings",
      tag: "Strings",
      cause: "Cada string C precisa de 1 byte extra para o terminador '\\0'. Copiar sem limite ou omitir espaço para '\\0' corrompe memória vizinha.",
      wrong: `char s[4];
strcpy(s, "Casa"); // precisa de 5 bytes ('C','a','s','a','\\0')!`,
      fixed: `char s[5]; // 4 letras + '\\0'
strncpy(s, "Casa", sizeof(s) - 1);
s[sizeof(s) - 1] = '\\0';`,
      lessonId: "c-arrays-strings"
    },
    {
      id: "c-err-strcmp",
      title: "Comparar strings com a == b em vez de strcmp",
      tag: "Lógica",
      cause: "Em C, a == b compara os endereços dos arrays de char, quase sempre dando falso mesmo quando o texto é idêntico.",
      wrong: `char a[] = "C";
char b[] = "C";
if (a == b) { // compara endereços -> falso!
    printf("Iguais\\n");
}`,
      fixed: `#include <string.h>
char a[] = "C";
char b[] = "C";
if (strcmp(a, b) == 0) { // compara conteúdo
    printf("Iguais\\n");
}`,
      lessonId: "c-arrays-strings"
    },
    {
      id: "c-err-assign-if",
      title: "if (x = 5) — atribuição em vez de comparação",
      tag: "Lógica",
      cause: "Um único = atribui 5 a x em vez de comparar com ==. Como 5 é diferente de zero, a condição é sempre verdadeira!",
      wrong: `int x = 0;
if (x = 5) { // atribui 5 e entra sempre!
    printf("Igual a 5\\n");
}`,
      fixed: `int x = 0;
if (x == 5) { // comparação correta
    printf("Igual a 5\\n");
}`,
      lessonId: "c-controlo"
    },
    {
      id: "c-err-leak",
      title: "Memory Leak (esquecer free)",
      tag: "Memória",
      cause: "Alocaste memória na heap com malloc/calloc e perdeste o ponteiro ao sair da função sem chamar free().",
      wrong: `void processar(void) {
    int *v = malloc(100 * sizeof(int));
    if (v == NULL) return;
    v[0] = 10;
    // memória perdida ao sair!
}`,
      fixed: `void processar(void) {
    int *v = malloc(100 * sizeof(int));
    if (v == NULL) return;
    v[0] = 10;
    free(v);
    v = NULL;
}`,
      lessonId: "c-memoria"
    },
    {
      id: "c-err-bounds",
      title: "Acesso fora de limites (i <= n)",
      tag: "Memória",
      cause: "C não verifica limites de arrays em execução. Escrever em v[n] corrompe variáveis vizinhas ou gera Segmentation Fault silencioso.",
      wrong: `int v[3] = {10, 20, 30};
for (int i = 0; i <= 3; i++) {
    printf("%d\\n", v[i]); // v[3] está fora do array!
}`,
      fixed: `int v[3] = {10, 20, 30};
for (int i = 0; i < 3; i++) {
    printf("%d\\n", v[i]);
}`,
      lessonId: "c-arrays-strings"
    },
    {
      id: "c-err-arrow",
      title: "Usar . em vez de -> num ponteiro para struct",
      tag: "Compilação",
      cause: "O operador ponto (.) só funciona em valores struct diretos; para ponteiros (Aluno *p) tens de usar o operador seta (->).",
      wrong: `void mostrar(const Aluno *p) {
    printf("%.1f\\n", p.media); // erro de compilação!
}`,
      fixed: `void mostrar(const Aluno *p) {
    printf("%.1f\\n", p->media); // equivalente a (*p).media
}`,
      lessonId: "c-structs"
    }
  ]
};
