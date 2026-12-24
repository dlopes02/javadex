const traceScenarios = {
  java: [
    {
      id: "java-for-pares",
      title: "Ciclo for e acumulador de pares",
      subtitle: "Acompanha o contador i, a condição n % 2 == 0 e o acumulador soma em cada iteração.",
      lessonId: "controlo",
      code: `int soma = 0;
for (int i = 1; i <= 4; i++) {
    if (i % 2 == 0) {
        soma += i;
    }
}
System.out.println("Soma = " + soma);`,
      steps: [
        {
          line: 1,
          vars: [{ name: "soma", type: "int", value: "0", changed: true }],
          output: "",
          explain: "Cria a variável acumuladora soma e inicializa-a a 0 antes do ciclo."
        },
        {
          line: 2,
          vars: [
            { name: "soma", type: "int", value: "0" },
            { name: "i", type: "int", value: "1", changed: true }
          ],
          output: "",
          explain: "O ciclo for começa com i = 1 e verifica a condição 1 <= 4 (verdadeiro)."
        },
        {
          line: 3,
          vars: [
            { name: "soma", type: "int", value: "0" },
            { name: "i", type: "int", value: "1" }
          ],
          output: "",
          explain: "Testa 1 % 2 == 0 -> falso (resto é 1). Salta o interior do if."
        },
        {
          line: 2,
          vars: [
            { name: "soma", type: "int", value: "0" },
            { name: "i", type: "int", value: "2", changed: true }
          ],
          output: "",
          explain: "Executa i++ (i passa para 2) e testa 2 <= 4 (verdadeiro)."
        },
        {
          line: 3,
          vars: [
            { name: "soma", type: "int", value: "0" },
            { name: "i", type: "int", value: "2" }
          ],
          output: "",
          explain: "Testa 2 % 2 == 0 -> verdadeiro! Vai entrar no corpo do if."
        },
        {
          line: 4,
          vars: [
            { name: "soma", type: "int", value: "2", changed: true },
            { name: "i", type: "int", value: "2" }
          ],
          output: "",
          explain: "soma += 2 atualiza o acumulador de 0 para 2."
        },
        {
          line: 2,
          vars: [
            { name: "soma", type: "int", value: "2" },
            { name: "i", type: "int", value: "3", changed: true }
          ],
          output: "",
          explain: "Incrementa i para 3 e testa 3 <= 4 (verdadeiro)."
        },
        {
          line: 3,
          vars: [
            { name: "soma", type: "int", value: "2" },
            { name: "i", type: "int", value: "3" }
          ],
          output: "",
          explain: "Testa 3 % 2 == 0 -> falso (3 é ímpar). Não altera soma."
        },
        {
          line: 2,
          vars: [
            { name: "soma", type: "int", value: "2" },
            { name: "i", type: "int", value: "4", changed: true }
          ],
          output: "",
          explain: "Incrementa i para 4 e testa 4 <= 4 (verdadeiro)."
        },
        {
          line: 4,
          vars: [
            { name: "soma", type: "int", value: "6", changed: true },
            { name: "i", type: "int", value: "4" }
          ],
          output: "",
          explain: "Como 4 % 2 == 0 é verdadeiro, soma += 4 atualiza soma de 2 para 6."
        },
        {
          line: 2,
          vars: [
            { name: "soma", type: "int", value: "6" },
            { name: "i", type: "int", value: "5 (sai)", changed: true }
          ],
          output: "",
          explain: "Incrementa i para 5. A condição 5 <= 4 é falsa, pelo que o ciclo termina."
        },
        {
          line: 7,
          vars: [{ name: "soma", type: "int", value: "6" }],
          output: "Soma = 6",
          explain: "A variável i saiu de âmbito e o programa imprime o valor acumulado final: Soma = 6."
        }
      ]
    },
    {
      id: "java-ref-vs-valor",
      title: "Array por referência vs int por valor",
      subtitle: "Percebe porque alterar um parâmetro int não muda o main, mas alterar v[0] altera o array original.",
      lessonId: "arrays-strings",
      code: `static void alterar(int x, int[] v) {
    x = 99;
    v[0] = 99;
}
int n = 5;
int[] nums = {1, 2};
alterar(n, nums);
System.out.println(n + " / " + nums[0]);`,
      steps: [
        {
          line: 5,
          vars: [{ name: "n (main)", type: "int", value: "5", changed: true }],
          output: "",
          explain: "No main, cria o primitivo n com o valor 5 na stack."
        },
        {
          line: 6,
          vars: [
            { name: "n (main)", type: "int", value: "5" },
            { name: "nums (main)", type: "int[] ref", value: "@heap#1 -> [1, 2]", changed: true }
          ],
          output: "",
          explain: "Aloca o array {1, 2} na heap (@heap#1) e guarda a referência em nums."
        },
        {
          line: 1,
          vars: [
            { name: "n (main)", type: "int", value: "5" },
            { name: "nums (main)", type: "int[] ref", value: "@heap#1 -> [1, 2]" },
            { name: "x (alterar)", type: "int", value: "5 (cópia)", changed: true },
            { name: "v (alterar)", type: "int[] ref", value: "@heap#1 (mesmo array)", changed: true }
          ],
          output: "",
          explain: "Chama alterar(n, nums): x recebe uma cópia do 5, e v recebe uma cópia da referência @heap#1."
        },
        {
          line: 2,
          vars: [
            { name: "n (main)", type: "int", value: "5" },
            { name: "nums (main)", type: "int[] ref", value: "@heap#1 -> [1, 2]" },
            { name: "x (alterar)", type: "int", value: "99", changed: true },
            { name: "v (alterar)", type: "int[] ref", value: "@heap#1 -> [1, 2]" }
          ],
          output: "",
          explain: "x = 99 altera apenas a cópia local x; a variável n do main continua intacta a 5."
        },
        {
          line: 3,
          vars: [
            { name: "n (main)", type: "int", value: "5" },
            { name: "nums (main)", type: "int[] ref", value: "@heap#1 -> [99, 2]", changed: true },
            { name: "x (alterar)", type: "int", value: "99" },
            { name: "v (alterar)", type: "int[] ref", value: "@heap#1 -> [99, 2]", changed: true }
          ],
          output: "",
          explain: "v[0] = 99 modifica o conteúdo dentro de @heap#1. Como nums aponta para o mesmo array, nums[0] também passa a 99!"
        },
        {
          line: 8,
          vars: [
            { name: "n (main)", type: "int", value: "5" },
            { name: "nums (main)", type: "int[] ref", value: "@heap#1 -> [99, 2]" }
          ],
          output: "5 / 99",
          explain: "O método alterar termina (x e v desaparecem). O main imprime 5 / 99."
        }
      ]
    },
    {
      id: "java-polimorfismo",
      title: "Objeto Aluno e chamada polimórfica",
      subtitle: "Vê como a referência do tipo superclasse Pessoa executa o método sobrescrito da subclasse Aluno.",
      lessonId: "heranca",
      code: `class Pessoa {
    String nome;
    Pessoa(String nome) { this.nome = nome; }
    String papel() { return "Pessoa: " + nome; }
}
class Aluno extends Pessoa {
    Aluno(String nome) { super(nome); }
    @Override String papel() { return "Aluno: " + nome; }
}
Pessoa p = new Aluno("Rita");
System.out.println(p.papel());`,
      steps: [
        {
          line: 10,
          vars: [{ name: "p", type: "ref Pessoa", value: "a alocar new Aluno(\"Rita\")...", changed: true }],
          output: "",
          explain: "Inicia a criação de uma instância real de Aluno na heap, atribuindo-a a uma variável do tipo Pessoa."
        },
        {
          line: 7,
          vars: [
            { name: "this (heap#A)", type: "Aluno", value: "nome = null", changed: true },
            { name: "param nome", type: "String", value: "\"Rita\"", changed: true }
          ],
          output: "",
          explain: "Entra no construtor Aluno(\"Rita\"), que delega imediatamente a inicialização para super(nome)."
        },
        {
          line: 3,
          vars: [
            { name: "this (heap#A)", type: "Aluno (extends Pessoa)", value: "nome = \"Rita\"", changed: true }
          ],
          output: "",
          explain: "O construtor de Pessoa guarda this.nome = \"Rita\" na instância em memória."
        },
        {
          line: 10,
          vars: [
            { name: "p", type: "tipo estático: Pessoa", value: "@heap#A (tipo real: Aluno)", changed: true }
          ],
          output: "",
          explain: "A variável p fica a apontar para o objeto Aluno recém-criado."
        },
        {
          line: 8,
          vars: [
            { name: "p", type: "Pessoa -> Aluno", value: "@heap#A { nome: \"Rita\" }" },
            { name: "dispatch dinâmico", type: "JVM", value: "escolhe Aluno.papel()", changed: true }
          ],
          output: "",
          explain: "Ao chamar p.papel(), a JVM olha para o tipo REAL do objeto (Aluno) e executa o @Override, devolvendo \"Aluno: Rita\"."
        },
        {
          line: 11,
          vars: [
            { name: "p", type: "Pessoa -> Aluno", value: "@heap#A { nome: \"Rita\" }" }
          ],
          output: "Aluno: Rita",
          explain: "Imprime o resultado polimórfico na consola: Aluno: Rita."
        }
      ]
    }
  ],
  python: [
    {
      id: "py-range-ref",
      title: "range() e referência partilhada (b = a)",
      subtitle: "Acompanha o ciclo for com range exclusivo e a armadilha clássica de duas variáveis apontarem para a mesma lista.",
      lessonId: "py-colecoes",
      code: `a = []
for i in range(1, 4):
    a.append(i * 10)
b = a
b.append(99)
print(a)`,
      steps: [
        {
          line: 1,
          vars: [{ name: "a", type: "list @0x10", value: "[]", changed: true }],
          output: "",
          explain: "Cria uma lista vazia na memória (@0x10) e associa o nome a."
        },
        {
          line: 2,
          vars: [
            { name: "a", type: "list @0x10", value: "[]" },
            { name: "i", type: "int", value: "1", changed: true }
          ],
          output: "",
          explain: "range(1, 4) gera 1, 2 e 3 (o 4 é exclusivo). Primeira iteração: i = 1."
        },
        {
          line: 3,
          vars: [
            { name: "a", type: "list @0x10", value: "[10]", changed: true },
            { name: "i", type: "int", value: "1" }
          ],
          output: "",
          explain: "Acrescenta 1 * 10 = 10 à lista a."
        },
        {
          line: 3,
          vars: [
            { name: "a", type: "list @0x10", value: "[10, 20]", changed: true },
            { name: "i", type: "int", value: "2", changed: true }
          ],
          output: "",
          explain: "Segunda iteração (i = 2): acrescenta 20 à lista a."
        },
        {
          line: 3,
          vars: [
            { name: "a", type: "list @0x10", value: "[10, 20, 30]", changed: true },
            { name: "i", type: "int", value: "3", changed: true }
          ],
          output: "",
          explain: "Terceira e última iteração (i = 3): acrescenta 30. O ciclo pára antes do 4."
        },
        {
          line: 4,
          vars: [
            { name: "a", type: "list @0x10", value: "[10, 20, 30]" },
            { name: "b", type: "list @0x10", value: "mesma ref @0x10", changed: true }
          ],
          output: "",
          explain: "Atenção! b = a NÃO cria uma cópia: b fica a apontar para a mesma lista @0x10."
        },
        {
          line: 5,
          vars: [
            { name: "a", type: "list @0x10", value: "[10, 20, 30, 99]", changed: true },
            { name: "b", type: "list @0x10", value: "[10, 20, 30, 99]", changed: true }
          ],
          output: "",
          explain: "b.append(99) modifica a lista @0x10 no local — logo a também passa a conter 99!"
        },
        {
          line: 6,
          vars: [
            { name: "a", type: "list @0x10", value: "[10, 20, 30, 99]" },
            { name: "b", type: "list @0x10", value: "[10, 20, 30, 99]" }
          ],
          output: "[10, 20, 30, 99]",
          explain: "Imprime a, mostrando a alteração feita através de b. Para evitar isto usa b = a.copy()."
        }
      ]
    },
    {
      id: "py-dict-freq",
      title: "Frequências com dict.get()",
      subtitle: "O padrão mais pedido em exames de Python: contar ocorrências sem lançar KeyError.",
      lessonId: "py-dicts-sets",
      code: `palavras = ["py", "c", "py"]
freq = {}
for p in palavras:
    freq[p] = freq.get(p, 0) + 1
print(freq)`,
      steps: [
        {
          line: 1,
          vars: [{ name: "palavras", type: "list", value: "['py', 'c', 'py']", changed: true }],
          output: "",
          explain: "Define a lista de entrada com 3 palavras (\"py\" aparece duas vezes)."
        },
        {
          line: 2,
          vars: [
            { name: "palavras", type: "list", value: "['py', 'c', 'py']" },
            { name: "freq", type: "dict", value: "{}", changed: true }
          ],
          output: "",
          explain: "Inicializa o dicionário vazio freq (lembra-te: {} é sempre um dict)."
        },
        {
          line: 3,
          vars: [
            { name: "p", type: "str", value: "'py'", changed: true },
            { name: "freq", type: "dict", value: "{}" }
          ],
          output: "",
          explain: "1.ª iteração: p recebe 'py'."
        },
        {
          line: 4,
          vars: [
            { name: "p", type: "str", value: "'py'" },
            { name: "freq", type: "dict", value: "{'py': 1}", changed: true }
          ],
          output: "",
          explain: "freq.get('py', 0) devolve 0 porque 'py' ainda não existe; guarda 0 + 1 = 1."
        },
        {
          line: 3,
          vars: [
            { name: "p", type: "str", value: "'c'", changed: true },
            { name: "freq", type: "dict", value: "{'py': 1}" }
          ],
          output: "",
          explain: "2.ª iteração: p recebe 'c'."
        },
        {
          line: 4,
          vars: [
            { name: "p", type: "str", value: "'c'" },
            { name: "freq", type: "dict", value: "{'py': 1, 'c': 1}", changed: true }
          ],
          output: "",
          explain: "freq.get('c', 0) devolve 0; cria a chave 'c' com valor 1."
        },
        {
          line: 3,
          vars: [
            { name: "p", type: "str", value: "'py'", changed: true },
            { name: "freq", type: "dict", value: "{'py': 1, 'c': 1}" }
          ],
          output: "",
          explain: "3.ª iteração: p volta a receber 'py'."
        },
        {
          line: 4,
          vars: [
            { name: "p", type: "str", value: "'py'" },
            { name: "freq", type: "dict", value: "{'py': 2, 'c': 1}", changed: true }
          ],
          output: "",
          explain: "Desta vez freq.get('py', 0) encontra 1; soma 1 e atualiza freq['py'] para 2."
        },
        {
          line: 5,
          vars: [{ name: "freq", type: "dict", value: "{'py': 2, 'c': 1}" }],
          output: "{'py': 2, 'c': 1}",
          explain: "Termina o ciclo e imprime o dicionário de frequências final."
        }
      ]
    },
    {
      id: "py-recursao-fatorial",
      title: "Recursividade: pilha de fatorial(3)",
      subtitle: "Visualiza como as chamadas se empilham até ao caso base e depois devolvem valores ao desempilhar.",
      lessonId: "py-matrizes-recursao",
      code: `def fat(n):
    if n <= 1:
        return 1
    return n * fat(n - 1)

res = fat(3)
print(res)`,
      steps: [
        {
          line: 6,
          vars: [{ name: "Pilha de chamadas", type: "stack", value: "[ fat(3) ]", changed: true }],
          output: "",
          explain: "Chama fat(3). Um novo frame é colocado no topo da pilha de chamadas."
        },
        {
          line: 4,
          vars: [
            { name: "frame fat(3)", type: "n = 3", value: "aguarda 3 * fat(2)", changed: true },
            { name: "Pilha", type: "2 frames", value: "fat(3) -> fat(2)", changed: true }
          ],
          output: "",
          explain: "3 <= 1 é falso. Para calcular 3 * fat(2), o Python pausa fat(3) e chama fat(2)."
        },
        {
          line: 4,
          vars: [
            { name: "frame fat(3)", type: "n = 3", value: "aguarda 3 * fat(2)" },
            { name: "frame fat(2)", type: "n = 2", value: "aguarda 2 * fat(1)", changed: true },
            { name: "Pilha", type: "3 frames", value: "fat(3) -> fat(2) -> fat(1)", changed: true }
          ],
          output: "",
          explain: "2 <= 1 é falso. Pausa fat(2) e chama fat(1)."
        },
        {
          line: 3,
          vars: [
            { name: "frame fat(3)", type: "n = 3", value: "aguarda 3 * fat(2)" },
            { name: "frame fat(2)", type: "n = 2", value: "aguarda 2 * fat(1)" },
            { name: "frame fat(1)", type: "n = 1", value: "CASO BASE -> devolve 1", changed: true }
          ],
          output: "",
          explain: "1 <= 1 é verdadeiro! Atingiu o caso base e devolve 1 para quem o chamou (fat(2))."
        },
        {
          line: 4,
          vars: [
            { name: "frame fat(3)", type: "n = 3", value: "aguarda 3 * fat(2)" },
            { name: "frame fat(2)", type: "n = 2", value: "2 * 1 = 2 (devolve 2)", changed: true }
          ],
          output: "",
          explain: "fat(2) recebe 1, calcula 2 * 1 = 2 e desempilha devolvendo 2 para fat(3)."
        },
        {
          line: 4,
          vars: [
            { name: "frame fat(3)", type: "n = 3", value: "3 * 2 = 6 (devolve 6)", changed: true }
          ],
          output: "",
          explain: "fat(3) recebe 2, calcula 3 * 2 = 6 e devolve o resultado final."
        },
        {
          line: 7,
          vars: [{ name: "res", type: "int", value: "6", changed: true }],
          output: "6",
          explain: "res recebe 6 e print(res) imprime 6 na consola."
        }
      ]
    }
  ],
  c: [
    {
      id: "c-ponteiros-basico",
      title: "Ponteiros, endereços (&) e desreferência (*)",
      subtitle: "Vê exatamente a diferença entre o endereço 0x100, o ponteiro p e o valor apontado *p.",
      lessonId: "c-ponteiros",
      code: `int x = 10;
int *p = &x;
*p += 5;
printf("x=%d *p=%d\\n", x, *p);`,
      steps: [
        {
          line: 1,
          vars: [{ name: "x", type: "int", addr: "0x100", value: "10", changed: true }],
          output: "",
          explain: "Aloca 4 bytes na stack no endereço 0x100 e guarda o inteiro 10 em x."
        },
        {
          line: 2,
          vars: [
            { name: "x", type: "int", addr: "0x100", value: "10" },
            { name: "p", type: "int *", addr: "0x104", value: "0x100 (aponta para x)", changed: true }
          ],
          output: "",
          explain: "O operador & obtém o endereço de x (0x100) e guarda-o dentro do ponteiro p."
        },
        {
          line: 3,
          vars: [
            { name: "x", type: "int", addr: "0x100", value: "15", changed: true },
            { name: "p", type: "int *", addr: "0x104", value: "0x100 (*p agora é 15)", changed: true }
          ],
          output: "",
          explain: "*p segue o endereço 0x100 e soma 5 diretamente ao conteúdo de x (10 -> 15). O endereço em p não muda!"
        },
        {
          line: 4,
          vars: [
            { name: "x", type: "int", addr: "0x100", value: "15" },
            { name: "p", type: "int *", addr: "0x104", value: "0x100" }
          ],
          output: "x=15 *p=15",
          explain: "Tanto x como *p leem a mesma posição de memória 0x100, imprimindo x=15 *p=15."
        }
      ]
    },
    {
      id: "c-trocar-ponteiros",
      title: "Função trocar(&a, &b) passo a passo",
      subtitle: "Porque precisamos de ponteiros e de uma variável temporária tmp para trocar duas variáveis em C.",
      lessonId: "c-ponteiros",
      code: `void trocar(int *x, int *y) {
    int tmp = *x;
    *x = *y;
    *y = tmp;
}
int a = 3, b = 7;
trocar(&a, &b);
printf("%d %d\\n", a, b);`,
      steps: [
        {
          line: 6,
          vars: [
            { name: "a (main)", type: "int", addr: "0x200", value: "3", changed: true },
            { name: "b (main)", type: "int", addr: "0x204", value: "7", changed: true }
          ],
          output: "",
          explain: "Inicializa a = 3 (em 0x200) e b = 7 (em 0x204) na stack do main."
        },
        {
          line: 1,
          vars: [
            { name: "a (main)", type: "int", addr: "0x200", value: "3" },
            { name: "b (main)", type: "int", addr: "0x204", value: "7" },
            { name: "x (trocar)", type: "int *", addr: "0x210", value: "0x200 (&a)", changed: true },
            { name: "y (trocar)", type: "int *", addr: "0x218", value: "0x204 (&b)", changed: true }
          ],
          output: "",
          explain: "trocar(&a, &b) passa os endereços: x aponta para a e y aponta para b."
        },
        {
          line: 2,
          vars: [
            { name: "a (main)", type: "int", addr: "0x200", value: "3" },
            { name: "b (main)", type: "int", addr: "0x204", value: "7" },
            { name: "x", type: "int *", addr: "0x210", value: "0x200" },
            { name: "y", type: "int *", addr: "0x218", value: "0x204" },
            { name: "tmp", type: "int", addr: "0x220", value: "3", changed: true }
          ],
          output: "",
          explain: "Guarda o valor apontado por x (*x == 3) em tmp para não o perder ao sobrescrever a."
        },
        {
          line: 3,
          vars: [
            { name: "a (main)", type: "int", addr: "0x200", value: "7", changed: true },
            { name: "b (main)", type: "int", addr: "0x204", value: "7" },
            { name: "tmp", type: "int", addr: "0x220", value: "3" }
          ],
          output: "",
          explain: "*x = *y copia o valor de b (7) para o endereço 0x200 (variável a do main)."
        },
        {
          line: 4,
          vars: [
            { name: "a (main)", type: "int", addr: "0x200", value: "7" },
            { name: "b (main)", type: "int", addr: "0x204", value: "3", changed: true },
            { name: "tmp", type: "int", addr: "0x220", value: "3" }
          ],
          output: "",
          explain: "*y = tmp escreve o valor guardado 3 no endereço 0x204 (variável b do main)."
        },
        {
          line: 8,
          vars: [
            { name: "a (main)", type: "int", addr: "0x200", value: "7" },
            { name: "b (main)", type: "int", addr: "0x204", value: "3" }
          ],
          output: "7 3",
          explain: "A função termina; as alterações ficaram gravadas nos endereços de a e b, imprimindo 7 3."
        }
      ]
    },
    {
      id: "c-string-nulo",
      title: "Percorrer string até ao terminador '\\0'",
      subtitle: "Entende como uma string C ocupa 3 bytes em memória para \"Oi\" e como o ciclo pára no byte '\\0'.",
      lessonId: "c-arrays-strings",
      code: `char s[] = "Oi";
int i = 0;
while (s[i] != '\\0') {
    printf("%c ", s[i]);
    i++;
}
printf("len=%d\\n", i);`,
      steps: [
        {
          line: 1,
          vars: [
            { name: "s[0..2]", type: "char[3]", addr: "0x300", value: "['O', 'i', '\\0']", changed: true }
          ],
          output: "",
          explain: "O compilador guarda 'O' (0x300), 'i' (0x301) e adiciona automaticamente '\\0' (0x302). sizeof(s) == 3."
        },
        {
          line: 2,
          vars: [
            { name: "s[0..2]", type: "char[3]", addr: "0x300", value: "['O', 'i', '\\0']" },
            { name: "i", type: "int", addr: "0x304", value: "0", changed: true }
          ],
          output: "",
          explain: "Inicializa o índice i a 0 para começar no primeiro caráter."
        },
        {
          line: 3,
          vars: [
            { name: "s[0]", type: "char", addr: "0x300", value: "'O' (!= '\\0')" },
            { name: "i", type: "int", addr: "0x304", value: "0" }
          ],
          output: "",
          explain: "Testa s[0] != '\\0' -> 'O' não é o terminador nulo, entra no while."
        },
        {
          line: 4,
          vars: [
            { name: "s[0]", type: "char", addr: "0x300", value: "'O'" },
            { name: "i", type: "int", addr: "0x304", value: "0" }
          ],
          output: "O ",
          explain: "Imprime o caráter 'O' seguido de espaço."
        },
        {
          line: 5,
          vars: [
            { name: "s[1]", type: "char", addr: "0x301", value: "'i'" },
            { name: "i", type: "int", addr: "0x304", value: "1", changed: true }
          ],
          output: "O ",
          explain: "Incrementa i para 1, passando para a posição seguinte da string."
        },
        {
          line: 4,
          vars: [
            { name: "s[1]", type: "char", addr: "0x301", value: "'i' (!= '\\0')" },
            { name: "i", type: "int", addr: "0x304", value: "1" }
          ],
          output: "O i ",
          explain: "s[1] é 'i' (!= '\\0'), entra novamente no ciclo e imprime 'i'."
        },
        {
          line: 5,
          vars: [
            { name: "s[2]", type: "char", addr: "0x302", value: "'\\0' (fim!)", changed: true },
            { name: "i", type: "int", addr: "0x304", value: "2", changed: true }
          ],
          output: "O i ",
          explain: "Incrementa i para 2. Na verificação do while, s[2] == '\\0', pelo que o ciclo pára!"
        },
        {
          line: 7,
          vars: [
            { name: "s[0..2]", type: "char[3]", addr: "0x300", value: "['O', 'i', '\\0']" },
            { name: "i", type: "int", addr: "0x304", value: "2" }
          ],
          output: "O i len=2",
          explain: "Imprime len=2 — exatamente como funciona strlen(s) internamente em <string.h>."
        }
      ]
    }
  ]
};
