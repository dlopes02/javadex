const lessons = [
  {
    id: "plano",
    module: "Começar bem",
    title: "Como estudar Java",
    level: "base",
    minutes: 12,
    exam: true,
    summary: "Método de estudo, ambiente, compilação e o que normalmente sai numa cadeira de Java.",
    body: [
      {type:"text", html: `
        <p>Para estudar Java bem, usa sempre este ciclo: <strong>ler a ideia</strong>, <strong>ver um exemplo pequeno</strong>, <strong>alterar o exemplo</strong> e <strong>resolver um exercício sem olhar</strong>. Java aprende-se a escrever, não só a ler.</p>
        <ul>
          <li><strong>Compilar:</strong> <code>javac Main.java</code> transforma código fonte em bytecode.</li>
          <li><strong>Executar:</strong> <code>java Main</code> corre a classe que tem <code>public static void main(String[] args)</code>.</li>
          <li><strong>IDE:</strong> usa IntelliJ, Eclipse ou VS Code, mas percebe os comandos básicos.</li>
          <li><strong>Prioridade para exame:</strong> tipos, controlo de fluxo, arrays, strings, classes, herança, interfaces, exceções, collections e generics.</li>
        </ul>`},
      {type:"callout", tone:"good", html:"Plano prático: 60% do tempo a programar, 25% a rever teoria, 15% a fazer testes curtos. Sempre que errares, escreve a regra no bloco de notas."},
      {type:"code", title:"Main.java", code:`public class Main {
    public static void main(String[] args) {
        System.out.println("Olá, Java!");
    }
}`},
      {type:"table", rows:[
        ["JDK", "Kit para desenvolver: compilador, runtime e ferramentas."],
        ["JRE", "Ambiente para executar programas Java. Hoje vem normalmente dentro do JDK."],
        ["JVM", "Máquina virtual que executa bytecode."],
        ["Bytecode", "Código intermédio .class, portável entre sistemas com JVM."],
        ["Classe pública", "Se a classe é public, o ficheiro tem de ter o mesmo nome."]
      ]},
      {type:"exercise", id:"ex-plano", prompt:"Escreve uma classe chamada Main que imprime o teu nome e o nome da cadeira.", starter:`public class Main {
    public static void main(String[] args) {
        // escreve aqui
    }
}`, checks:[
        {re:"public\\s+class\\s+Main", msg:"A classe deve chamar-se Main."},
        {re:"public\\s+static\\s+void\\s+main\\s*\\(", msg:"Falta o método main."},
        {re:"System\\.out\\.println", msg:"Usa System.out.println para imprimir."}
      ], hint:"Dentro do main escreve System.out.println(\"...\");", solution:`public class Main {
    public static void main(String[] args) {
        // Imprime o nome e a cadeira no terminal
        System.out.println("Nome: Ana Silva");
        System.out.println("Cadeira: Programação Orientada a Objetos");
    }
}`}
    ],
    quiz: {
      q: "Porque é que Java é considerado portável?",
      options: ["Porque o bytecode corre numa JVM em vários sistemas.", "Porque não precisa de compilação.", "Porque só funciona em browsers.", "Porque todos os ficheiros Java são iguais."],
      answer: 0,
      explain: "O código Java é compilado para bytecode, e a JVM interpreta/executa esse bytecode no sistema onde estiver instalada."
    }
  },
  {
    id: "sintaxe",
    module: "Fundamentos",
    title: "Sintaxe, variáveis e tipos",
    level: "base",
    minutes: 20,
    exam: true,
    summary: "Regras de escrita, tipos primitivos, String, conversões e operadores.",
    body: [
      {type:"text", html:`
        <p>Java é <strong>fortemente tipado</strong>: cada variável tem um tipo definido. Também é sensível a maiúsculas: <code>idade</code> e <code>Idade</code> são nomes diferentes.</p>
        <ul>
          <li>Primitivos inteiros: <code>byte</code>, <code>short</code>, <code>int</code>, <code>long</code>.</li>
          <li>Primitivos decimais: <code>float</code>, <code>double</code>.</li>
          <li>Outros: <code>boolean</code> e <code>char</code>.</li>
          <li><code>String</code> não é primitivo: é uma classe.</li>
          <li>Constantes usam <code>final</code>: <code>final double IVA = 0.23;</code>.</li>
        </ul>`},
      {type:"code", title:"Tipos e operadores", code:`int idade = 20;
double media = 14.75;
boolean aprovado = media >= 9.5;
char escalao = 'A';
String nome = "Rita";

int resto = 17 % 5;       // 2
int inteiro = 5 / 2;      // 2
double real = 5 / 2.0;    // 2.5

System.out.println(nome + " aprovado? " + aprovado);`},
      {type:"callout", tone:"warn", html:"Armadilha comum: <code>5 / 2</code> dá <code>2</code>, porque ambos são inteiros. Usa <code>5 / 2.0</code> ou converte para <code>double</code>."},
      {type:"table", rows:[
        ["=", "atribuição"],
        ["==", "comparação de valores primitivos ou referências"],
        ["&&", "É lógico, só é true se ambos forem true"],
        ["||", "OU lógico, basta um ser true"],
        ["!", "negação"],
        ["++ / --", "incremento / decremento"]
      ]},
      {type:"exercise", id:"ex-sintaxe", prompt:"Cria variáveis para nome, nota1, nota2, calcula a média e imprime se está aprovado com média >= 9.5.", starter:`public class Main {
    public static void main(String[] args) {
        String nome = "";
        double nota1 = 0;
        double nota2 = 0;

    }
}`, checks:[
        {re:"String\\s+nome", msg:"Cria uma String chamada nome."},
        {re:"double\\s+nota1", msg:"Cria nota1 como double."},
        {re:"double\\s+nota2", msg:"Cria nota2 como double."},
        {re:"media\\s*=\\s*\\(?\\s*nota1\\s*\\+\\s*nota2", msg:"Calcula a média a partir das duas notas."},
        {re:">=\\s*9\\.5", msg:"Compara a média com 9.5."}
      ], hint:"A média pode ser: double media = (nota1 + nota2) / 2;", solution:`public class Main {
    public static void main(String[] args) {
        String nome = "Rita";
        double nota1 = 14.0;
        double nota2 = 16.5;

        // Divisão com double mantém a parte decimal
        double media = (nota1 + nota2) / 2.0;
        boolean aprovado = media >= 9.5;

        System.out.println(nome + " | média: " + media + " | aprovado: " + aprovado);
    }
}`}
    ],
    quiz: {
      q: "Qual é o resultado de 7 / 2 em Java, se ambos forem int?",
      options: ["3", "3.5", "4", "Erro de compilação"],
      answer: 0,
      explain: "Divisão entre inteiros descarta a parte decimal."
    }
  },
  {
    id: "controlo",
    module: "Fundamentos",
    title: "If, switch e ciclos",
    level: "base",
    minutes: 28,
    exam: true,
    summary: "Decisões, repetição, break, continue e escolhas de ciclo.",
    body: [
      {type:"text", html:`
        <p>Controlo de fluxo decide <strong>o que executa</strong> e <strong>quantas vezes executa</strong>. Em exame, tens quase sempre de simular ciclos ou escrever uma função com condições.</p>
        <ul>
          <li><code>if/else</code>: decisão geral.</li>
          <li><code>switch</code>: várias alternativas baseadas num valor.</li>
          <li><code>for</code>: quando sabes quantas repetições queres.</li>
          <li><code>while</code>: enquanto uma condição for verdadeira.</li>
          <li><code>do while</code>: executa pelo menos uma vez.</li>
        </ul>`},
      {type:"code", title:"Contar positivos num array", code:`int[] valores = {4, -2, 7, 0, -1};
int positivos = 0;

for (int i = 0; i < valores.length; i++) {
    if (valores[i] > 0) {
        positivos++;
    }
}

System.out.println("Positivos: " + positivos);`},
      {type:"code", title:"Switch moderno", code:`String dia = "SEG";

String tipo = switch (dia) {
    case "SAB", "DOM" -> "fim de semana";
    case "SEG", "TER", "QUA", "QUI", "SEX" -> "dia útil";
    default -> "dia inválido";
};`},
      {type:"callout", tone:"warn", html:"Em ciclos, confirma sempre: inicialização, condição de paragem, atualização e índices válidos. Muitos erros são <code>i <= array.length</code>, que estoura no último acesso."},
      {type:"exercise", id:"ex-controlo", prompt:"Escreve um ciclo que soma todos os números pares de 1 a 100.", starter:`public class Main {
    public static void main(String[] args) {
        int soma = 0;

        // ciclo aqui

        System.out.println(soma);
    }
}`, checks:[
        {re:"for\\s*\\(", msg:"Usa um ciclo for."},
        {re:"%\\s*2\\s*==\\s*0", msg:"Testa se o número é par com % 2 == 0."},
        {re:"soma\\s*(=|\\+=)", msg:"Atualiza a soma."}
      ], hint:"Percorre i de 1 a 100. Se i % 2 == 0, faz soma += i.", solution:`public class Main {
    public static void main(String[] args) {
        int soma = 0;

        // Percorre de 1 até 100 inclusive
        for (int i = 1; i <= 100; i++) {
            if (i % 2 == 0) {
                soma += i; // Acumula apenas os pares
            }
        }

        System.out.println(soma); // 2550
    }
}`}
    ],
    quiz: {
      q: "Qual ciclo executa o bloco pelo menos uma vez?",
      options: ["do while", "while", "for", "foreach"],
      answer: 0,
      explain: "No do while a condição é verificada depois da primeira execução."
    }
  },
  {
    id: "metodos",
    module: "Fundamentos",
    title: "Métodos, parâmetros e return",
    level: "base",
    minutes: 24,
    exam: true,
    summary: "Como dividir problemas em funções, devolver valores e evitar repetição.",
    body: [
      {type:"text", html:`
        <p>Um método deve fazer uma tarefa clara. Em Java, a assinatura inclui nome, parâmetros e tipo de retorno. Se não devolve nada, usa <code>void</code>.</p>
        <ul>
          <li><code>static</code> permite chamar o método sem criar objeto da classe.</li>
          <li><code>return</code> termina o método e devolve um valor.</li>
          <li>Parâmetros recebem cópias dos valores. Para objetos, a referência é copiada.</li>
          <li>Sobrecarga: mesmo nome, parâmetros diferentes.</li>
        </ul>`},
      {type:"code", title:"Métodos pequenos", code:`public class Calculadora {
    static double media(double a, double b) {
        return (a + b) / 2;
    }

    static boolean aprovado(double media) {
        return media >= 9.5;
    }

    public static void main(String[] args) {
        double m = media(12, 15);
        System.out.println(aprovado(m));
    }
}`},
      {type:"callout", tone:"good", html:"Regra útil: se tens código repetido ou um bloco que dá para nomear com um verbo, provavelmente merece um método."},
      {type:"exercise", id:"ex-metodos", prompt:"Cria um método static chamado maior que recebe dois int e devolve o maior.", starter:`public class Main {
    static int maior(int a, int b) {
        // completa
    }

    public static void main(String[] args) {
        System.out.println(maior(5, 9));
    }
}`, checks:[
        {re:"static\\s+int\\s+maior\\s*\\(\\s*int\\s+a\\s*,\\s*int\\s+b\\s*\\)", msg:"A assinatura deve ser static int maior(int a, int b)."},
        {re:"return", msg:"O método deve devolver com return."},
        {re:"if|Math\\.max|\\?", msg:"Precisas de escolher entre a e b."}
      ], hint:"Podes usar if (a > b) return a; else return b;", solution:`public class Main {
    static int maior(int a, int b) {
        // Devolve o maior dos dois valores recebidos
        if (a > b) {
            return a;
        }
        return b;
    }

    public static void main(String[] args) {
        System.out.println(maior(5, 9)); // 9
    }
}`}
    ],
    quiz: {
      q: "O que significa void num método?",
      options: ["Não devolve valor.", "Devolve null.", "É privado.", "É um método de classe."],
      answer: 0,
      explain: "void indica que o método executa a sua ação mas não retorna um valor."
    }
  },
  {
    id: "scanner-io",
    module: "Fundamentos",
    title: "Input com Scanner e leitura segura",
    level: "base",
    minutes: 24,
    exam: true,
    summary: "Scanner(System.in), nextInt(), nextDouble(), nextLine(), armadilha do '\\n' e Locale.US.",
    body: [
      {type:"text", html:`
        <p>Para ler dados escritos pelo utilizador no teclado em Java usa-se normalmente a classe <code>Scanner</code> do pacote <code>java.util</code>. É um dos primeiros obstáculos de iniciantes e fonte frequente de bugs em trabalhos e provas práticas.</p>
        <ul>
          <li><code>sc.nextInt()</code> e <code>sc.nextDouble()</code> leem apenas o número, <strong>deixando o caráter de quebra de linha (<code>\\n</code>)</strong> no buffer de entrada.</li>
          <li><code>sc.next()</code> lê apenas uma palavra (até ao primeiro espaço ou quebra de linha).</li>
          <li><code>sc.nextLine()</code> lê a linha toda até encontrar um <code>\\n</code>.</li>
          <li>Usar <code>sc.useLocale(Locale.US)</code> garante que decimais com ponto (<code>15.5</code>) funcionam em qualquer computador, independentemente do idioma do sistema operativo.</li>
        </ul>`},
      {type:"callout", tone:"warn", html:"<strong>Armadilha clássica de exame:</strong> se chamares <code>nextLine()</code> imediatamente depois de <code>nextInt()</code> ou <code>nextDouble()</code>, o <code>nextLine()</code> vai ler apenas o <code>\\n</code> que sobrou e devolver uma String vazia <code>\"\"</code>. Solução: chama um <code>sc.nextLine();</code> extra para limpar o buffer ou lê tudo com <code>nextLine()</code> e converte com <code>Integer.parseInt(...)</code>."},
      {type:"code", title:"LeituraSegura.java", code:`import java.util.Locale;
import java.util.Scanner;

public class LeituraSegura {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sc.useLocale(Locale.US);

        System.out.print("Idade: ");
        int idade = sc.nextInt();
        sc.nextLine(); // consome o '\\n' deixado pelo nextInt()

        System.out.print("Nome completo: ");
        String nome = sc.nextLine();

        System.out.print("Média (ex: 15.5): ");
        double media = sc.nextDouble();

        System.out.printf("%s (%d anos) -> média %.1f%n", nome, idade, media);
        sc.close();
    }
}`},
      {type:"table", rows:[
        ["sc.nextInt()", "Lê um inteiro; deixa o '\\n' pendente no buffer."],
        ["sc.nextDouble()", "Lê um double; depende do Locale (usa Locale.US para ponto decimal)."],
        ["sc.next()", "Lê uma única palavra (pára no espaço)."],
        ["sc.nextLine()", "Lê a linha inteira até '\\n' (inclusive espaços)."],
        ["sc.close()", "Fecha o Scanner no fim do programa (não feches antes de terminar de ler System.in)."]
      ]},
      {type:"exercise", id:"ex-scanner", prompt:"Completa o método main para ler um inteiro (idade), limpar o buffer com nextLine(), ler o nome completo com nextLine() e fechar o Scanner.", starter:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // lê idade (int), limpa o buffer, lê nome (String) e fecha sc
    }
}`, checks:[
        {re:"new\\s+Scanner\\s*\\(\\s*System\\.in\\s*\\)", msg:"Cria Scanner com System.in."},
        {re:"sc\\.nextInt\\s*\\(\\s*\\)", msg:"Lê a idade com sc.nextInt()."},
        {re:"sc\\.nextLine\\s*\\(\\s*\\)[\\s\\S]*sc\\.nextLine\\s*\\(\\s*\\)", msg:"Usa sc.nextLine() para limpar o '\\n' e novamente para ler o nome."},
        {re:"sc\\.close\\s*\\(\\s*\\)", msg:"Fecha o Scanner com sc.close()."}
      ], hint:"int idade = sc.nextInt(); sc.nextLine(); String nome = sc.nextLine(); sc.close();", solution:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int idade = sc.nextInt();
        sc.nextLine(); // limpa o '\\n' deixado no buffer
        String nome = sc.nextLine();
        System.out.println(nome + " - " + idade);
        sc.close();
    }
}`}
    ],
    quiz: {
      q: "Porque devolve sc.nextLine() uma string vazia logo após sc.nextInt()?",
      options: [
        "Porque nextInt() não consome o '\\n' do Enter, e o nextLine() seguinte lê esse '\\n' imediato.",
        "Porque Scanner só pode ler números ou texto, nunca ambos.",
        "Porque falta importar java.io.Scanner.",
        "Porque nextLine() ignora letras maiúsculas."
      ],
      answer: 0,
      explain: "nextInt() lê apenas os dígitos e deixa a quebra de linha no buffer; um sc.nextLine() extra limpa esse '\\n'."
    }
  },
  {
    id: "arrays-strings",
    module: "Dados",
    title: "Arrays e Strings",
    level: "base",
    minutes: 34,
    exam: true,
    summary: "Índices, length, foreach, String imutável, equals e StringBuilder.",
    body: [
      {type:"text", html:`
        <p>Arrays guardam vários valores do mesmo tipo. Os índices começam em <code>0</code> e o último índice é <code>length - 1</code>. Strings são objetos imutáveis: ao "alterar" uma String, crias outra.</p>
        <ul>
          <li>Array: <code>int[] nums = {1, 2, 3};</code></li>
          <li>Tamanho do array: <code>nums.length</code>, sem parênteses.</li>
          <li>Tamanho da String: <code>texto.length()</code>, com parênteses.</li>
          <li>Comparar texto: <code>a.equals(b)</code>, não <code>a == b</code>.</li>
          <li>Concatenação em ciclos: prefere <code>StringBuilder</code>.</li>
        </ul>`},
      {type:"code", title:"Arrays e Strings", code:`String frase = "Java é fixe";
System.out.println(frase.length());
System.out.println(frase.substring(0, 4)); // Java
System.out.println(frase.toUpperCase());

int[] notas = {12, 15, 9, 18};
int soma = 0;

for (int nota : notas) {
    soma += nota;
}

double media = (double) soma / notas.length;`},
      {type:"table", rows:[
        ["== em String", "Compara se é a mesma referência em memória."],
        [".equals", "Compara o conteúdo textual."],
        ["length", "Campo dos arrays."],
        ["length()", "Método de String."],
        ["StringBuilder", "Eficiente para construir texto repetidamente."]
      ]},
      {type:"exercise", id:"ex-arrays", prompt:"Cria um método que recebe um array de int e devolve o maior valor.", starter:`public class Main {
    static int maior(int[] valores) {
        int maior = valores[0];

        // percorre o array

        return maior;
    }
}`, checks:[
        {re:"static\\s+int\\s+maior\\s*\\(\\s*int\\[\\]\\s+valores\\s*\\)", msg:"Cria o método maior(int[] valores)."},
        {re:"valores\\[0\\]", msg:"Inicializa com o primeiro elemento."},
        {re:"for\\s*\\(", msg:"Percorre o array com for ou foreach."},
        {re:"if\\s*\\(", msg:"Compara para atualizar o maior."},
        {re:"return\\s+maior", msg:"Devolve a variável maior."}
      ], hint:"Começa em valores[0]. Para cada valor, se valor > maior, atualiza maior.", solution:`public class Main {
    static int maior(int[] valores) {
        int maior = valores[0]; // Assume o primeiro como referência inicial

        for (int i = 1; i < valores.length; i++) {
            if (valores[i] > maior) {
                maior = valores[i];
            }
        }

        return maior;
    }
}`}
    ],
    quiz: {
      q: "Qual é a forma correta de comparar duas Strings pelo conteúdo?",
      options: ["a.equals(b)", "a == b", "a = b", "equals(a, b)"],
      answer: 0,
      explain: "equals compara o conteúdo; == compara referências."
    }
  },
  {
    id: "matrizes-recursao",
    module: "Dados",
    title: "Matrizes (Arrays 2D) e Recursividade",
    level: "médio",
    minutes: 34,
    exam: true,
    summary: "Percorrer linhas e colunas (m.length vs m[i].length), caso base, passo recursivo e StackOverflowError.",
    body: [
      {type:"text", html:`
        <p>Em Java, uma <strong>matriz</strong> (<code>int[][] m</code>) é na verdade um array de arrays: <code>m.length</code> dá o número de linhas e <code>m[i].length</code> dá o número de colunas da linha <code>i</code>. Para percorrer todos os elementos usam-se dois ciclos <code>for</code> aninhados.</p>
        <p>Já a <strong>recursividade</strong> ocorre quando um método se chama a si próprio para resolver uma versão mais pequena do mesmo problema. Toda a função recursiva precisa obrigatoriamente de dois elementos:</p>
        <ul>
          <li><strong>Caso base:</strong> a condição simples onde o método pára de se chamar e devolve um valor direto.</li>
          <li><strong>Passo recursivo:</strong> a chamada a si próprio aproximando-se do caso base (ex.: <code>n - 1</code>).</li>
        </ul>`},
      {type:"callout", tone:"warn", html:"<strong>Atenção para exame:</strong> se o caso base faltar ou nunca for atingido (ex.: chamar <code>fatorial(-1)</code> sem guardar <code>n &lt;= 1</code>), a pilha de chamadas (call stack) enche e Java lança <code>StackOverflowError</code>."},
      {type:"code", title:"MatrizesERecursao.java", code:`public class MatrizesERecursao {
    static int somaMatriz(int[][] m) {
        int soma = 0;
        for (int i = 0; i < m.length; i++) {
            for (int j = 0; j < m[i].length; j++) {
                soma += m[i][j];
            }
        }
        return soma;
    }

    static int fatorial(int n) {
        if (n <= 1) {
            return 1; // caso base
        }
        return n * fatorial(n - 1); // passo recursivo
    }

    public static void main(String[] args) {
        int[][] tabela = { {1, 2, 3}, {4, 5, 6} };
        System.out.println("Soma: " + somaMatriz(tabela)); // 21
        System.out.println("5! = " + fatorial(5));         // 120
    }
}`},
      {type:"table", rows:[
        ["m.length", "Número de linhas da matriz."],
        ["m[i].length", "Número de colunas da linha i (suporta matrizes irregulares)."],
        ["Diagonal principal", "Elementos onde i == j numa matriz quadrada."],
        ["Caso base", "Condição de paragem obrigatória numa função recursiva."],
        ["StackOverflowError", "Erro quando a recursão não pára e esgota a pilha de chamadas."]
      ]},
      {type:"exercise", id:"ex-matriz-rec", prompt:"Implementa o método recursivo somaAte(int n) que devolve a soma 1 + 2 + ... + n (para n <= 0 devolve 0).", starter:`public class Recursao {
    static int somaAte(int n) {
        // escreve o caso base e o passo recursivo
    }
}`, checks:[
        {re:"static\\s+int\\s+somaAte\\s*\\(\\s*int\\s+n\\s*\\)", msg:"Mantém a assinatura static int somaAte(int n)."},
        {re:"if\\s*\\(\\s*n\\s*<=\\s*0|if\\s*\\(\\s*n\\s*<=\\s*1", msg:"Define o caso base (ex.: if (n <= 0) return 0;)."},
        {re:"somaAte\\s*\\(\\s*n\\s*-\\s*1\\s*\\)", msg:"Faz a chamada recursiva somaAte(n - 1)."},
        {re:"return", msg:"Devolve o resultado com return."}
      ], hint:"if (n <= 0) return 0; return n + somaAte(n - 1);", solution:`public class Recursao {
    static int somaAte(int n) {
        // Caso base: pára a recursão
        if (n <= 0) {
            return 0;
        }
        // Passo recursivo: reduz n até chegar a 0
        return n + somaAte(n - 1);
    }
}`}
    ],
    quiz: {
      q: "Numa matriz int[][] m = new int[3][5];, quanto valem m.length e m[0].length?",
      options: ["3 e 5", "5 e 3", "15 e 5", "3 e 15"],
      answer: 0,
      explain: "m.length é o número de linhas (3) e m[0].length é o número de colunas da primeira linha (5)."
    }
  },
  {
    id: "poo",
    module: "POO",
    title: "Classes, objetos e encapsulamento",
    level: "médio",
    minutes: 36,
    exam: true,
    summary: "A base de programação orientada a objetos: estado, comportamento, construtores e getters/setters.",
    body: [
      {type:"text", html:`
        <p>Uma classe é um molde. Um objeto e uma instância desse molde. Em Java, POO organiza código em entidades com <strong>estado</strong> (atributos) e <strong>comportamento</strong> (métodos).</p>
        <ul>
          <li>Atributos devem normalmente ser <code>private</code>.</li>
          <li>Construtor inicializa o objeto.</li>
          <li>Getters e setters controlam acesso e validação.</li>
          <li><code>this</code> refere-se ao objeto atual.</li>
          <li><code>toString()</code> dá uma representação textual útil.</li>
        </ul>`},
      {type:"code", title:"Classe simples", code:`public class Aluno {
    private String nome;
    private double media;

    public Aluno(String nome, double media) {
        this.nome = nome;
        setMedia(media);
    }

    public String getNome() {
        return nome;
    }

    public double getMedia() {
        return media;
    }

    public void setMedia(double media) {
        if (media < 0 || media > 20) {
            throw new IllegalArgumentException("Média inválida");
        }
        this.media = media;
    }

    public boolean isAprovado() {
        return media >= 9.5;
    }

    @Override
    public String toString() {
        return nome + " (" + media + ")";
    }
}`},
      {type:"callout", tone:"good", html:"Encapsulamento não é só por bonito: protege invariantes. Exemplo: uma nota nunca deve ficar abaixo de 0 nem acima de 20."},
      {type:"exercise", id:"ex-poo", prompt:"Cria uma classe ContaBancaria com saldo privado, construtor, getSaldo e depositar(double valor) que só aceita valores positivos.", starter:`public class ContaBancaria {
    private double saldo;

    public ContaBancaria(double saldoInicial) {

    }

    public double getSaldo() {

    }

    public void depositar(double valor) {

    }
}`, checks:[
        {re:"private\\s+double\\s+saldo", msg:"O saldo deve ser privado."},
        {re:"ContaBancaria\\s*\\(\\s*double\\s+saldoInicial\\s*\\)", msg:"Cria o construtor."},
        {re:"double\\s+getSaldo\\s*\\(", msg:"Cria getSaldo."},
        {re:"void\\s+depositar\\s*\\(\\s*double\\s+valor\\s*\\)", msg:"Cria depositar(double valor)."},
        {re:"valor\\s*>\\s*0|valor\\s*<=\\s*0", msg:"Valida se o valor é positivo."}
      ], hint:"No depositar: if (valor > 0) saldo += valor;", solution:`public class ContaBancaria {
    private double saldo;

    public ContaBancaria(double saldoInicial) {
        // Garante que o saldo nunca começa negativo
        this.saldo = Math.max(0, saldoInicial);
    }

    public double getSaldo() {
        return saldo;
    }

    public void depositar(double valor) {
        // Só aceita depósitos positivos
        if (valor > 0) {
            saldo += valor;
        }
    }
}`}
    ],
    quiz: {
      q: "Porque se usam atributos private?",
      options: ["Para controlar acesso e proteger o estado do objeto.", "Para ficarem mais rápidos.", "Para não ocuparem memória.", "Para só existirem em static."],
      answer: 0,
      explain: "Atributos private permitem validar alterações através de métodos públicos."
    }
  },
  {
    id: "heranca",
    module: "POO",
    title: "Herança, polimorfismo e interfaces",
    level: "médio",
    minutes: 42,
    exam: true,
    summary: "extends, implements, override, classes abstratas e desenho orientado a objetos.",
    body: [
      {type:"text", html:`
        <p>Herança permite especializar uma classe. Polimorfismo permite tratar objetos diferentes através de um tipo comum. Interfaces definem contratos.</p>
        <ul>
          <li><code>extends</code>: uma classe herda de outra.</li>
          <li><code>implements</code>: uma classe cumpre uma interface.</li>
          <li><code>@Override</code>: indica que estas a redefinir um método.</li>
          <li><code>super</code>: chama construtor/método da superclasse.</li>
          <li>Java só permite herdar de uma classe, mas várias interfaces.</li>
        </ul>`},
      {type:"code", title:"Polimorfismo", code:`abstract class Forma {
    abstract double area();
}

class Retangulo extends Forma {
    private double largura;
    private double altura;

    Retangulo(double largura, double altura) {
        this.largura = largura;
        this.altura = altura;
    }

    @Override
    double area() {
        return largura * altura;
    }
}

interface Desenhavel {
    void desenhar();
}

Forma f = new Retangulo(4, 3);
System.out.println(f.area()); // 12.0`},
      {type:"table", rows:[
        ["Classe abstrata", "Pode ter estado, construtores e métodos abstratos/concretos."],
        ["Interface", "Contrato de comportamento; ideal para capacidades."],
        ["Override", "Mesma assinatura, comportamento especializado."],
        ["Overload", "Mesmo nome, parâmetros diferentes."],
        ["Polimorfismo", "Variável de tipo geral aponta para objeto específico."]
      ]},
      {type:"callout", tone:"warn", html:"Erro comum: confundir overload com override. Overload muda parâmetros. Override redefine método herdado com a mesma assinatura."},
      {type:"exercise", id:"ex-heranca", prompt:"Cria uma interface Pagavel com o método calcularPagamento(), e uma classe Funcionario que a implementa.", starter:`interface Pagavel {

}

class Funcionario implements Pagavel {
    private double salario;

    public Funcionario(double salario) {
        this.salario = salario;
    }

}`, checks:[
        {re:"interface\\s+Pagavel", msg:"Cria a interface Pagavel."},
        {re:"double\\s+calcularPagamento\\s*\\(\\s*\\)", msg:"A interface deve declarar calcularPagamento()."},
        {re:"class\\s+Funcionario\\s+implements\\s+Pagavel", msg:"Funcionario deve implementar Pagavel."},
        {re:"@Override", msg:"Usa @Override no método implementado."},
        {re:"return\\s+salario", msg:"Devolve o salário no pagamento."}
      ], hint:"Na interface: double calcularPagamento(); Na classe: @Override public double calcularPagamento() { return salario; }", solution:`interface Pagavel {
    double calcularPagamento();
}

class Funcionario implements Pagavel {
    private double salario;

    public Funcionario(double salario) {
        this.salario = salario;
    }

    @Override
    public double calcularPagamento() {
        return salario;
    }
}`}
    ],
    quiz: {
      q: "Uma classe Java pode implementar quantas interfaces?",
      options: ["Várias", "Apenas uma", "Nenhuma", "Duas no máximo"],
      answer: 0,
      explain: "Java permite herdar de uma classe, mas implementar várias interfaces."
    }
  },
  {
    id: "equals-comparable",
    module: "POO",
    title: "equals, hashCode, Comparable e Comparator",
    level: "médio",
    minutes: 32,
    exam: true,
    summary: "Contrato equals/hashCode para HashSet/HashMap, Comparable<T> (compareTo) vs Comparator.",
    body: [
      {type:"text", html:`
        <p>Quando crias classes próprias (como <code>Aluno</code> ou <code>Produto</code>) e queres compará-las, guardá-las num <code>HashSet</code>/<code>HashMap</code> ou ordená-las com <code>Collections.sort</code> / <code>List.sort</code>, tens de dominar dois contratos essenciais de Java:</p>
        <ul>
          <li><strong><code>equals(Object o)</code> e <code>hashCode()</code>:</strong> se dois objetos são iguais segundo <code>equals</code>, <strong>têm obrigatoriamente de devolver o mesmo <code>hashCode()</code></strong>. Se redefinires só <code>equals</code>, um <code>HashSet</code> ou <code>HashMap</code> pode falhar na pesquisa e aceitar duplicados!</li>
          <li><strong><code>Comparable&lt;T&gt;</code>:</strong> define a <em>ordem natural</em> da classe através do método <code>compareTo(T outro)</code> (devolve negativo se menor, 0 se igual, positivo se maior).</li>
          <li><strong><code>Comparator&lt;T&gt;</code>:</strong> define critérios de ordenação alternativos fora da classe (ex.: ordenar por nome ou por preço decrescente com <code>Comparator.comparing(...)</code>).</li>
        </ul>`},
      {type:"callout", tone:"warn", html:"<strong>Armadilha clássica:</strong> em <code>compareTo</code>, evita fazer <code>this.id - outro.id</code> se os números puderem causar overflow; prefere sempre <code>Integer.compare(this.id, outro.id)</code> ou <code>Double.compare(this.nota, outro.nota)</code>."},
      {type:"code", title:"AlunoOrdenavel.java", code:`import java.util.*;

class Aluno implements Comparable<Aluno> {
    private final int numero;
    private final String nome;
    private final double media;

    public Aluno(int numero, String nome, double media) {
        this.numero = numero;
        this.nome = nome;
        this.media = media;
    }

    public String getNome() { return nome; }
    public double getMedia() { return media; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Aluno outro)) return false;
        return this.numero == outro.numero;
    }

    @Override
    public int hashCode() {
        return Objects.hash(numero);
    }

    @Override
    public int compareTo(Aluno outro) {
        return Double.compare(this.media, outro.media); // ordem natural por média
    }
}

// Ordenação alternativa com Comparator:
// lista.sort(Comparator.comparing(Aluno::getNome));`},
      {type:"table", rows:[
        ["equals(Object o)", "Define igualdade lógica entre dois objetos (atenção ao parâmetro ser Object)."],
        ["hashCode()", "Tem de ser coerente com equals para HashSet e HashMap funcionarem."],
        ["Comparable<T>", "Implementado na própria classe (ordem natural) via compareTo(T outro)."],
        ["Comparator<T>", "Critério externo/flexível passado a list.sort(...) ou Collections.sort(...)."],
        ["Objects.hash(...)", "Forma segura e concisa de gerar hashCode a partir dos campos-chave."]
      ]},
      {type:"exercise", id:"ex-comparable", prompt:"Implementa Comparable<Produto> na classe Produto para ordenar por preco crescente usando Double.compare.", starter:`class Produto implements Comparable<Produto> {
    private double preco;

    public Produto(double preco) {
        this.preco = preco;
    }

    // implementa compareTo(Produto outro)
}`, checks:[
        {re:"implements\\s+Comparable\\s*<\\s*Produto\\s*>", msg:"A classe deve implementar Comparable<Produto>."},
        {re:"public\\s+int\\s+compareTo\\s*\\(\\s*Produto\\s+\\w+\\s*\\)", msg:"Define public int compareTo(Produto outro)."},
        {re:"Double\\.compare\\s*\\(", msg:"Usa Double.compare(...) para comparar os preços de forma segura."},
        {re:"return", msg:"Devolve o inteiro de comparação com return."}
      ], hint:"@Override public int compareTo(Produto outro) { return Double.compare(this.preco, outro.preco); }", solution:`class Produto implements Comparable<Produto> {
    private double preco;

    public Produto(double preco) {
        this.preco = preco;
    }

    @Override
    public int compareTo(Produto outro) {
        // Ordem crescente segura para valores double
        return Double.compare(this.preco, outro.preco);
    }
}`}
    ],
    quiz: {
      q: "O que acontece se redefinires equals() numa classe mas esqueceres de redefinir hashCode()?",
      options: [
        "Coleções baseadas em hash (HashSet, HashMap) podem não reconhecer dois objetos iguais.",
        "O código não compila porque hashCode() é obrigatório em todas as classes.",
        "List.sort() deixa de funcionar.",
        "O operador == passa a chamar equals() automaticamente."
      ],
      answer: 0,
      explain: "HashSet e HashMap usam primeiro hashCode() para escolher o bucket; se objetos iguais tiverem hashes diferentes, ficam em buckets distintos."
    }
  },
  {
    id: "exceptions-files",
    module: "Robustez",
    title: "Exceções e ficheiros",
    level: "médio",
    minutes: 38,
    exam: true,
    summary: "try/catch/finally, checked vs unchecked, try-with-resources e leitura de ficheiros.",
    body: [
      {type:"text", html:`
        <p>Exceções representam situações anormais. O objetivo é lidar com erros sem espalhar verificações confusas por todo o código.</p>
        <ul>
          <li><code>try</code>: bloco que pode falhar.</li>
          <li><code>catch</code>: trata um tipo de exceção.</li>
          <li><code>finally</code>: corre no fim, mesmo com erro.</li>
          <li><code>throw</code>: lança uma exceção.</li>
          <li><code>throws</code>: declara que o método pode lançar.</li>
          <li>Try-with-resources fecha recursos automaticamente.</li>
        </ul>`},
      {type:"code", title:"Validação e ficheiros", code:`public static int dividir(int a, int b) {
    if (b == 0) {
        throw new IllegalArgumentException("Divisor não pode ser zero");
    }
    return a / b;
}

try {
    List<String> linhas = Files.readAllLines(Path.of("dados.txt"));
    for (String linha : linhas) {
        System.out.println(linha);
    }
} catch (IOException e) {
    System.out.println("Erro ao ler ficheiro: " + e.getMessage());
}`},
      {type:"table", rows:[
        ["Checked exception", "O compilador obriga a tratar ou declarar. Ex: IOException."],
        ["Unchecked exception", "RuntimeException; o compilador não obriga. Ex: NullPointerException."],
        ["finally", "Útil para limpeza, embora try-with-resources seja preferível para recursos."],
        ["throw", "Lançar exceção agora."],
        ["throws", "Avisar que o método pode lançar."]
      ]},
      {type:"exercise", id:"ex-exceptions", prompt:"Cria um método validarIdade(int idade) que lança IllegalArgumentException se idade for negativa.", starter:`public class Main {
    static void validarIdade(int idade) {

    }
}`, checks:[
        {re:"static\\s+void\\s+validarIdade\\s*\\(\\s*int\\s+idade\\s*\\)", msg:"Cria o método validarIdade(int idade)."},
        {re:"idade\\s*<\\s*0", msg:"Verifica se a idade é negativa."},
        {re:"throw\\s+new\\s+IllegalArgumentException", msg:"Lança IllegalArgumentException."}
      ], hint:"if (idade < 0) throw new IllegalArgumentException(\"Idade inválida\");", solution:`public class Main {
    static void validarIdade(int idade) {
        // Rejeita valores negativos lançando exceção unchecked
        if (idade < 0) {
            throw new IllegalArgumentException("Idade inválida: " + idade);
        }
    }
}`}
    ],
    quiz: {
      q: "Qual exceção é checked?",
      options: ["IOException", "NullPointerException", "ArithmeticException", "IllegalArgumentException"],
      answer: 0,
      explain: "IOException é checked; o compilador exige tratamento ou declaração."
    }
  },
  {
    id: "collections-generics",
    module: "Dados",
    title: "Collections e generics",
    level: "médio",
    minutes: 45,
    exam: true,
    summary: "ArrayList, HashSet, HashMap, iteração, equals/hashCode e tipos genéricos.",
    body: [
      {type:"text", html:`
        <p>Collections são estruturas prontas para guardar grupos de objetos. Generics dão segurança de tipos: <code>List&lt;String&gt;</code> só aceita Strings.</p>
        <ul>
          <li><code>List</code>: mantém ordem e aceita repetidos.</li>
          <li><code>Set</code>: não aceita repetidos.</li>
          <li><code>Map</code>: pares chave/valor.</li>
          <li><code>ArrayList</code>: acesso rápido por índice.</li>
          <li><code>HashMap</code>/<code>HashSet</code>: dependem de <code>equals</code> e <code>hashCode</code>.</li>
        </ul>`},
      {type:"code", title:"Collections essenciais", code:`List<String> nomes = new ArrayList<>();
nomes.add("Ana");
nomes.add("Rui");
nomes.remove("Ana");

Set<Integer> numeros = new HashSet<>();
numeros.add(10);
numeros.add(10); // repetido, fica só um

Map<String, Integer> notas = new HashMap<>();
notas.put("Ana", 16);
notas.put("Rui", 13);

for (Map.Entry<String, Integer> entrada : notas.entrySet()) {
    System.out.println(entrada.getKey() + ": " + entrada.getValue());
}`},
      {type:"table", rows:[
        ["Array", "Tamanho fixo, tipo unico, muito simples."],
        ["ArrayList", "Tamanho dinamico, bom para listas."],
        ["HashSet", "Unicos, sem ordem garantida."],
        ["HashMap", "Pesquisa por chave."],
        ["Generics", "Evitam casts e erros de tipo."]
      ]},
      {type:"exercise", id:"ex-collections", prompt:"Cria um Map<String, Integer> com nomes e notas, adiciona 2 alunos e imprime os aprovados.", starter:`import java.util.*;

public class Main {
    public static void main(String[] args) {

    }
}`, checks:[
        {re:"Map\\s*<\\s*String\\s*,\\s*Integer\\s*>", msg:"Usa Map<String, Integer>."},
        {re:"new\\s+HashMap\\s*<", msg:"Cria um HashMap."},
        {re:"\\.put\\s*\\(", msg:"Adiciona alunos com put."},
        {re:"entrySet\\s*\\(", msg:"Percorre com entrySet."},
        {re:">=\\s*10|>=\\s*9\\.5", msg:"Filtra aprovados por nota."}
      ], hint:"for (Map.Entry<String, Integer> e : notas.entrySet()) { if (e.getValue() >= 10) ... }", solution:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> notas = new HashMap<>();
        notas.put("Ana", 16);
        notas.put("Rui", 8);
        notas.put("Mia", 14);

        // Percorre os pares chave -> valor com entrySet()
        for (Map.Entry<String, Integer> e : notas.entrySet()) {
            if (e.getValue() >= 10) {
                System.out.println(e.getKey() + ": " + e.getValue());
            }
        }
    }
}`}
    ],
    quiz: {
      q: "Qual collection deve ser escolhida para guardar pares numeroAluno -> nota?",
      options: ["Map", "Set", "Queue", "StringBuilder"],
      answer: 0,
      explain: "Map é a estrutura para associar chaves a valores."
    }
  },
  {
    id: "lambdas-streams",
    module: "Java moderno",
    title: "Lambdas, streams e Optional",
    level: "avançado",
    minutes: 40,
    exam: false,
    summary: "Programação funcional em Java: filter, map, collect, reduce e Optional.",
    body: [
      {type:"text", html:`
        <p>Lambdas são funções curtas passadas como valor. Streams permitem processar collections em pipeline. Nem todas as cadeiras exigem isto, mas ajuda muito em código moderno.</p>
        <ul>
          <li><code>filter</code>: fica só com elementos que cumprem uma condição.</li>
          <li><code>map</code>: transforma cada elemento.</li>
          <li><code>sorted</code>: ordena.</li>
          <li><code>collect</code>/<code>toList</code>: transforma stream em collection.</li>
          <li><code>Optional</code>: representa valor que pode não existir.</li>
        </ul>`},
      {type:"code", title:"Stream pipeline", code:`record Aluno(String nome, double media) {}

List<Aluno> alunos = List.of(
    new Aluno("Ana", 16),
    new Aluno("Rui", 8),
    new Aluno("Mia", 14)
);

List<String> aprovados = alunos.stream()
    .filter(a -> a.media() >= 9.5)
    .map(Aluno::nome)
    .sorted()
    .toList();

Optional<Aluno> melhor = alunos.stream()
    .max(Comparator.comparingDouble(Aluno::media));`},
      {type:"callout", tone:"warn", html:"Streams são bons para transformações. Para logica com muitos passos, efeitos laterais ou debug dificil, um ciclo normal pode ser mais claro."},
      {type:"exercise", id:"ex-streams", prompt:"Dada uma List<Integer>, usa stream para obter apenas os pares ao quadrado.", starter:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> nums = List.of(1, 2, 3, 4, 5, 6);

    }
}`, checks:[
        {re:"\\.stream\\s*\\(", msg:"Usa stream()."},
        {re:"\\.filter\\s*\\(", msg:"Usa filter para pares."},
        {re:"%\\s*2\\s*==\\s*0", msg:"Testa números pares."},
        {re:"\\.map\\s*\\(", msg:"Usa map para elevar ao quadrado."},
        {re:"\\.toList\\s*\\(|Collectors\\.toList", msg:"Recolhe para lista."}
      ], hint:"nums.stream().filter(n -> n % 2 == 0).map(n -> n * n).toList();", solution:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> nums = List.of(1, 2, 3, 4, 5, 6);

        // Filtra os pares, eleva ao quadrado e recolhe numa nova lista
        List<Integer> resultado = nums.stream()
            .filter(n -> n % 2 == 0)
            .map(n -> n * n)
            .toList();

        System.out.println(resultado); // [4, 16, 36]
    }
}`}
    ],
    quiz: {
      q: "O que faz map numa stream?",
      options: ["Transforma cada elemento.", "Remove elementos repetidos.", "Fecha a stream.", "Ordena a lista original."],
      answer: 0,
      explain: "map aplica uma função a cada elemento e produz uma stream transformada."
    }
  },
  {
    id: "testes-debug",
    module: "Qualidade",
    title: "Debug, testes e leitura de erros",
    level: "médio",
    minutes: 32,
    exam: false,
    summary: "Como encontrar bugs, ler stack traces, testar métodos e ganhar confiança.",
    body: [
      {type:"text", html:`
        <p>Uma parte enorme de passar a Java é saber perceber porque o código falhou. Lembra-te: a primeira linha importante do erro costuma dizer o tipo de exceção; as linhas seguintes dizem onde aconteceu.</p>
        <ul>
          <li>Usa breakpoints para ver valores em tempo real.</li>
          <li>Testa métodos pequenos isoladamente.</li>
          <li>Escreve casos normais, limites e casos inválidos.</li>
          <li>Para cada bug, pergunta: valor errado, condição errada, índice errado ou objeto null?</li>
        </ul>`},
      {type:"code", title:"Teste JUnit 5", code:`import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class CalculadoraTest {
    @Test
    void somaDoisNumeros() {
        assertEquals(7, Calculadora.soma(3, 4));
    }

    @Test
    void divisaoPorZeroLancaErro() {
        assertThrows(IllegalArgumentException.class, () -> {
            Calculadora.dividir(10, 0);
        });
    }
}`},
      {type:"table", rows:[
        ["NullPointerException", "Tentaste usar um objeto que está null."],
        ["ArrayIndexOutOfBoundsException", "Índice fora do array."],
        ["ClassCastException", "Cast inválido."],
        ["NumberFormatException", "Converter texto para número falhou."],
        ["Stack trace", "Caminho de chamadas ate ao erro."]
      ]},
      {type:"exercise", id:"ex-debug", prompt:"Escreve dois testes mentais para um método int soma(int a, int b): um caso normal e um caso com números negativos.", starter:`// Não precisas de compilar aqui. Escreve como comentários.
// Caso normal:
// Caso com negativos:
`, checks:[
        {re:"soma\\s*\\(", msg:"Menciona chamadas ao método soma."},
        {re:"-", msg:"Inclui pelo menos um número negativo."},
        {re:"=", msg:"Indica o resultado esperado."}
      ], keepComments: true, hint:"Exemplo: soma(2, 3) = 5 e soma(-2, 5) = 3.", solution:`// Caso normal (dois positivos):
// soma(2, 3) = 5

// Caso com números negativos:
// soma(-4, 7) = 3
// soma(-5, -3) = -8`}
    ],
    quiz: {
      q: "O que indica uma NullPointerException?",
      options: ["Foi usado um objeto que estava null.", "Um array está cheio.", "Falta importar uma classe.", "O compilador não encontrou o main."],
      answer: 0,
      explain: "Acontece quando chamas método/acesso num objeto sem instância."
    }
  },
  {
    id: "exame",
    module: "Preparação",
    title: "Treino de exame e padrões de resposta",
    level: "avançado",
    minutes: 50,
    exam: true,
    summary: "Exercícios típicos: classes, algoritmos, collections e perguntas teóricas.",
    body: [
      {type:"text", html:`
        <p>Em exame, não comeces logo a escrever tudo. Primeiro identifica entradas, saídas, estados e regras. Depois escreve a solução mais simples correta.</p>
        <ol>
          <li><strong>Algoritmos:</strong> inicializa acumuladores, percorre dados, atualiza resultado, devolve.</li>
          <li><strong>Classes:</strong> atributos private, construtor, getters, métodos de dominio, validação.</li>
          <li><strong>Herança:</strong> superclasse com comum, subclasses com especialização, override.</li>
          <li><strong>Collections:</strong> escolhe List/Set/Map pela pergunta, não por habito.</li>
          <li><strong>Teoria:</strong> define conceito, mostra quando usar, aponta uma armadilha.</li>
        </ol>`},
      {type:"callout", tone:"good", html:"Padrão para responder teoria: 'X é ...; usa-se quando ...; em Java escreve-se ...; cuidado com ...'. Isto dá respostas completas sem floreados."},
      {type:"code", title:"Exercício classico completo", code:`class Produto {
    private String nome;
    private double preco;

    public Produto(String nome, double preco) {
        this.nome = nome;
        setPreco(preco);
    }

    public String getNome() {
        return nome;
    }

    public double getPreco() {
        return preco;
    }

    public void setPreco(double preco) {
        if (preco < 0) {
            throw new IllegalArgumentException("Preço inválido");
        }
        this.preco = preco;
    }
}

class Loja {
    private List<Produto> produtos = new ArrayList<>();

    public void adicionar(Produto p) {
        if (p != null) {
            produtos.add(p);
        }
    }

    public Produto maisCaro() {
        if (produtos.isEmpty()) {
            return null;
        }

        Produto melhor = produtos.get(0);
        for (Produto p : produtos) {
            if (p.getPreco() > melhor.getPreco()) {
                melhor = p;
            }
        }
        return melhor;
    }
}`},
      {type:"table", rows:[
        ["Antes de entregar", "Compila mentalmente: braces, ;, nomes iguais, imports."],
        ["Arrays", "Nunca uses índice igual ao length."],
        ["Objetos", "Verifica null quando a pergunta permitir ausencia."],
        ["Overrides", "Assinatura tem de bater certo."],
        ["Collections", "Importa java.util.* se necessário."]
      ]},
      {type:"exercise", id:"ex-exame", prompt:"Implementa um método contarAprovados(List<Aluno> alunos) que devolve quantos alunos tem média >= 9.5.", starter:`import java.util.*;

class Aluno {
    private double media;

    public Aluno(double media) {
        this.media = media;
    }

    public double getMedia() {
        return media;
    }
}

class Turma {
    public static int contarAprovados(List<Aluno> alunos) {

    }
}`, checks:[
        {re:"int\\s+contarAprovados\\s*\\(\\s*List\\s*<\\s*Aluno\\s*>\\s+alunos\\s*\\)", msg:"A assinatura deve receber List<Aluno> e devolver int."},
        {re:"int\\s+\\w+\\s*=\\s*0", msg:"Cria um contador inicializado a 0."},
        {re:"for\\s*\\(", msg:"Percorre a lista."},
        {re:"getMedia\\s*\\(\\s*\\)\\s*>=\\s*9\\.5", msg:"Verifica média >= 9.5."},
        {re:"return", msg:"Devolve o contador."}
      ], hint:"int total = 0; for (Aluno a : alunos) { if (a.getMedia() >= 9.5) total++; } return total;", solution:`import java.util.*;

class Aluno {
    private double media;

    public Aluno(double media) {
        this.media = media;
    }

    public double getMedia() {
        return media;
    }
}

class Turma {
    public static int contarAprovados(List<Aluno> alunos) {
        int total = 0;
        // Percorre a lista e conta quem tem média >= 9.5
        for (Aluno a : alunos) {
            if (a != null && a.getMedia() >= 9.5) {
                total++;
            }
        }
        return total;
    }
}`}
    ],
    quiz: {
      q: "Num exercício de classe em exame, qual é uma boa prática quase sempre esperada?",
      options: ["Atributos private e construtor.", "Todos os atributos public.", "Tudo static.", "Não usar métodos."],
      answer: 0,
      explain: "Encapsulamento com atributos private, construtor e métodos e um padrão esperado em POO."
    }
  }
];

const checklist = [
  "Sei explicar JDK, JVM, bytecode e método main.",
  "Domino tipos primitivos, String, operadores e casts.",
  "Sei usar Scanner com Locale.US e evitar o bug de nextInt() + nextLine().",
  "Consigo escrever if/switch/for/while e percorrer matrizes 2D sem erros de índices.",
  "Consigo criar métodos com parâmetros, return e recursividade com caso base.",
  "Sei percorrer arrays e comparar Strings com equals.",
  "Sei criar classes com private, construtor, getters e validação.",
  "Percebo herança, interfaces, override, overload e polimorfismo.",
  "Domino o contrato equals/hashCode e ordenar com Comparable e Comparator.",
  "Consigo tratar exceções e ler uma stack trace simples.",
  "Sei escolher List, Set ou Map e usar generics.",
  "Consigo resolver um exercício completo em papel sem IDE."
];

const flashcards = [
  ["O que é a JVM?", "A máquina virtual que executa bytecode Java no sistema onde o programa corre."],
  ["Quando usar equals em vez de ==?", "Para comparar conteúdo de objetos, especialmente Strings."],
  ["Qual é o último índice de um array?", "array.length - 1."],
  ["O que faz static?", "Pertence à classe, não a uma instância específica."],
  ["Override vs overload?", "Override redefine método herdado com mesma assinatura; overload usa mesmo nome com parâmetros diferentes."],
  ["List vs Set vs Map?", "List guarda sequência, Set guarda únicos, Map associa chave a valor."],
  ["Checked vs unchecked exception?", "Checked exige tratamento/declaração; unchecked deriva de RuntimeException e não obriga no compilador."],
  ["O que é encapsulamento?", "Esconder estado interno e expor operações controladas por métodos."],
  ["Porque falha nextLine() depois de nextInt()?", "Porque nextInt() deixa o '\\n' no buffer; o nextLine() seguinte consome esse '\\n' e devolve string vazia."],
  ["Para que serve sc.useLocale(Locale.US)?", "Para garantir que nextDouble() aceita ponto decimal (ex.: 15.5) independentemente do sistema."],
  ["Numa matriz int[][] m, qual a diferença entre m.length e m[i].length?", "m.length é o número de linhas; m[i].length é o número de colunas da linha i."],
  ["O que causa StackOverflowError?", "Recursividade sem caso base ou sem aproximação ao caso base, esgotando a pilha de chamadas."],
  ["Qual é o contrato entre equals() e hashCode()?", "Se a.equals(b) é true, então a.hashCode() tem obrigatoriamente de ser igual a b.hashCode()."],
  ["Diferença entre Comparable e Comparator?", "Comparable define a ordem natural dentro da classe (compareTo); Comparator define critérios externos de ordenação."],
  ["Porque usar try-with-resources em ficheiros?", "Porque fecha automaticamente os recursos (AutoCloseable) ao sair do bloco, mesmo se ocorrer uma exceção."]
];

const javaExamBank = [
  {
    q: "Qual é o output deste código Java?",
    code: `int a = 9;\nint b = 2;\ndouble r = a / b;\nSystem.out.println(r);`,
    options: ["4.0", "4.5", "4", "Erro de compilação"],
    answer: 0,
    explain: "a / b é divisão inteira (9 / 2 = 4); só depois o 4 é promovido a double, imprimindo 4.0.",
    lessonId: "sintaxe"
  },
  {
    q: "O que imprime o código seguinte?",
    code: `String s1 = new String("Java");\nString s2 = new String("Java");\nSystem.out.println((s1 == s2) + " " + s1.equals(s2));`,
    options: ["false true", "true true", "false false", "true false"],
    answer: 0,
    explain: "new String(...) cria duas referências distintas (== dá false), mas equals() compara o conteúdo (true).",
    lessonId: "arrays-strings"
  },
  {
    q: "Qual é o bug clássico neste ciclo?",
    code: `int[] v = {10, 20, 30};\nfor (int i = 0; i <= v.length; i++) {\n    System.out.println(v[i]);\n}`,
    options: ["Lança ArrayIndexOutOfBoundsException quando i == 3.", "Não imprime o primeiro elemento.", "Entra em ciclo infinito.", "Não compila porque v.length precisa de parênteses."],
    answer: 0,
    explain: "Os índices válidos são 0, 1 e 2. Usar i <= v.length tenta aceder a v[3], fora dos limites.",
    lessonId: "controlo"
  },
  {
    q: "O que acontece ao executar este método com String?",
    code: `String s = "java";\ns.toUpperCase();\nSystem.out.println(s);`,
    options: ["Imprime java", "Imprime JAVA", "Lança NullPointerException", "Erro de compilação"],
    answer: 0,
    explain: "Strings em Java são imutáveis: toUpperCase() devolve uma nova String que não foi guardada em s.",
    lessonId: "arrays-strings"
  },
  {
    q: "Qual é o output deste código com passagem de parâmetros?",
    code: `static void dobrar(int x) {\n    x = x * 2;\n}\n// no main:\nint n = 5;\ndobrar(n);\nSystem.out.println(n);`,
    options: ["5", "10", "0", "Erro de compilação"],
    answer: 0,
    explain: "Java passa primitivos por cópia de valor; alterar x dentro do método não altera n no main.",
    lessonId: "metodos"
  },
  {
    q: "Qual é o output deste exemplo de polimorfismo?",
    code: `class Animal { String som() { return "..."; } }\nclass Cao extends Animal {\n    @Override String som() { return "Au"; }\n}\nAnimal a = new Cao();\nSystem.out.println(a.som());`,
    options: ["Au", "...", "Erro de compilação", "ClassCastException"],
    answer: 0,
    explain: "Em tempo de execução, Java chama o método sobrescrito da instância real (Cao), imprimindo Au.",
    lessonId: "heranca"
  },
  {
    q: "Quantos elementos ficam no HashSet no final?",
    code: `Set<String> tags = new HashSet<>();\ntags.add("POO");\ntags.add("Java");\ntags.add("POO");\nSystem.out.println(tags.size());`,
    options: ["2", "3", "1", "Lança exceção por duplicado"],
    answer: 0,
    explain: "Set não guarda elementos duplicados; o segundo \"POO\" é ignorado, ficando tamanho 2.",
    lessonId: "collections-generics"
  },
  {
    q: "O que imprime este bloco try / catch / finally?",
    code: `try {\n    int x = 10 / 0;\n    System.out.print("A");\n} catch (ArithmeticException e) {\n    System.out.print("B");\n} finally {\n    System.out.print("C");\n}`,
    options: ["BC", "ABC", "B", "AC"],
    answer: 0,
    explain: "10 / 0 lança ArithmeticException (salta o A), executa catch (B) e executa sempre finally (C).",
    lessonId: "exceptions-files"
  },
  {
    q: "Qual é o erro neste trecho de encapsulamento?",
    code: `class Conta {\n    private double saldo;\n    public Conta(double saldo) {\n        saldo = saldo;\n    }\n}`,
    options: ["Falta this.saldo = saldo; o atributo fica a 0.0.", "O construtor tem de devolver void.", "private impede o construtor de aceder a saldo.", "double não pode ser usado em construtores."],
    answer: 0,
    explain: "Sem this., o parâmetro oculta o atributo (shadowing) e atribui-se a si mesmo, deixando o atributo a 0.0.",
    lessonId: "poo"
  },
  {
    q: "O que devolve este pipeline de Stream?",
    code: `List<Integer> res = List.of(1, 2, 3, 4).stream()\n    .filter(n -> n % 2 == 0)\n    .map(n -> n + 1)\n    .toList();`,
    options: ["[3, 5]", "[2, 4]", "[2, 3, 4, 5]", "[1, 3]"],
    answer: 0,
    explain: "filter fica com [2, 4] e map soma 1 a cada elemento, produzindo [3, 5].",
    lessonId: "lambdas-streams"
  },
  {
    q: "Se o utilizador escrever 20, carregar Enter e depois escrever Ana Silva, o que fica em nome?",
    code: `int idade = sc.nextInt();\nString nome = sc.nextLine();`,
    options: ["\"\" (string vazia)", "\"Ana Silva\"", "\"20\"", "null"],
    answer: 0,
    explain: "nextInt() deixa o '\\n' no buffer; o nextLine() imediato lê apenas esse '\\n' e devolve \"\".",
    lessonId: "scanner-io"
  },
  {
    q: "Qual é o output deste método recursivo?",
    code: `static int f(int n) {\n    if (n <= 1) return 1;\n    return n + f(n - 1);\n}\nSystem.out.println(f(4));`,
    options: ["10", "24", "9", "4"],
    answer: 0,
    explain: "f(4) = 4 + 3 + 2 + 1 = 10 (é soma recursiva, não multiplicação).",
    lessonId: "matrizes-recursao"
  },
  {
    q: "Quanto imprime este código com uma matriz 2D irregular?",
    code: `int[][] m = { {1, 2}, {3, 4, 5} };\nSystem.out.println(m.length + " " + m[1].length);`,
    options: ["2 3", "3 2", "2 2", "5 3"],
    answer: 0,
    explain: "A matriz tem 2 linhas (m.length == 2) e a linha de índice 1 tem 3 colunas (m[1].length == 3).",
    lessonId: "matrizes-recursao"
  },
  {
    q: "Qual é o output quando passamos um array a um método?",
    code: `static void alterar(int[] v) { v[0] = 99; }\nint[] a = {1, 2, 3};\nalterar(a);\nSystem.out.println(a[0]);`,
    options: ["99", "1", "0", "Erro de compilação"],
    answer: 0,
    explain: "A referência do array é passada por valor, apontando para o mesmo objeto em memória, logo v[0] altera a[0].",
    lessonId: "arrays-strings"
  },
  {
    q: "O que acontece ao adicionar dois objetos Aluno com o mesmo id a um HashSet se só equals() foi sobrescrito (sem hashCode())?",
    code: `Set<Aluno> s = new HashSet<>();\ns.add(new Aluno(1, "Ana"));\ns.add(new Aluno(1, "Ana"));\nSystem.out.println(s.size());`,
    options: ["Imprime 2 porque Object.hashCode() devolve hashes distintos para cada instância.", "Imprime 1 sempre.", "Lança IllegalStateException.", "Não compila."],
    answer: 0,
    explain: "Sem hashCode() coerente com equals(), o HashSet coloca os objetos em buckets diferentes e mantém ambos.",
    lessonId: "equals-comparable"
  },
  {
    q: "Qual deve ser o retorno de compareTo(T outro) quando o objeto atual (this) é menor que outro?",
    code: `public int compareTo(Produto outro)`,
    options: ["Um inteiro negativo (< 0).", "Um inteiro positivo (> 0).", "Sempre -1 obrigatoriamente.", "false"],
    answer: 0,
    explain: "O contrato de Comparable exige negativo se this < outro, 0 se iguais, positivo se this > outro.",
    lessonId: "equals-comparable"
  },
  {
    q: "Qual exceção é lançada se executarmos String s = null; s.length();?",
    code: `String s = null;\nSystem.out.println(s.length());`,
    options: ["NullPointerException", "IndexOutOfBoundsException", "IllegalArgumentException", "NumberFormatException"],
    answer: 0,
    explain: "Chamar qualquer método numa referência null lança NullPointerException em tempo de execução.",
    lessonId: "testes-debug"
  },
  {
    q: "Qual é o output deste Map após atualizar uma chave existente?",
    code: `Map<String, Integer> m = new HashMap<>();\nm.put("A", 10);\nm.put("A", 18);\nSystem.out.println(m.size() + " " + m.get("A"));`,
    options: ["1 18", "2 18", "2 10", "1 10"],
    answer: 0,
    explain: "Map tem chaves únicas: o segundo put(\"A\", 18) substitui o valor anterior, mantendo size() igual a 1.",
    lessonId: "collections-generics"
  }
];
