const compareCategories = [
  { id: "all", label: "Todos" },
  { id: "base", label: "Base & I/O" },
  { id: "controlo", label: "Fluxo & Funções" },
  { id: "dados", label: "Arrays & Strings" },
  { id: "estruturas", label: "POO & Structs" },
  { id: "memoria", label: "Erros & Memória" }
];

const compareTopics = [
  {
    id: "hello",
    category: "base",
    title: "1. Hello World e compilação / execução",
    summary: "Estrutura mínima de arranque e comando para correr cada programa.",
    note: "Java compila para bytecode (JVM), Python executa diretamente no interpretador e C compila para binário nativo.",
    java: `// Compilar: javac Main.java
// Correr:   java Main
public class Main {
    public static void main(String[] args) {
        System.out.println("Olá, Java!");
    }
}`,
    python: `# Correr diretamente:
# python3 main.py
print("Olá, Python!")`,
    c: `// Compilar: gcc -Wall -Wextra -std=c11 main.c -o main
// Correr:   ./main
#include <stdio.h>

int main(void) {
    printf("Olá, C!\\n");
    return 0;
}`
  },
  {
    id: "tipos",
    category: "base",
    title: "2. Variáveis, tipos e divisão inteira vs real",
    summary: "Tipagem estática vs dinâmica e a armadilha clássica da divisão 5 / 2.",
    note: "Em Java e C, 5 / 2 dá 2 (divisão inteira). Em Python, 5 / 2 dá 2.5 e 5 // 2 dá 2.",
    java: `int idade = 20;
double media = 15.5;
boolean aprovado = media >= 9.5;
final double IVA = 0.23;

int inteira = 5 / 2;    // 2
double real = 5 / 2.0;  // 2.5`,
    python: `idade = 20
media = 15.5
aprovado = media >= 9.5
IVA = 0.23  # convenção para constante

inteira = 5 // 2  # 2
real = 5 / 2      # 2.5`,
    c: `#include <stdbool.h>

int idade = 20;
double media = 15.5;
bool aprovado = media >= 9.5;
const double IVA = 0.23;

int inteira = 5 / 2;    // 2
double real = 5 / 2.0;  // 2.5`
  },
  {
    id: "io",
    category: "base",
    title: "3. Input e Output",
    summary: "Ler dados do utilizador e imprimir valores formatados no terminal.",
    note: "Python devolve sempre str no input(); C exige & nas variáveis escalares no scanf e %lf para double.",
    java: `import java.util.Scanner;

Scanner sc = new Scanner(System.in);
String nome = sc.nextLine();
double nota = sc.nextDouble();

System.out.printf("%s: %.1f%n", nome, nota);`,
    python: `nome = input("Nome: ")
nota = float(input("Nota: "))

print(f"{nome}: {nota:.1f}")`,
    c: `#include <stdio.h>

char nome[50];
double nota;

fgets(nome, sizeof(nome), stdin);
scanf("%lf", &nota);
printf("%s: %.1f\\n", nome, nota);`
  },
  {
    id: "controlo",
    category: "controlo",
    title: "4. Condições e ciclos (for, while, range)",
    summary: "Decisões condicionais e iteração de 1 até 5 inclusive.",
    note: "Em Python o fim de range(1, 6) é exclusivo (pára em 5); em Java e C controlas o limite com <= 5.",
    java: `if (nota >= 9.5) {
    System.out.println("Aprovado");
} else {
    System.out.println("Reprovado");
}

for (int i = 1; i <= 5; i++) {
    System.out.println(i);
}`,
    python: `if nota >= 9.5:
    print("Aprovado")
else:
    print("Reprovado")

for i in range(1, 6):  # 1, 2, 3, 4, 5
    print(i)`,
    c: `if (nota >= 9.5) {
    printf("Aprovado\\n");
} else {
    printf("Reprovado\\n");
}

for (int i = 1; i <= 5; i++) {
    printf("%d\\n", i);
}`
  },
  {
    id: "funcoes",
    category: "controlo",
    title: "5. Funções / Métodos e retorno",
    summary: "Assinatura, tipos de parâmetros e devolução de valores.",
    note: "Em Java os métodos vivem dentro de classes; em C declara protótipos antes de main quando a função aparece depois.",
    java: `static double media(double a, double b) {
    return (a + b) / 2.0;
}

// Chamada:
double m = media(12, 16);`,
    python: `def media(a, b):
    return (a + b) / 2

# Chamada:
m = media(12, 16)`,
    c: `double media(double a, double b); // protótipo

double media(double a, double b) {
    return (a + b) / 2.0;
}

// Chamada:
double m = media(12.0, 16.0);`
  },
  {
    id: "arrays",
    category: "dados",
    title: "6. Arrays e Listas (tamanho, acesso e iteração)",
    summary: "Guardar coleções sequenciais, saber o tamanho e percorrer elementos.",
    note: "Java usa .length (array) ou .size() (List); Python usa len(lista) e índices negativos; C exige passar o tamanho n à função.",
    java: `int[] notas = {12, 15, 18};
int n = notas.length;
int ultimo = notas[n - 1];

for (int x : notas) {
    System.out.println(x);
}`,
    python: `notas = [12, 15, 18]
n = len(notas)
ultimo = notas[-1]

for x in notas:
    print(x)`,
    c: `int notas[] = {12, 15, 18};
int n = 3; // em funções, recebe-se int n
int ultimo = notas[n - 1];

for (int i = 0; i < n; i++) {
    printf("%d\\n", notas[i]);
}`
  },
  {
    id: "strings",
    category: "dados",
    title: "7. Strings (comprimento, comparação e concatenação)",
    summary: "Operações de texto e a forma correta de comparar igualdade.",
    note: "Nunca compares conteúdo de strings com == em Java (usa .equals) nem em C (usa strcmp(a, b) == 0). Em Python == compara conteúdo.",
    java: `String a = "Java";
String b = "Java";

int tam = a.length();
boolean iguais = a.equals(b);
String msg = a + "Dex";`,
    python: `a = "Python"
b = "Python"

tam = len(a)
iguais = (a == b)
msg = f"{a}Dex"`,
    c: `#include <string.h>

char a[20] = "C";
char b[] = "C";

size_t tam = strlen(a);
int iguais = (strcmp(a, b) == 0);
strcat(a, "Dex"); // garante espaço para '\\0'`
  },
  {
    id: "estruturas",
    category: "estruturas",
    title: "8. Estruturas de dados / Objetos",
    summary: "Modelar uma entidade Aluno com nome e média em cada paradigma.",
    note: "Java e Python suportam classes com métodos; C agrupa campos em typedef struct e passa ponteiros com o operador ->.",
    java: `class Aluno {
    private String nome;
    private double media;

    public Aluno(String nome, double media) {
        this.nome = nome;
        this.media = media;
    }

    public boolean aprovado() {
        return media >= 9.5;
    }
}`,
    python: `class Aluno:
    def __init__(self, nome, media):
        self.nome = nome
        self.media = media

    def aprovado(self):
        return self.media >= 9.5

# Alternativa rápida em Python:
aluno = {"nome": "Rita", "media": 15.5}`,
    c: `typedef struct {
    char nome[50];
    double media;
} Aluno;

int aprovado(const Aluno *a) {
    return a->media >= 9.5;
}`
  },
  {
    id: "erros",
    category: "memoria",
    title: "9. Tratamento de erros, ficheiros e memória",
    summary: "Gestão segura de recursos e prevenção de falhas em execução.",
    note: "Java e Python têm Garbage Collector e gestão automática (try-with-resources / with); em C valida NULL e liberta com free / fclose.",
    java: `try (var br = Files.newBufferedReader(Path.of("dados.txt"))) {
    String linha = br.readLine();
    System.out.println(linha);
} catch (IOException e) {
    System.out.println("Erro: " + e.getMessage());
}`,
    python: `try:
    with open("dados.txt", "r", encoding="utf-8") as f:
        print(f.readline().strip())
except FileNotFoundError:
    print("Ficheiro não encontrado.")`,
    c: `#include <stdlib.h>

int *v = malloc(10 * sizeof(int));
if (v == NULL) {
    return 1; // erro de alocação
}
v[0] = 42;
free(v);   // obrigatório libertar
v = NULL;`
  }
];
