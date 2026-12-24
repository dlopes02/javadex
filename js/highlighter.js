function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function highlightCode(code, lang = currentLang, activeLine = null) {
  const profiles = {
    java: {
      keywords: new Set([
        "public","private","protected","class","interface","abstract","extends","implements",
        "static","final","void","return","if","else","switch","case","default","for","while",
        "do","break","continue","new","this","super","try","catch","finally","throw","throws",
        "import","package","record","true","false","null","var","instanceof","enum"
      ]),
      types: new Set([
        "int","double","float","long","short","byte","boolean","char",
        "String","StringBuilder","System","Math","List","ArrayList","Set","HashSet",
        "Map","HashMap","Optional","Files","Path","IOException","IllegalArgumentException",
        "NullPointerException","NumberFormatException","ArrayIndexOutOfBoundsException",
        "StackOverflowError","ArithmeticException","Comparable","Comparator","Collections",
        "Objects","Scanner","Locale","Integer","Double","Boolean","Object","Collectors"
      ]),
      tokenRe: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[A-Za-z_]\w*|\b\d+(?:\.\d+)?[fFdDlL]?\b|\b[A-Za-z_]\w*\b)/g
    },
    python: {
      keywords: new Set([
        "def","class","return","if","elif","else","for","while","in","not","and","or","is",
        "import","from","as","try","except","finally","raise","with","pass","break","continue",
        "lambda","yield","True","False","None","global","nonlocal","assert","del"
      ]),
      types: new Set([
        "int","float","str","bool","list","dict","set","tuple","print","len","range","input",
        "open","sum","min","max","sorted","enumerate","zip","map","filter","type","isinstance",
        "ValueError","TypeError","KeyError","IndexError","IndentationError","RecursionError",
        "ZeroDivisionError","FileNotFoundError","UnboundLocalError","Path","json","csv","self"
      ]),
      tokenRe: /(#[^\n]*|"""[\s\S]*?"""|'''[\s\S]*?'''|f?"(?:\\.|[^"\\])*"|f?'(?:\\.|[^'\\])*'|@[A-Za-z_]\w*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g
    },
    c: {
      keywords: new Set([
        "if","else","switch","case","default","for","while","do","break","continue","return",
        "struct","typedef","enum","union","const","static","extern","sizeof","void","NULL",
        "true","false","auto","register","volatile","goto"
      ]),
      types: new Set([
        "int","float","double","char","long","short","unsigned","signed","size_t","bool","FILE",
        "printf","scanf","fgets","fprintf","fscanf","fopen","fclose","perror",
        "malloc","calloc","realloc","free","strlen","strcpy","strncpy","strcmp","strcat","atoi","strtol"
      ]),
      tokenRe: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|^\s*#[A-Za-z_]\w*(?:[ \t]*<[^>]+>)?|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b0x[0-9a-fA-F]+\b|\b\d+(?:\.\d+)?[fFuUlL]*\b|\b[A-Za-z_]\w*\b)/gm
    }
  };

  const p = profiles[lang] || profiles.java;
  const tokenRe = new RegExp(p.tokenRe.source, p.tokenRe.flags);

  let html = "";
  let last = 0;
  let m;
  while ((m = tokenRe.exec(code)) !== null) {
    if (m.index > last) {
      html += escapeHtml(code.slice(last, m.index));
    }
    const tok = m[0];
    let cls = "";
    if (lang === "python" && tok.startsWith("#")) cls = "tok-com";
    else if (lang === "c" && /^\s*#/.test(tok)) cls = "tok-ann";
    else if (tok.startsWith("//") || tok.startsWith("/*")) cls = "tok-com";
    else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('f"') || tok.startsWith("f'")) cls = "tok-str";
    else if (tok.startsWith("@")) cls = "tok-ann";
    else if (/^\d/.test(tok)) cls = "tok-num";
    else if (p.keywords.has(tok)) cls = "tok-kw";
    else if (p.types.has(tok)) cls = "tok-type";

    if (cls) {
      if (tok.includes("\n")) {
        html += tok.split("\n").map(part => `<span class="${cls}">${escapeHtml(part)}</span>`).join("\n");
      } else {
        html += `<span class="${cls}">${escapeHtml(tok)}</span>`;
      }
    } else {
      html += escapeHtml(tok);
    }
    last = tokenRe.lastIndex;
  }
  if (last < code.length) {
    html += escapeHtml(code.slice(last));
  }

  return html.split("\n").map((line, idx) => {
    const lineNum = idx + 1;
    const isActive = activeLine === lineNum;
    const marker = isActive ? `<span class="step-arrow" aria-hidden="true">▶</span>` : "";
    return `<span class="code-line${isActive ? " active-step" : ""}"><span class="ln" aria-hidden="true">${marker}${lineNum}</span><span class="cl">${line}</span></span>`;
  }).join("");
}

function highlightJava(code) {
  return highlightCode(code, "java");
}
