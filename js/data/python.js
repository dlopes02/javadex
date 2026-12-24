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
      ], hint:"Exemplo: nome = \"Ana\" seguido de print(f\"Olá, {nome}!\")", solution:`# Define o nome e imprime uma saudação com f-string
nome = "Ana"
print(f"Olá, {nome}! Bem-vinda ao JavaDex.")`}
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
      ], hint:"media = (nota1 + nota2) / 2 e depois print(media >= 9.5)", solution:`nome = "Diogo"
nota1 = 12.0
nota2 = 15.0

# Calcula a média real com / e verifica aprovação
media = (nota1 + nota2) / 2
aprovado = media >= 9.5

print(f"{nome}: média {media:.2f} | aprovado={aprovado}")`}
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
      ], hint:"for n in range(1, 101): if n % 2 == 0: soma += n", solution:`soma = 0

# range(1, 101) percorre de 1 até 100 inclusive
for n in range(1, 101):
    if n % 2 == 0:
        soma += n

print(soma)  # 2550`}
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
      ], hint:"if a > b: return a else: return b", solution:`def maior(a, b):
    # Devolve o maior dos dois valores
    if a > b:
        return a
    return b

print(maior(5, 9))  # 9`}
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
      ], hint:"for v in valores: if v > maior: maior = v", solution:`def maior_valor(valores):
    maior = valores[0]
    # Percorre os restantes elementos comparando com maior
    for v in valores[1:]:
        if v > maior:
            maior = v
    return maior`}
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
      ], hint:"notas = {\"Ana\": 16, \"Rui\": 8}; for nome, nota in notas.items(): if nota >= 10: print(nome)", solution:`notas = {"Ana": 16, "Rui": 8, "Mia": 14}

# Percorre pares (chave, valor) com .items()
for nome, nota in notas.items():
    if nota >= 10:
        print(f"{nome}: {nota}")`}
    ],
    quiz: {
      q: "O que cria a expressão vazia {} em Python?",
      options: ["Um dicionário vazio.", "Um conjunto (set) vazio.", "Uma lista vazia.", "Um tuplo vazio."],
      answer: 0,
      explain: "{} cria sempre um dict vazio; para um conjunto vazio tens de escrever set()."
    }
  },
  {
    id: "py-matrizes-recursao",
    module: "Dados",
    title: "Matrizes (Listas 2D) e Recursividade",
    level: "médio",
    minutes: 32,
    exam: true,
    summary: "Criar matrizes com comprehension (evitar [[0]*3]*3), percorrer linhas/colunas, caso base e RecursionError.",
    body: [
      {type:"text", html:`
        <p>Em Python, uma <strong>matriz</strong> representa-se como uma lista de listas: <code>m[i][j]</code> acede à linha <code>i</code> e coluna <code>j</code>, com <code>len(m)</code> linhas e <code>len(m[i])</code> colunas.</p>
        <p>A <strong>recursividade</strong> resolve um problema dividindo-o numa instância mais pequena até atingir o <strong>caso base</strong>. O Python impõe um limite de profundidade da pilha (~1000 chamadas); se a função nunca parar, lança <code>RecursionError</code>.</p>`},
      {type:"callout", tone:"warn", html:"<strong>Armadilha clássica de Python:</strong> nunca cries uma matriz com <code>m = [[0] * 3] * 3</code>! Isso repete 3 vezes a <em>mesma</em> referência de lista: alterar <code>m[0][0] = 9</code> muda a primeira coluna em todas as linhas! Usa sempre comprehension: <code>[[0] * 3 for _ in range(3)]</code>."},
      {type:"code", title:"matrizes_recursao.py", code:`# Forma CORRETA de criar matriz 3x3 independente
matriz = [[0 for _ in range(3)] for _ in range(3)]
matriz[0][1] = 7

def soma_matriz(m):
    total = 0
    for linha in m:
        for valor in linha:
            total += valor
    return total

def fatorial(n):
    if n <= 1:
        return 1  # caso base
    return n * fatorial(n - 1)  # passo recursivo

print(soma_matriz(matriz))  # 7
print(fatorial(5))          # 120`},
      {type:"table", rows:[
        ["[[0] * c for _ in range(l)]", "Cria l linhas independentes com c zeros cada."],
        ["[[0] * c] * l", "ERRO comum: todas as linhas partilham a mesma lista em memória."],
        ["len(m) / len(m[0])", "Número de linhas e número de colunas da primeira linha."],
        ["Caso base", "Condição obrigatória que termina as chamadas recursivas."],
        ["RecursionError", "Exceção lançada quando a recursão excede o limite de profundidade."]
      ]},
      {type:"exercise", id:"ex-py-matriz-rec", prompt:"Cria uma função recursiva soma_ate(n) que devolve 1 + 2 + ... + n (devolve 0 se n <= 0).", starter:`def soma_ate(n):
    # escreve o caso base e o passo recursivo
    pass`, checks:[
        {re:"def\\s+soma_ate\\s*\\(\\s*n\\s*\\)\\s*:", msg:"Mantém a assinatura def soma_ate(n):."},
        {re:"if\\s+n\\s*<=\\s*0|if\\s+n\\s*<=\\s*1", msg:"Define um caso base (ex.: if n <= 0: return 0)."},
        {re:"soma_ate\\s*\\(\\s*n\\s*-\\s*1\\s*\\)", msg:"Chama recursivamente soma_ate(n - 1)."},
        {re:"return", msg:"Devolve o valor com return."}
      ], hint:"if n <= 0: return 0\nreturn n + soma_ate(n - 1)", solution:`def soma_ate(n):
    # Caso base para travar a recursão
    if n <= 0:
        return 0
    # Passo recursivo reduzindo n
    return n + soma_ate(n - 1)`}
    ],
    quiz: {
      q: "O que imprime este código: m = [[0] * 2] * 2; m[0][0] = 5; print(m)?",
      options: ["[[5, 0], [5, 0]]", "[[5, 0], [0, 0]]", "[[5, 5], [0, 0]]", "Lança IndexError."],
      answer: 0,
      explain: "Multiplicar uma lista de listas duplica a referência da mesma linha; alterar m[0][0] altera também m[1][0]."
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
      ], hint:"if idade < 0: raise ValueError(\"Idade inválida\")", solution:`def validar_idade(idade):
    # Lança ValueError se o valor for negativo
    if idade < 0:
        raise ValueError("A idade não pode ser negativa")
    return idade`}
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
      ], hint:"No __init__: self.saldo = saldo. No depositar: if valor > 0: self.saldo += valor", solution:`class ContaBancaria:
    def __init__(self, saldo=0):
        self.saldo = saldo

    def depositar(self, valor):
        # Só atualiza o saldo para depósitos positivos
        if valor > 0:
            self.saldo += valor`}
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
      ], hint:"resultado = [n ** 2 for n in nums if n % 2 == 0]", solution:`nums = [1, 2, 3, 4, 5, 6]
# Filtra pares e eleva ao quadrado numa só linha
resultado = [n ** 2 for n in nums if n % 2 == 0]
print(resultado)  # [4, 16, 36]`}
    ],
    quiz: {
      q: "O que produz [x * 2 for x in range(3)]?",
      options: ["[0, 2, 4]", "[2, 4, 6]", "[0, 1, 2]", "[1, 2, 4]"],
      answer: 0,
      explain: "range(3) gera 0, 1 e 2; multiplicados por 2 dão [0, 2, 4]."
    }
  },
  {
    id: "py-modulos-dados",
    module: "Python moderno",
    title: "Módulos, CSV/JSON e Projetos",
    level: "médio",
    minutes: 28,
    exam: false,
    summary: "import, if __name__ == '__main__', pathlib.Path, módulos csv e json, e ambientes virtuais (venv/pip).",
    body: [
      {type:"text", html:`
        <p>Quando passas de pequenos scripts para projetos reais em Python, divides o código em vários ficheiros (<strong>módulos</strong>) e trabalhas com dados estruturados como <strong>JSON</strong> e <strong>CSV</strong>.</p>
        <ul>
          <li><code>if __name__ == "__main__":</code> garante que o código de teste/execução só corre quando executas o ficheiro diretamente, e não quando outro ficheiro o importa com <code>import</code>.</li>
          <li><code>pathlib.Path</code> manipula caminhos de ficheiros de forma limpa e compatível entre Windows, macOS e Linux.</li>
          <li>A biblioteca padrão inclui <code>json</code> (dicionários/listas para ficheiro) e <code>csv</code> (tabelas separadas por vírgula).</li>
          <li>Usa <code>python -m venv .venv</code> para isolar bibliotecas instaladas com <code>pip install</code> por projeto.</li>
        </ul>`},
      {type:"callout", tone:"good", html:"<strong>Boas práticas de projeto:</strong> guarda sempre <code>encoding=\"utf-8\"</code> ao abrir ficheiros de texto/CSV/JSON e usa <code>newline=\"\"</code> no módulo <code>csv</code> para evitar linhas em branco extras no Windows."},
      {type:"code", title:"dados_json_csv.py", code:`import json
import csv
from pathlib import Path

def guardar_json(caminho, dados):
    Path(caminho).write_text(
        json.dumps(dados, indent=2, ensure_ascii=False),
        encoding="utf-8"
    )

def ler_csv(caminho):
    with open(caminho, "r", encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))

if __name__ == "__main__":
    alunos = [{"nome": "Ana", "nota": 16}, {"nome": "Rui", "nota": 14}]
    guardar_json("alunos.json", alunos)
    print("Guardado com sucesso!")`},
      {type:"table", rows:[
        ["if __name__ == \"__main__\":", "Ponto de entrada que só corre na execução direta do módulo."],
        ["pathlib.Path", "Forma moderna de juntar caminhos (Path('dados') / 'notas.csv')."],
        ["json.load / json.dump", "Lê e escreve objetos Python (dict/list) diretamente em ficheiros JSON."],
        ["csv.DictReader", "Lê linhas de um CSV já mapeadas pelos nomes das colunas do cabeçalho."],
        ["venv + pip", "Cria ambientes virtuais isolados e instala pacotes externos sem conflitos."]
      ]},
      {type:"exercise", id:"ex-py-modulos", prompt:"Escreve uma função guardar_config(caminho, dados) que abre caminho em modo escrita UTF-8 com with open e grava dados em JSON com json.dump, incluindo o bloco if __name__ == \"__main__\":.", starter:`import json

def guardar_config(caminho, dados):
    # abre com with open e usa json.dump
    pass

# adiciona o guarda __name__ == "__main__"`, checks:[
        {re:"import\\s+json", msg:"Importa o módulo json."},
        {re:"with\\s+open\\s*\\(", msg:"Usa with open(...) para fechar o ficheiro automaticamente."},
        {re:"json\\.dump\\s*\\(", msg:"Grava os dados com json.dump(...)."},
        {re:"if\\s+__name__\\s*==\\s*[\"']__main__[\"']\\s*:", msg:"Inclui o bloco if __name__ == \"__main__\":."}
      ], hint:"with open(caminho, \"w\", encoding=\"utf-8\") as f: json.dump(dados, f)", solution:`import json

def guardar_config(caminho, dados):
    with open(caminho, "w", encoding="utf-8") as f:
        json.dump(dados, f, indent=2, ensure_ascii=False)

if __name__ == "__main__":
    guardar_config("config.json", {"tema": "dark", "versao": 2})`}
    ],
    quiz: {
      q: "Para que serve o bloco if __name__ == \"__main__\": num ficheiro Python?",
      options: [
        "Executa o código apenas quando o ficheiro é corrido diretamente, não quando é importado.",
        "É obrigatório para o Python conseguir definir funções.",
        "Acelera a execução de ciclos for.",
        "Cria automaticamente um ambiente virtual venv."
      ],
      answer: 0,
      explain: "Quando um ficheiro é importado, __name__ vale o nome do módulo; quando corre diretamente, vale \"__main__\"."
    }
  },
  {
    id: "py-debug-erros",
    module: "Qualidade",
    title: "Debug, Erros Comuns e Boas Práticas",
    level: "médio",
    minutes: 28,
    exam: true,
    summary: "Ler Tracebacks de baixo para cima, erros clássicos, armadilha dos argumentos default mutáveis e testes com assert.",
    body: [
      {type:"text", html:`
        <p>Saber ler um <strong>Traceback</strong> poupa horas de frustração. Em Python, lê sempre <strong>de baixo para cima</strong>: a última linha diz o tipo e a mensagem do erro, e a linha imediatamente acima indica o ficheiro e a linha exata do teu código onde falhou.</p>
        <ul>
          <li><code>IndentationError</code>: mistura de tabs/espaços ou bloco mal alinhado.</li>
          <li><code>IndexError</code> / <code>KeyError</code>: índice fora da lista ou chave ausente no dicionário.</li>
          <li><code>TypeError</code> / <code>ValueError</code>: tipos incompatíveis (ex.: <code>"5" + 2</code>) ou conversão inválida (<code>int("abc")</code>).</li>
          <li><strong>Testes rápidos com <code>assert</code>:</strong> confirma casos normais e casos limite (lista vazia, zero, negativos) logo após escreveres a função.</li>
        </ul>`},
      {type:"callout", tone:"warn", html:"<strong>Armadilha famosa de Python:</strong> nunca uses uma lista ou dicionário como valor por omissão num parâmetro (<code>def add(x, lista=[]):</code>)! Essa lista é criada <em>uma única vez</em> quando a função é definida e é partilhada entre todas as chamadas. Usa <code>lista=None</code> e inicializa dentro da função."},
      {type:"code", title:"debug_boas_praticas.py", code:`# CORRETO: usar None em vez de [] como valor default
def adicionar_item(item, lista=None):
    if lista is None:
        lista = []
    lista.append(item)
    return lista

def media(notas):
    if not notas:
        return 0.0
    return sum(notas) / len(notas)

# Testes rápidos com assert
assert adicionar_item(1) == [1]
assert adicionar_item(2) == [2]  # não acumulou o 1!
assert media([10, 20]) == 15.0
assert media([]) == 0.0
print("Todos os testes passaram!")`},
      {type:"table", rows:[
        ["IndentationError", "Indentação desalinhada ou mistura de Tab com espaços."],
        ["IndexError", "Acesso a posição inexistente numa lista/string (ex.: lista[len(lista)])."],
        ["KeyError", "Chave não encontrada num dict (evita com d.get(chave, padrao))."],
        ["TypeError", "Operação entre tipos incompatíveis (ex.: somar str com int)."],
        ["ValueError", "Tipo certo mas valor inválido (ex.: int(\"ola\"))."],
        ["assert condicao", "Lança AssertionError se a condição falhar — ótimo para testar funções."]
      ]},
      {type:"exercise", id:"ex-py-debug", prompt:"Corrige a função registar(valor, historico=None) para evitar default mutável [] e adiciona dois testes com assert.", starter:`def registar(valor, historico=[]):
    historico.append(valor)
    return historico

# corrige o parâmetro default e escreve dois assert`, checks:[
        {re:"historico\\s*=\\s*None", msg:"Usa historico=None na assinatura da função."},
        {re:"if\\s+historico\\s+is\\s+None\\s*:", msg:"Cria nova lista com if historico is None: historico = []."},
        {re:"assert\\s+", msg:"Escreve testes de verificação com assert."}
      ], hint:"def registar(valor, historico=None):\n    if historico is None:\n        historico = []\n    historico.append(valor)\n    return historico\nassert registar(1) == [1]", solution:`def registar(valor, historico=None):
    # Cria uma lista nova apenas se não for passada nenhuma
    if historico is None:
        historico = []
    historico.append(valor)
    return historico

assert registar("A") == ["A"]
assert registar("B") == ["B"]`}
    ],
    quiz: {
      q: "Por onde deves começar a ler um Traceback de erro em Python?",
      options: [
        "Pela última linha (de baixo para cima), onde aparece o tipo de erro e a linha que falhou.",
        "Pela primeira linha no topo, ignorando o fim.",
        "Apenas pelos números de memória em hexadecimal.",
        "O Traceback não indica a linha do erro."
      ],
      answer: 0,
      explain: "Em Python o Traceback termina com o tipo exato da exceção e o ponto mais recente da pilha onde ocorreu."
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
      ], hint:"for n in notas: if n >= 9.5: total += 1", solution:`def contar_aprovados(notas):
    total = 0
    # Percorre todas as notas e conta as aprovações
    for n in notas:
        if n >= 9.5:
            total += 1
    return total`}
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
  "Sei definir funções com def, parâmetros por omissão (sem [] mutável) e return.",
  "Domino listas, tuplos, índices negativos e slicing [inicio:fim:passo].",
  "Sei criar matrizes 2D com comprehension e escrever funções recursivas com caso base.",
  "Sei usar dicionários (.get(), .items()), conjuntos (set) e métodos de str.",
  "Consigo ler e escrever ficheiros com with open(), CSV/JSON e tratar exceções.",
  "Sei criar classes com __init__, self, __str__ e herança.",
  "Consigo escrever list comprehensions, lambdas e usar if __name__ == '__main__':.",
  "Sei ler Tracebacks de baixo para cima e validar funções com assert.",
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
  ["Como evitar KeyError ao ler um dicionário?", "Usando d.get(chave, valor_padrao) em vez de d[chave]."],
  ["Porque evitar [[0] * 3] * 3 para criar matrizes?", "Porque todas as linhas apontam para a mesma lista; usa [[0] * 3 for _ in range(3)]."],
  ["O que lança Python se uma recursão não tiver caso base?", "RecursionError (limite máximo de profundidade de recursão excedido)."],
  ["Porque não usar lista=[] como argumento default numa função?", "Porque a lista é criada uma só vez na definição e partilhada entre chamadas; usa None."],
  ["Qual a diferença entre TypeError e ValueError?", "TypeError é tipo incompatível ('5' + 2); ValueError é tipo certo mas valor inválido (int('abc'))."],
  ["Para que serve if __name__ == '__main__':?", "Para executar código apenas quando o script corre diretamente e não quando é importado."],
  ["Como copiar uma lista sem partilhar a mesma referência?", "Usando a.copy(), a[:] ou list(a) em vez de b = a."],
  ["O que faz assert numa função de teste?", "Verifica uma condição e lança AssertionError se for falsa."]
];

const pythonExamBank = [
  {
    q: "Qual é o output deste código com listas?",
    code: `a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)`,
    options: ["[1, 2, 3, 4]", "[1, 2, 3]", "[4]", "Erro de execução"],
    answer: 0,
    explain: "b = a copia apenas a referência para a mesma lista mutável; para copiar usa a.copy() ou a[:].",
    lessonId: "py-colecoes"
  },
  {
    q: "O que imprime este código com divisão em Python?",
    code: `print(7 / 2, 7 // 2)`,
    options: ["3.5 3", "3 3", "3.5 3.5", "3 3.5"],
    answer: 0,
    explain: "/ faz sempre divisão real (float: 3.5), enquanto // faz divisão inteira (3).",
    lessonId: "py-sintaxe"
  },
  {
    q: "Qual é o output deste ciclo com range?",
    code: `total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)`,
    options: ["10", "15", "9", "14"],
    answer: 0,
    explain: "range(1, 5) gera 1, 2, 3 e 4 (o 5 é exclusivo), cuja soma é 1 + 2 + 3 + 4 = 10.",
    lessonId: "py-controlo"
  },
  {
    q: "O que imprime se o utilizador escrever 5 no input()?",
    code: `x = input()  # utilizador escreve 5\nprint(x * 3)`,
    options: ["555", "15", "Erro TypeError", "5 5 5"],
    answer: 0,
    explain: "input() devolve uma str (\"5\"); multiplicar uma string por 3 repete o texto: \"555\".",
    lessonId: "py-sintaxe"
  },
  {
    q: "Qual é o resultado deste slicing?",
    code: `s = "JavaDex"\nprint(s[-3:])`,
    options: ["Dex", "Jav", "aDe", "x"],
    answer: 0,
    explain: "O índice -3 começa nos últimos 3 carateres e vai até ao fim, resultando em \"Dex\".",
    lessonId: "py-colecoes"
  },
  {
    q: "O que imprime este código com sort()?",
    code: `nums = [3, 1, 2]\nx = nums.sort()\nprint(x)`,
    options: ["None", "[1, 2, 3]", "[3, 1, 2]", "Erro de tipo"],
    answer: 0,
    explain: "list.sort() ordena in-place e devolve None. Para obter uma nova lista ordenada usa sorted(nums).",
    lessonId: "py-colecoes"
  },
  {
    q: "O que imprime este código com dicionários?",
    code: `d = {"a": 1}\nprint(d.get("b", 0))`,
    options: ["0", "None", "Lança KeyError", "1"],
    answer: 0,
    explain: "d.get(\"b\", 0) devolve o valor por omissão 0 quando a chave não existe, sem lançar KeyError.",
    lessonId: "py-dicts-sets"
  },
  {
    q: "Qual é a armadilha neste código com função?",
    code: `def soma(a, b):\n    print(a + b)\n\nr = soma(2, 3)\nprint(r)`,
    options: ["Imprime 5 e depois None.", "Imprime 5 duas vezes.", "Lança NameError.", "Não imprime nada."],
    answer: 0,
    explain: "A função faz print(5) mas não tem return, pelo que devolve None para a variável r.",
    lessonId: "py-funcoes"
  },
  {
    q: "O que produz esta list comprehension?",
    code: `res = [x for x in range(6) if x % 2 == 1]\nprint(res)`,
    options: ["[1, 3, 5]", "[0, 2, 4]", "[1, 2, 3, 4, 5]", "[1, 3, 5, 7]"],
    answer: 0,
    explain: "range(6) gera 0..5; o filtro x % 2 == 1 seleciona apenas os ímpares: [1, 3, 5].",
    lessonId: "py-modulos-funcional"
  },
  {
    q: "O que acontece ao tentar alterar um elemento de um tuplo?",
    code: `t = (10, 20, 30)\nt[0] = 99`,
    options: ["Lança TypeError porque tuplos são imutáveis.", "Altera t para (99, 20, 30).", "Converte t numa lista automaticamente.", "Ignora a atribuição sem erro."],
    answer: 0,
    explain: "Tuplos são imutáveis em Python; tentar reatribuir um índice lança TypeError.",
    lessonId: "py-colecoes"
  },
  {
    q: "Qual é o output deste código com matriz criada incorretamente?",
    code: `m = [[0] * 2] * 3\nm[0][1] = 9\nprint(m[2][1])`,
    options: ["9", "0", "Lança IndexError", "None"],
    answer: 0,
    explain: "[[0] * 2] * 3 cria 3 referências para a mesma lista interna; mudar m[0][1] altera também m[2][1].",
    lessonId: "py-matrizes-recursao"
  },
  {
    q: "Qual é o output da função recursiva seguinte?",
    code: `def contar(n):\n    if n == 0:\n        return 0\n    return 1 + contar(n - 1)\nprint(contar(4))`,
    options: ["4", "10", "3", "RecursionError"],
    answer: 0,
    explain: "Cada chamada soma 1 até n == 0, contando exatamente 4 passos: 1 + 1 + 1 + 1 + 0 = 4.",
    lessonId: "py-matrizes-recursao"
  },
  {
    q: "O que imprime este código com argumento default mutável?",
    code: `def f(x, acc=[]):\n    acc.append(x)\n    return acc\nprint(f(1))\nprint(f(2))`,
    options: ["[1] e depois [1, 2]", "[1] e depois [2]", "[1, 2] duas vezes", "Erro TypeError"],
    answer: 0,
    explain: "A lista default [] é criada apenas uma vez na definição da função e partilhada entre chamadas; a 2.ª chamada ainda contém o 1.",
    lessonId: "py-debug-erros"
  },
  {
    q: "Qual exceção é lançada ao executar int(\"12a\")?",
    code: `n = int("12a")`,
    options: ["ValueError", "TypeError", "SyntaxError", "KeyError"],
    answer: 0,
    explain: "int() aceita strings (tipo certo), mas \"12a\" não é um número válido, gerando ValueError.",
    lessonId: "py-debug-erros"
  },
  {
    q: "Qual é o output deste código com set?",
    code: `s = set([1, 2, 2, 3, 1])\nprint(len(s))`,
    options: ["3", "5", "2", "Erro de sintaxe"],
    answer: 0,
    explain: "set remove automaticamente duplicados, ficando {1, 2, 3} com comprimento 3.",
    lessonId: "py-dicts-sets"
  },
  {
    q: "O que imprime este código com POO em Python?",
    code: `class Contador:\n    def __init__(self):\n        self.v = 0\n    def inc(self):\n        self.v += 1\nc = Contador()\nc.inc()\nc.inc()\nprint(c.v)`,
    options: ["2", "0", "1", "AttributeError"],
    answer: 0,
    explain: "c.v inicia a 0 no __init__ e inc() incrementa-o duas vezes, ficando 2.",
    lessonId: "py-poo"
  },
  {
    q: "O que devolve json.loads('{\"nota\": 18}')[\"nota\"]?",
    code: `import json\nd = json.loads('{"nota": 18}')\nprint(d["nota"])`,
    options: ["18", "\"18\"", "KeyError", "None"],
    answer: 0,
    explain: "json.loads converte a string JSON num dicionário Python onde d[\"nota\"] é o inteiro 18.",
    lessonId: "py-modulos-dados"
  },
  {
    q: "O que acontece quando um bloco with open(...) termina com uma exceção lá dentro?",
    code: `with open("dados.txt", "r") as f:\n    1 / 0`,
    options: ["O ficheiro é fechado automaticamente e a exceção continua a propagar-se.", "O ficheiro fica aberto até reiniciar o PC.", "O with ignora e silencia o ZeroDivisionError.", "Devolve None sem erro."],
    answer: 0,
    explain: "O gestor de contexto with garante sempre o fecho do ficheiro (__exit__), sem esconder a exceção.",
    lessonId: "py-ficheiros-erros"
  }
];
