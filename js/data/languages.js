const languages = {
  java: {
    id: "java",
    name: "Java",
    codeLang: "Java",
    subtitle: "Guia de estudo de Java",
    sideTitle: "Percurso Java",
    searchPlaceholder: "Pesquisar Java: herança, arrays, exceções...",
    emptySearch: 'Nada encontrado. Experimenta "String", "Map", "POO" ou "exceções".',
    kicker: "Estudo prático de Java",
    heroTitle: "O essencial para aprender Java",
    heroDesc: "Este site junta teoria direta, exemplos pequenos, armadilhas de exame, exercícios validados no browser, quizzes e uma checklist. A ideia é estudares quase tudo aqui e depois praticares em IDE.",
    examLessonId: "exame",
    codeSectionTitle: "Exemplo em Java",
    phases: [
      ["01", "Base da linguagem", "Começa por sintaxe, tipos, condições, ciclos e métodos."],
      ["02", "Dados e algoritmos", "Treina arrays, Strings, percursos, pesquisas e acumuladores."],
      ["03", "POO a sério", "Consolida classes, objetos, encapsulamento, herança e interfaces."],
      ["04", "Exame", "Resolve exercícios completos, revê erros e treina no papel."]
    ],
    howto: [
      "Faz as lições pela ordem. Se já souberes um tópico, faz o quiz e o exercício.",
      "Quando errares, escreve uma nota curta: regra, exemplo e erro que cometeste.",
      'No fim, abre "Treino de exame" e resolve sem copiar.',
      "Na IDE, cria um ficheiro pequeno por tópico e compila mesmo."
    ],
    lessons: lessons,
    checklist: checklist,
    flashcards: flashcards,
    examBank: javaExamBank,
    stateKey: "javadex-state",
    flashKey: "javadex-flash",
    notesKey: "javadex-notes",
    defaultView: "dashboard"
  },
  python: {
    id: "python",
    name: "Python",
    codeLang: "Python",
    subtitle: "Guia de estudo de Python",
    sideTitle: "Percurso Python",
    searchPlaceholder: "Pesquisar Python: listas, dicts, ficheiros...",
    emptySearch: 'Nada encontrado. Experimenta "listas", "dict", "POO" ou "ficheiros".',
    kicker: "Estudo prático de Python",
    heroTitle: "O essencial para aprender Python",
    heroDesc: "Teoria direta, exemplos curtos, armadilhas típicas de exame, exercícios validados no browser, quizzes e checklist adaptados para dominares Python rapidamente.",
    examLessonId: "py-exame",
    codeSectionTitle: "Exemplo em Python",
    phases: [
      ["01", "Base de Python", "Domina indentação, tipos dinâmicos, ciclos com range e funções."],
      ["02", "Estruturas de dados", "Treina listas, slicing, tuplos, dicionários, conjuntos e strings."],
      ["03", "Robustez e POO", "Consolida ficheiros com with, exceções, classes e comprehensions."],
      ["04", "Exame", "Resolve padrões de exame, testa casos limite e pratica sem copiar."]
    ],
    howto: [
      "Segue as lições por ordem e testa os exemplos no interpretador python3.",
      "Aponta nas notas erros típicos como range exclusivo, input() em str e cópias de listas.",
      'No fim, abre "Treino de exame" e resolve sem consultar a dica.',
      "Pratica num editor (VS Code / PyCharm) escrevendo scripts completos."
    ],
    lessons: pythonLessons,
    checklist: pythonChecklist,
    flashcards: pythonFlashcards,
    examBank: pythonExamBank,
    stateKey: "javadex-python-state",
    flashKey: "javadex-python-flash",
    notesKey: "javadex-python-notes",
    defaultView: "dashboard"
  },
  c: {
    id: "c",
    name: "C",
    codeLang: "C",
    subtitle: "Guia de estudo de C",
    sideTitle: "Percurso C",
    searchPlaceholder: "Pesquisar C: ponteiros, malloc, structs...",
    emptySearch: 'Nada encontrado. Experimenta "ponteiros", "malloc", "structs" ou "scanf".',
    kicker: "Estudo prático de C",
    heroTitle: "O essencial para aprender C",
    heroDesc: "Guia focado no que realmente importa em C: compilação com gcc, arrays e strings terminadas em '\\0', ponteiros, memória dinâmica, structs, ficheiros e treino de exame.",
    examLessonId: "c-exame",
    codeSectionTitle: "Exemplo em C",
    phases: [
      ["01", "Base e compilação", "Começa por gcc -Wall, tipos, printf/scanf, ciclos e funções."],
      ["02", "Arrays e strings", "Domina passagem de tamanho, '\\0' e funções de <string.h>."],
      ["03", "Ponteiros e memória", "Percebe &, *, malloc/free, structs e o operador seta (->)."],
      ["04", "Exame", "Treina ficheiros, elimina Segmentation Faults e simula em papel."]
    ],
    howto: [
      "Compila sempre localmente com gcc -Wall -Wextra -std=c11 para apanhar avisos.",
      "Regista nas notas regras críticas como & no scanf, '\\0' e pares malloc/free.",
      'No fim, abre "Treino de exame" e desenha os ponteiros em papel.',
      "Executa testes com casos limite (n=0, NULL, strings vazias)."
    ],
    lessons: cLessons,
    checklist: cChecklist,
    flashcards: cFlashcards,
    examBank: cExamBank,
    stateKey: "javadex-c-state",
    flashKey: "javadex-c-flash",
    notesKey: "javadex-c-notes",
    defaultView: "dashboard"
  }
};
