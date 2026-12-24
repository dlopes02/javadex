const pythonLessons = [
  {
    id: "py-plano",
    module: "Começar bem",
    title: "Como estudar Python",
    level: "base",
    minutes: 12,
    exam: true,
    summary: "Método de estudo, interpretador, indentação obrigatória e o que mais sai em exames de Python.",
    body: [
      {type:"text", html:`
        <p>Python é uma linguagem <strong>interpretada</strong> com sintaxe limpa e foco na legibilidade. Tal como em Java, aprende-se a programar a escrever código pequeno, testar no terminal e resolver exercícios sem copiar.</p>
        <ul>
          <li><strong>Executar script:</strong> <code>python3 main.py</code> (ou <code>python main.py</code> no Windows).</li>
          <li><strong>REPL interativo:</strong> corre <code>python3</code> sem argumentos para testar expressões na hora.</li>
          <li><strong>Indentação define blocos:</strong> não há chavetas <code>{}</code>; usa sempre 4 espaços consistentes.</li>
          <li><strong>Prioridade para exame:</strong> tipos, ciclos, funções, listas, slicing, dicionários, strings, ficheiros, exceções e POO.</li>
        </ul>`},
      {type:"callout", tone:"good", html:"Regra de ouro em Python: nunca mistures tabs e espaços na indentação. Um único espaço a mais gera <code>IndentationError</code>."},
      {type:"code", title:"main.py", code:`nome = "JavaDex"
print(f"Olá, {nome}!")

for i in range(1, 4):
    print("Passo", i)`},
      {type:"table", rows:[
        ["Interpretador", "Executa o código diretamente sem passo manual de compilação."],
        ["REPL", "Consola interativa ideal para experimentar listas, strings e funções."],
        ["Indentação", "4 espaços por nível; delimita blocos de if, for, def e class."],
        ["PEP 8", "Guia de estilo oficial: snake_case para variáveis e funções."],
        ["f-string", "Forma moderna de formatar texto: f\"Nota: {nota:.1f}\"."]
      ]},
      {type:"exercise", id:"ex-py-plano", prompt:"Escreve um programa Python que guarda o teu nome numa variável e imprime uma saudação com print.", starter:`# Escreve o teu código aqui
nome = ""
`, checks:[
        {re:"nome\\s*=", msg:"Define a variável nome."},
        {re:"print\\s*\\(", msg:"Usa print(...) para mostrar a saudação."}
      ], hint:"Exemplo: nome = \"Ana\" seguido de print(f\"Olá, {nome}!\")"}
    ],
    quiz: {
      q: "Como são delimitados os blocos de código em Python?",
      options: ["Pela indentação (espaços no início da linha).", "Por chavetas { }.", "Por palavras begin e end.", "Por ponto e vírgula ; no fim da linha."],
      answer: 0,
      explain: "Em Python, os dois pontos (:) iniciam o bloco e a indentação consistente define o que pertence a esse bloco."
    }
  },
  {
    id: "py-sintaxe",
    module: "Fundamentos",
    title: "Variáveis, tipos e operadores",
    level: "base",
    minutes: 20,
    exam: true,
    summary: "Tipagem dinâmica, tipos base, divisão real vs inteira, input() e conversões.",
    body: [
      {type:"text", html:`
        <p>Python tem <strong>tipagem dinâmica</strong> e forte: não declaras o tipo da variável ao criá-la, mas o valor tem um tipo bem definido.</p>
        <ul>
          <li>Tipos básicos: <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code> e <code>None</code>.</li>
          <li><code>/</code> faz sempre divisão real (<code>5 / 2 == 2.5</code>); <code>//</code> faz divisão inteira (<code>5 // 2 == 2</code>).</li>
          <li><code>**</code> calcula potência (<code>2 ** 3 == 8</code>) e <code>%</code> dá o resto.</li>
          <li><code>input()</code> devolve sempre <code>str</code>: converte com <code>int()</code> ou <code>float()</code> antes de fazer contas.</li>
        </ul>`},
      {type:"code", title:"tipos.py", code:`nome = "Rita"
nota1 = 14.5
nota2 = 16.0
media = (nota1 + nota2) / 2
aprovado = media >= 9.5

inteira = 7 // 2   # 3
real = 7 / 2       # 3.5
potencia = 2 ** 4  # 16

print(f"{nome}: média {media:.2f} | aprovado={aprovado}")`},
      {type:"callout", tone:"warn", html:"Armadilha clássica: <code>input()</code> devolve texto. <code>\"10\" + \"5\"</code> dá <code>\"105\"</code> e não <code>15</code>. Usa <code>int(input())</code> ou <code>float(input())</code>."},
      {type:"table", rows:[
        ["/", "Divisão real; devolve sempre float."],
        ["//", "Divisão inteira (descarta a parte decimal)."],
        ["%", "Resto da divisão inteira (módulo)."],
        ["**", "Exponenciação (potência)."],
        ["and / or / not", "Operadores lógicos em Python (por extenso)."]
      ]},
      {type:"exercise", id:"ex-py-sintaxe", prompt:"Cria variáveis nome, nota1 e nota2, calcula a média e imprime se está aprovado com media >= 9.5.", starter:`nome = "Diogo"
nota1 = 12.0
nota2 = 15.0

# calcula a media e verifica aprovacao
`, checks:[
        {re:"nota1\\s*=", msg:"Define nota1."},
        {re:"nota2\\s*=", msg:"Define nota2."},
        {re:"media\\s*=\\s*\\(?\\s*nota1\\s*\\+\\s*nota2", msg:"Calcula media a partir de nota1 e nota2."},
        {re:">=\\s*9\\.5", msg:"Compara a média com 9.5."},
        {re:"print\\s*\\(", msg:"Imprime o resultado com print."}
      ], hint:"media = (nota1 + nota2) / 2 e depois print(media >= 9.5)"}
    ],
    quiz: {
      q: "Qual é o resultado da expressão 7 // 2 em Python?",
      options: ["3", "3.5", "4", "Erro de tipo"],
      answer: 0,
      explain: "O operador // executa divisão inteira (floor division), resultando em 3."
    }
  },
  {
    id: "py-controlo",
    module: "Fundamentos",
    title: "Condições e ciclos",
    level: "base",
    minutes: 25,
    exam: true,
    summary: "if/elif/else, for com range(), while, enumerate, break e continue.",
    body: [
      {type:"text", html:`
        <p>Em Python, as decisões usam <code>if</code>, <code>elif</code> e <code>else</code>, e a repetição faz-se sobretudo com <code>for</code> sobre sequências ou <code>range()</code>.</p>
        <ul>
          <li><code>range(n)</code> gera de <code>0</code> até <code>n - 1</code>.</li>
          <li><code>range(1, 101)</code> gera de <code>1</code> até <code>100</code> (o fim é exclusivo).</li>
          <li><code>enumerate(lista)</code> devolve pares <code>(indice, valor)</code>.</li>
          <li><code>while</code> repete enquanto a condição for verdadeira; cuidado com ciclos infinitos.</li>
        </ul>`},
      {type:"code", title:"ciclos.py", code:`valores = [4, -2, 7, 0, -1]
positivos = 0

for v in valores:
    if v > 0:
        positivos += 1

for idx, v in enumerate(valores):
    print(f"índice {idx} -> {v}")

print("Positivos:", positivos)`},
      {type:"callout", tone:"warn", html:"Atenção ao <code>range(1, 100)</code>: pára em <code>99</code>! Para incluir <code>100</code> tens de escrever <code>range(1, 101)</code>."},
      {type:"exercise", id:"ex-py-controlo", prompt:"Escreve um ciclo for que soma todos os números pares de 1 a 100 (incluindo 100).", starter:`soma = 0

# escreve o ciclo aqui

print(soma)`, checks:[
        {re:"for\\s+\\w+\\s+in\\s+range\\s*\\(", msg:"Usa um ciclo for com range(...)."},
        {re:"101", msg:"O limite superior em range é exclusivo; usa 101 para incluir 100."},
        {re:"%\\s*2\\s*==\\s*0|,\\s*2\\s*\\)", msg:"Filtra pares com % 2 == 0 ou passo 2 no range."},
        {re:"soma\\s*(\\+=|=)", msg:"Atualiza a variável soma."}
      ], hint:"for n in range(1, 101): if n % 2 == 0: soma += n"}
    ],
    quiz: {
      q: "Que números gera range(2, 6)?",
      options: ["2, 3, 4, 5", "2, 3, 4, 5, 6", "3, 4, 5, 6", "0, 1, 2, 3, 4, 5"],
      answer: 0,
      explain: "Em range(início, fim), o início é incluído e o fim é sempre excluído."
    }
  },
  {
    id: "py-funcoes",
    module: "Fundamentos",
    title: "Funções, parâmetros e return",
    level: "base",
    minutes: 24,
    exam: true,
    summary: "def, parâmetros por omissão, múltiplos retornos e âmbito de variáveis.",
    body: [
      {type:"text", html:`
        <p>Funções em Python definem-se com <code>def</code>. Uma função sem <code>return</code> devolve automaticamente <code>None</code>.</p>
        <ul>
          <li><strong>Parâmetros por omissão:</strong> <code>def saudar(nome="estudante"):</code>.</li>
          <li><strong>Múltiplos retornos:</strong> <code>return minimo, maximo</code> devolve um tuplo que podes desempacotar.</li>
          <li><strong>Âmbito:</strong> variáveis criadas dentro da função são locais.</li>
          <li>Evita valores mutáveis como default (ex: não uses <code>def f(lista=[]):</code>).</li>
        </ul>`},
      {type:"code", title:"funcoes.py", code:`def media(a, b):
    return (a + b) / 2

def limites(valores):
    return min(valores), max(valores)

m = media(12, 16)
lo, hi = limites([4, 9, 2, 15])
print(m, lo, hi)`},
      {type:"callout", tone:"good", html:"Em exame, separa sempre o cálculo (função com <code>return</code>) da escrita no ecrã (<code>print</code>). Nunca confundas <code>print</code> com <code>return</code>."},
      {type:"exercise", id:"ex-py-funcoes", prompt:"Cria uma função maior(a, b) que devolve o maior de dois números.", starter:`def maior(a, b):
    # completa aqui
    pass

print(maior(5, 9))`, checks:[
        {re:"def\\s+maior\\s*\\(\\s*a\\s*,\\s*b\\s*\\)", msg:"Define def maior(a, b):."},
        {re:"return", msg:"Devolve o resultado com return."},
        {re:"if|max\\s*\\(", msg:"Compara a e b (com if ou max)."}
      ], hint:"if a > b: return a else: return b"}
    ],
    quiz: {
      q: "O que devolve uma função Python que termina sem instrução return?",
      options: ["None", "0", "False", "Erro de execução"],
      answer: 0,
      explain: "Qualquer função sem return explícito devolve None."
    }
  },
  {
    id: "py-colecoes",
    module: "Dados",
    title: "Listas, tuplos e slicing",
    level: "base",
    minutes: 30,
    exam: true,
    summary: "Índices negativos, slicing [inicio:fim:passo], mutabilidade e cópia segura.",
    body: [
      {type:"text", html:`
        <p>Listas (<code>[...]</code>) são sequências ordenadas e <strong>mutáveis</strong>. Tuplos (<code>(...)</code>) são ordenados e <strong>imutáveis</strong>.</p>
        <ul>
          <li>Último elemento: <code>lista[-1]</code>.</li>
          <li>Slicing: <code>lista[1:4]</code> devolve sublista dos índices 1, 2 e 3; <code>lista[::-1]</code> inverte.</li>
          <li>Métodos comuns: <code>append</code>, <code>extend</code>, <code>pop</code>, <code>remove</code>, <code>sort</code>.</li>
          <li><code>b = a</code> cria outra referência à mesma lista; para copiar usa <code>a.copy()</code> ou <code>a[:]</code>.</li>
        </ul>`},
      {type:"code", title:"listas.py", code:`notas = [12, 15, 9, 18]
notas.append(14)

print(notas[0], notas[-1])     # 12 14
print(notas[1:4])              # [15, 9, 18]
print(notas[::-1])             # invertida

ordenada = sorted(notas)       # nova lista sem alterar a original
media = sum(notas) / len(notas)`},
      {type:"table", rows:[
        ["list [1, 2]", "Mutável; permite append, pop e alterar posições."],
        ["tuple (1, 2)", "Imutável; útil para registos fixos e chaves de dict."],
        ["lista.sort()", "Ordena a própria lista in-place e devolve None."],
        ["sorted(lista)", "Devolve uma nova lista ordenada."],
        ["a[:] / a.copy()", "Cria cópia independente da lista."]
      ]},
      {type:"exercise", id:"ex-py-listas", prompt:"Implementa maior_valor(valores) percorrendo a lista com um ciclo e devolvendo o maior elemento.", starter:`def maior_valor(valores):
    maior = valores[0]
    # percorre a lista

    return maior`, checks:[
        {re:"def\\s+maior_valor\\s*\\(\\s*valores\\s*\\)", msg:"Define def maior_valor(valores):."},
        {re:"valores\\[0\\]", msg:"Inicializa com valores[0]."},
        {re:"for\\s+\\w+\\s+in\\s+", msg:"Percorre a lista com for."},
        {re:"if\\s+", msg:"Compara para atualizar o maior."},
        {re:"return\\s+maior", msg:"Devolve maior."}
      ], hint:"for v in valores: if v > maior: maior = v"}
    ],
    quiz: {
      q: "O que devolve a expressão [10, 20, 30, 40][1:3]?",
      options: ["[20, 30]", "[10, 20, 30]", "[20, 30, 40]", "[10, 20]"],
      answer: 0,
      explain: "O slicing [1:3] começa no índice 1 (20) e pára antes do índice 3, devolvendo [20, 30]."
    }
  },
  {
    id: "py-dicts-sets",
    module: "Dados",
    title: "Dicionários, conjuntos e strings",
    level: "médio",
    minutes: 34,
    exam: true,
    summary: "Pares chave/valor com dict, unicidade com set e manipulação de strings.",
    body: [
      {type:"text", html:`
        <p>Dicionários (<code>dict</code>) associam chaves únicas a valores com acesso médio em <code>O(1)</code>. Conjuntos (<code>set</code>) guardam elementos únicos sem ordem garantida.</p>
        <ul>
          <li>Acesso seguro em <code>dict</code>: <code>d.get(chave, 0)</code> evita <code>KeyError</code>.</li>
          <li>Iterar pares: <code>for chave, valor in d.items():</code>.</li>
          <li>Conjunto vazio cria-se com <code>set()</code> — porque <code>{}</code> cria um dicionário vazio!</li>
          <li>Strings são imutáveis: <code>strip()</code>, <code>split()</code>, <code>join()</code>, <code>lower()</code> devolvem novas strings.</li>
        </ul>`},
      {type:"code", title:"dicts_sets.py", code:`notas = {"Ana": 16, "Rui": 13, "Mia": 8}
notas["Leo"] = 15

for nome, nota in notas.items():
    if nota >= 9.5:
        print(f"{nome}: {nota}")

palavras = "java python c python".split()
unicas = set(palavras)
print(len(unicas))  # 3`},
      {type:"callout", tone:"warn", html:"Padrão que sai muito em exame: contar frequências com dicionário — <code>contagem[x] = contagem.get(x, 0) + 1</code>."},
      {type:"exercise", id:"ex-py-dicts", prompt:"Cria um dicionário notas com pelo menos 2 alunos e imprime os nomes com nota >= 10 usando .items().", starter:`notas = {}

# adiciona alunos e percorre com items()
`, checks:[
        {re:"notas\\s*=\\s*\\{", msg:"Cria o dicionário notas."},
        {re:"\\.items\\s*\\(\\s*\\)", msg:"Percorre o dicionário com .items()."},
        {re:"for\\s+", msg:"Usa um ciclo for."},
        {re:">=\\s*(10|9\\.5)", msg:"Filtra aprovados por nota."}
      ], hint:"notas = {\"Ana\": 16, \"Rui\": 8}; for nome, nota in notas.items(): if nota >= 10: print(nome)"}
    ],
    quiz: {
      q: "O que cria a expressão vazia {} em Python?",
      options: ["Um dicionário vazio.", "Um conjunto (set) vazio.", "Uma lista vazia.", "Um tuplo vazio."],
      answer: 0,
      explain: "{} cria sempre um dict vazio; para um conjunto vazio tens de escrever set()."
    }
  },
  {
    id: "py-ficheiros-erros",
    module: "Robustez",
    title: "Exceções e ficheiros",
    level: "médio",
    minutes: 32,
    exam: true,
    summary: "try/except/finally, raise e leitura/escrita segura com with open().",
    body: [
      {type:"text", html:`
        <p>Em Python, erros em tempo de execução são tratados com <code>try</code>/<code>except</code> e ficheiros devem ser sempre abertos com o gestor de contexto <code>with</code>.</p>
        <ul>
          <li><code>try</code>: código que pode falhar.</li>
          <li><code>except ValueError as e</code>: captura um erro específico.</li>
          <li><code>raise ValueError("...")</code>: lança uma exceção manualmente.</li>
          <li><code>with open("dados.txt", "r", encoding="utf-8") as f:</code> fecha o ficheiro automaticamente mesmo em caso de erro.</li>
        </ul>`},
      {type:"code", title:"ficheiros.py", code:`def dividir(a, b):
    if b == 0:
        raise ValueError("Divisor não pode ser zero")
    return a / b

try:
    with open("dados.txt", "r", encoding="utf-8") as f:
        for linha in f:
            print(linha.strip())
except FileNotFoundError:
    print("Ficheiro não encontrado.")`},
      {type:"table", rows:[
        ['"r"', "Leitura (dá erro se o ficheiro não existir)."],
        ['"w"', "Escrita (cria ou substitui o ficheiro existente)."],
        ['"a"', "Acrescentar no fim (append)."],
        ["with open(...)", "Garante fecho automático do ficheiro."],
        ["raise", "Lança uma exceção quando os dados são inválidos."]
      ]},
      {type:"exercise", id:"ex-py-erros", prompt:"Cria uma função validar_idade(idade) que lança ValueError se idade for menor que 0.", starter:`def validar_idade(idade):
    # valida aqui
    pass`, checks:[
        {re:"def\\s+validar_idade\\s*\\(\\s*idade\\s*\\)", msg:"Define def validar_idade(idade):."},
        {re:"idade\\s*<\\s*0", msg:"Testa se idade < 0."},
        {re:"raise\\s+ValueError", msg:"Lança ValueError."}
      ], hint:"if idade < 0: raise ValueError(\"Idade inválida\")"}
    ],
    quiz: {
      q: "Qual é a principal vantagem de abrir ficheiros com with open(...) as f:?",
      options: ["Fecha o ficheiro automaticamente ao sair do bloco, mesmo com erro.", "Torna o ficheiro só de leitura.", "Evita precisar de encoding.", "Carrega o ficheiro duas vezes mais depressa."],
      answer: 0,
      explain: "O gestor de contexto with chama automaticamente f.close() no fim do bloco."
    }
  },
  {
    id: "py-poo",
    module: "POO",
    title: "Classes, objetos e herança",
    level: "médio",
    minutes: 34,
    exam: true,
    summary: "class, __init__, self, __str__, propriedades e herança com super().",
    body: [
      {type:"text", html:`
        <p>Em Python, todos os métodos de instância recebem <code>self</code> como primeiro parâmetro explícito, e o construtor chama-se <code>__init__</code>.</p>
        <ul>
          <li><code>self.atributo</code> guarda o estado da instância.</li>
          <li><code>__str__(self)</code> define a representação textual usada por <code>print()</code>.</li>
          <li>Convenção de encapsulamento: prefixo <code>_atributo</code> para uso interno.</li>
          <li>Herança: <code>class AlunoBolseiro(Aluno):</code> e <code>super().__init__(...)</code>.</li>
        </ul>`},
      {type:"code", title:"aluno.py", code:`class Aluno:
    def __init__(self, nome, media):
        self.nome = nome
        self.media = media

    def aprovado(self):
        return self.media >= 9.5

    def __str__(self):
        return f"{self.nome} ({self.media})"

a = Aluno("Sofia", 15.5)
print(a, "-> aprovado:", a.aprovado())`},
      {type:"exercise", id:"ex-py-poo", prompt:"Cria uma classe ContaBancaria com __init__(self, saldo=0) e método depositar(self, valor) que só aceita valor > 0.", starter:`class ContaBancaria:
    def __init__(self, saldo=0):
        pass

    def depositar(self, valor):
        pass`, checks:[
        {re:"class\\s+ContaBancaria", msg:"Define a classe ContaBancaria."},
        {re:"def\\s+__init__\\s*\\(\\s*self", msg:"Implementa __init__ com self."},
        {re:"self\\._?saldo\\s*=", msg:"Guarda o saldo em self.saldo."},
        {re:"def\\s+depositar\\s*\\(\\s*self\\s*,\\s*valor\\s*\\)", msg:"Cria depositar(self, valor)."},
        {re:"valor\\s*>\\s*0", msg:"Valida se valor > 0."}
      ], hint:"No __init__: self.saldo = saldo. No depositar: if valor > 0: self.saldo += valor"}
    ],
    quiz: {
      q: "Para que serve o parâmetro self nos métodos de uma classe Python?",
      options: ["Referencia a própria instância do objeto.", "Define um método estático.", "Importa módulos automaticamente.", "Torna a classe abstrata."],
      answer: 0,
      explain: "self equivale ao this de Java, representando o objeto sobre o qual o método é chamado."
    }
  },
  {
    id: "py-modulos-funcional",
    module: "Python moderno",
    title: "Comprehensions, lambdas e módulos",
    level: "avançado",
    minutes: 30,
    exam: false,
    summary: "List/dict comprehensions, lambda, sorted com key=, zip e imports.",
    body: [
      {type:"text", html:`
        <p>List comprehensions permitem construir listas de forma concisa e legível numa só linha, substituindo muitos ciclos simples com <code>append</code>.</p>
        <ul>
          <li>List comprehension: <code>[x * x for x in nums if x % 2 == 0]</code>.</li>
          <li><code>lambda</code>: função anónima curta, muito usada em <code>sorted(lista, key=lambda a: a.media)</code>.</li>
          <li><code>zip(a, b)</code> percorre duas sequências em paralelo.</li>
          <li>Módulos padrão úteis: <code>math</code>, <code>random</code>, <code>csv</code>, <code>json</code>, <code>pathlib</code>.</li>
        </ul>`},
      {type:"code", title:"comprehensions.py", code:`import math

nums = [1, 2, 3, 4, 5, 6]
pares_quad = [n ** 2 for n in nums if n % 2 == 0]

alunos = [("Ana", 16), ("Rui", 12), ("Mia", 18)]
por_nota = sorted(alunos, key=lambda x: x[1], reverse=True)

print(pares_quad, por_nota[0], math.sqrt(16))`},
      {type:"exercise", id:"ex-py-comp", prompt:"Usa uma list comprehension para obter os quadrados dos números pares de nums.", starter:`nums = [1, 2, 3, 4, 5, 6]
resultado = []`, checks:[
        {re:"\\[.*for\\s+\\w+\\s+in\\s+nums.*if\\s+.*%\\s*2\\s*==\\s*0.*\\]", msg:"Usa uma list comprehension com for ... in nums e if ... % 2 == 0."},
        {re:"\\*\\s*\\*\\s*2|\\*\\s*\\w+", msg:"Eleva cada número par ao quadrado."}
      ], hint:"resultado = [n ** 2 for n in nums if n % 2 == 0]"}
    ],
    quiz: {
      q: "O que produz [x * 2 for x in range(3)]?",
      options: ["[0, 2, 4]", "[2, 4, 6]", "[0, 1, 2]", "[1, 2, 4]"],
      answer: 0,
      explain: "range(3) gera 0, 1 e 2; multiplicados por 2 dão [0, 2, 4]."
    }
  },
  {
    id: "py-exame",
    module: "Preparação",
    title: "Treino de exame e padrões em Python",
    level: "avançado",
    minutes: 45,
    exam: true,
    summary: "Padrões clássicos de exame: agregações, dicionários de frequências, ficheiros e validação.",
    body: [
      {type:"text", html:`
        <p>Nos exames de Python avalia-se sobretudo clareza algorítmica, escolha correta de estruturas de dados e atenção a casos limite (listas vazias, chaves em falta, conversão de tipos).</p>
        <ol>
          <li><strong>Listas vazias:</strong> testa <code>if not lista:</code> antes de aceder a <code>lista[0]</code> ou dividir por <code>len(lista)</code>.</li>
          <li><strong>Dicionários:</strong> usa <code>.get()</code> e <code>.items()</code> para evitar <code>KeyError</code>.</li>
          <li><strong>Strings e ficheiros:</strong> limpa quebras de linha com <code>.strip()</code> antes de <code>.split()</code>.</li>
          <li><strong>Funções puras:</strong> usa <code>return</code> e evita alterar listas recebidas por parâmetro sem necessidade.</li>
        </ol>`},
      {type:"callout", tone:"good", html:"Checklist mental antes de entregar: dois pontos <code>:</code> após <code>if/for/def</code>, indentação alinhada, <code>return</code> fora do ciclo quando acumulas resultados."},
      {type:"code", title:"exame_python.py", code:`def contar_frequencias(texto):
    freq = {}
    for palavra in texto.lower().split():
        freq[palavra] = freq.get(palavra, 0) + 1
    return freq

def melhor_aluno(turma):
    if not turma:
        return None
    return max(turma, key=lambda a: a["media"])

dados = [{"nome": "Ana", "media": 16.5}, {"nome": "Rui", "media": 11.0}]
print(melhor_aluno(dados))`},
      {type:"exercise", id:"ex-py-exame", prompt:"Implementa contar_aprovados(notas) que devolve quantas notas na lista são >= 9.5.", starter:`def contar_aprovados(notas):
    total = 0
    # completa aqui
    return total`, checks:[
        {re:"def\\s+contar_aprovados\\s*\\(\\s*notas\\s*\\)", msg:"Define def contar_aprovados(notas):."},
        {re:"for\\s+\\w+\\s+in\\s+notas", msg:"Percorre a lista notas."},
        {re:">=\\s*9\\.5", msg:"Verifica nota >= 9.5."},
        {re:"return", msg:"Devolve o total de aprovados."}
      ], hint:"for n in notas: if n >= 9.5: total += 1"}
    ],
    quiz: {
      q: "O que acontece se dividires a soma por len(notas) quando notas está vazia?",
      options: ["Lança ZeroDivisionError.", "Devolve 0.", "Devolve None.", "Devolve NaN."],
      answer: 0,
      explain: "Dividir por 0 em Python gera ZeroDivisionError; verifica sempre se a lista não está vazia."
    }
  }
];

const pythonChecklist = [
  "Sei executar scripts Python e usar indentação consistente (4 espaços).",
  "Domino tipos base, f-strings, // vs / e conversões de input().",
  "Consigo escrever if/elif/else, for com range() e while sem erros de limites.",
  "Sei definir funções com def, parâmetros por omissão e return.",
  "Domino listas, tuplos, índices negativos e slicing [inicio:fim:passo].",
  "Sei usar dicionários (.get(), .items()), conjuntos (set) e métodos de str.",
  "Consigo ler e escrever ficheiros com with open() e tratar exceções.",
  "Sei criar classes com __init__, self, __str__ e herança.",
  "Consigo escrever list comprehensions e ordenar com lambda key=.",
  "Consigo resolver um exercício de exame tratando listas vazias e casos limite."
];

const pythonFlashcards = [
  ["Qual a diferença entre / e // em Python?", "/ faz divisão real (float); // faz divisão inteira."],
  ["O que devolve input()?", "Devolve sempre uma str (texto), mesmo que o utilizador escreva números."],
  ["Como criar um conjunto (set) vazio?", "Com set(). Escrever {} cria um dicionário vazio."],
  ["Qual a diferença entre lista.sort() e sorted(lista)?", "sort() altera a lista original e devolve None; sorted() devolve uma nova lista."],
  ["O que faz lista[::-1]?", "Devolve uma nova lista com os elementos invertidos."],
  ["Porque usar with open(...) as f:?", "Porque fecha automaticamente o ficheiro ao sair do bloco, mesmo se houver erro."],
  ["Para que serve self numa classe Python?", "Referencia a instância atual do objeto (semelhante a this em Java)."],
  ["Como evitar KeyError ao ler um dicionário?", "Usando d.get(chave, valor_padrao) em vez de d[chave]."]
];
