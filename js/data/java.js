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
          <li><strong>Executar:</strong> <code>java Main</code> corre a classé que tem <code>public static void main(String[] args)</code>.</li>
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
      ], hint:"Dentro do main escreve System.out.println(\"...\");"}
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
      {type:"callout", tone:"warn", html:"Armadilha comum: <code>5 / 2</code> da <code>2</code>, porque ambos são inteiros. Usa <code>5 / 2.0</code> ou converte para <code>double</code>."},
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
      ], hint:"A média pode ser: double media = (nota1 + nota2) / 2;"}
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
          <li><code>if/else</code>: decisao geral.</li>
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
    default -> "dia invalido";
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
      ], hint:"Percorre i de 1 a 100. Se i % 2 == 0, faz soma += i."}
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
      {type:"callout", tone:"good", html:"Regra útil: se tens código repetido ou um bloco que da para nomear com um verbo, provavelmente merece um método."},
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
      ], hint:"Podes usar if (a > b) return a; else return b;"}
    ],
    quiz: {
      q: "O que significa void num método?",
      options: ["Não devolve valor.", "Devolve null.", "É privado.", "É um método de classe."],
      answer: 0,
      explain: "void indica que o método executa a sua ação mas não retorna um valor."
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
          <li>Tamanho do array: <code>nums.length</code>, sem parenteses.</li>
          <li>Tamanho da String: <code>texto.length()</code>, com parenteses.</li>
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
      ], hint:"Comeca em valores[0]. Para cada valor, se valor > maior, atualiza maior."}
    ],
    quiz: {
      q: "Qual é a forma correta de comparar duas Strings pelo conteúdo?",
      options: ["a.equals(b)", "a == b", "a = b", "equals(a, b)"],
      answer: 0,
      explain: "equals compara o conteúdo; == compara referências."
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
      ], hint:"No depositar: if (valor > 0) saldo += valor;"}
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
      ], hint:"Na interface: double calcularPagamento(); Na classe: @Override public double calcularPagamento() { return salario; }"}
    ],
    quiz: {
      q: "Uma classe Java pode implementar quantas interfaces?",
      options: ["Varias", "Apenas uma", "Nenhuma", "Duas no maximo"],
      answer: 0,
      explain: "Java permite herdar de uma classe, mas implementar várias interfaces."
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
        {re:"throw\\s+new\\s+IllegalArgumentException", msg:"Lanca IllegalArgumentException."}
      ], hint:"if (idade < 0) throw new IllegalArgumentException(\"Idade invalida\");"}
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
        <p>Collections são estruturas prontas para guardar grupos de objetos. Generics dao segurança de tipos: <code>List&lt;String&gt;</code> só aceita Strings.</p>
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

Set<Integer> números = new HashSet<>();
números.add(10);
números.add(10); // repetido, fica só um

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
      ], hint:"for (Map.Entry<String, Integer> e : notas.entrySet()) { if (e.getValue() >= 10) ... }"}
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
      ], hint:"nums.stream().filter(n -> n % 2 == 0).map(n -> n * n).toList();"}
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
        ["ClassCastException", "Cast invalido."],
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
      ], hint:"Exemplo: soma(2, 3) = 5 e soma(-2, 5) = 3."}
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
            throw new IllegalArgumentException("Preco invalido");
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
      ], hint:"int total = 0; for (Aluno a : alunos) { if (a.getMedia() >= 9.5) total++; } return total;"}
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
  "Consigo escrever if/switch/for/while sem erros de índices.",
  "Consigo criar métodos com parâmetros e return.",
  "Sei percorrer arrays e comparar Strings com equals.",
  "Sei criar classes com private, construtor, getters e validação.",
  "Percebo herança, interfaces, override, overload e polimorfismo.",
  "Consigo tratar exceções e ler uma stack trace simples.",
  "Sei escolher List, Set ou Map e usar generics.",
  "Consigo resolver um exercício completo em papel sem IDE."
];

const flashcards = [
  ["O que é a JVM?", "A máquina virtual que executa bytecode Java no sistema onde o programa corre."],
  ["Quando usar equals em vez de ==?", "Para comparar conteúdo de objetos, especialmente Strings."],
  ["Qual é o último índice de um array?", "array.length - 1."],
  ["O que faz static?", "Pertence a classe, não a uma instância especifica."],
  ["Override vs overload?", "Override redefine método herdado com mesma assinatura; overload usa mesmo nome com parâmetros diferentes."],
  ["List vs Set vs Map?", "List guarda sequencia, Set guarda únicos, Map associa chave a valor."],
  ["Checked vs unchecked exception?", "Checked exige tratamento/declaração; unchecked deriva de RuntimeException e não obriga no compilador."],
  ["O que é encapsulamento?", "Esconder estado interno e expor operações controladas por métodos."]
];
