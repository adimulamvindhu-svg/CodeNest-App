/**
 * CodeNest Client-Side Code Runner
 * - HTML & CSS: Real live preview inside sandboxed iframe
 * - JavaScript: Real in-browser console execution
 * - Python, Java, C, C++: Lightweight beginner-friendly client-side evaluator
 */

function formatValue(val) {
  if (val === undefined) return 'undefined';
  if (val === null) return 'null';
  if (typeof val === 'object') {
    try {
      return JSON.stringify(val);
    } catch {
      return String(val);
    }
  }
  return String(val);
}

/* ---------- HTML & CSS Live Preview ---------- */
function buildHtmlPreview(code) {
  const hasDoc = /<html[\s>]/i.test(code);
  if (hasDoc) return code;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  body {
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    padding: 20px;
    margin: 0;
    color: #0f172a;
    line-height: 1.6;
  }
  h1, h2, h3 { margin-top: 0; }
  a { color: #2563eb; }
  button { cursor: pointer; }
</style>
</head>
<body>
${code}
</body>
</html>`;
}

function buildCssPreview(cssCode, previewHtml) {
  const bodyHtml =
    previewHtml ||
    `<div class="card">
  <h1>Hello, CodeNest!</h1>
  <p>Edit the CSS to style this live card, buttons, and layout.</p>
  <button class="btn">Explore</button>
</div>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  * { box-sizing: border-box; }
  body {
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    padding: 20px;
    margin: 0;
    background: #f8fafc;
    color: #0f172a;
  }
</style>
<style>
${cssCode}
</style>
</head>
<body>
${bodyHtml}
</body>
</html>`;
}

/* ---------- JavaScript Runner ---------- */
function runJavaScript(code) {
  const logs = [];
  const customConsole = {
    log: (...args) => logs.push({ type: 'log', text: args.map(formatValue).join(' ') }),
    info: (...args) => logs.push({ type: 'info', text: args.map(formatValue).join(' ') }),
    warn: (...args) => logs.push({ type: 'warn', text: args.map(formatValue).join(' ') }),
    error: (...args) => logs.push({ type: 'error', text: args.map(formatValue).join(' ') }),
  };

  try {
    // eslint-disable-next-line no-new-func
    const runner = new Function('console', `'use strict';\n${code}`);
    runner(customConsole);
    if (logs.length === 0) {
      logs.push({
        type: 'info',
        text: 'Code ran with no errors. Tip: Use console.log(...) to display output here.',
      });
    }
    return { mode: 'console', ok: true, logs, plainText: logs.map((l) => l.text).join('\n') };
  } catch (err) {
    logs.push({ type: 'error', text: `${err.name}: ${err.message}` });
    return { mode: 'console', ok: false, logs, plainText: logs.map((l) => l.text).join('\n') };
  }
}

/* ---------- Safe Expression Evaluator ---------- */
function evalSafeExpr(expr, env) {
  const trimmed = expr.trim();
  if (!trimmed) return '';

  // Single string literal check (fast path: ensure quotes match only at boundaries)
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    const q = trimmed[0];
    let hasInternalClose = false;
    for (let i = 1; i < trimmed.length - 1; i++) {
      if (trimmed[i] === q && trimmed[i - 1] !== '\\') {
        hasInternalClose = true;
        break;
      }
    }
    if (!hasInternalClose) {
      return trimmed.slice(1, -1).replace(/\\n/g, '\n').replace(/\\t/g, '\t');
    }
  }

  // Python f-string support
  const fStrMatch = trimmed.match(/^f(["'])([\s\S]*)\1$/);
  if (fStrMatch) {
    return fStrMatch[2]
      .replace(/\{([^}]+)\}/g, (_, inner) => String(evalSafeExpr(inner, env)))
      .replace(/\\n/g, '\n')
      .replace(/\\t/g, '\t');
  }

  // Normalize Python/C/Java literals for safe Function evaluation
  let jsExpr = trimmed
    .replace(/\bTrue\b/g, 'true')
    .replace(/\bFalse\b/g, 'false')
    .replace(/\bNone\b/g, 'null')
    .replace(/\band\b/g, '&&')
    .replace(/\bor\b/g, '||')
    .replace(/\bnot\s+/g, '!')
    .replace(/\bstr\(([^)]+)\)/g, 'String($1)')
    .replace(/\bint\(([^)]+)\)/g, 'Math.trunc(Number($1))')
    .replace(/\bfloat\(([^)]+)\)/g, 'Number($1)')
    .replace(/\blen\(([^)]+)\)/g, '($1).length')
    .replace(/\bsum\(([^)]+)\)/g, '($1).reduce((a,b)=>a+b,0)')
    .replace(/\bmax\(([^)]+)\)/g, 'Math.max(...(Array.isArray($1)?$1:[$1]))')
    .replace(/\bmin\(([^)]+)\)/g, 'Math.min(...(Array.isArray($1)?$1:[$1]))')
    .replace(/\bround\(([^)]+)\)/g, 'Math.round($1)')
    .replace(/\babs\(([^)]+)\)/g, 'Math.abs($1)')
    .replace(/\.upper\(\)/g, '.toUpperCase()')
    .replace(/\.lower\(\)/g, '.toLowerCase()')
    .replace(/\.title\(\)/g, '.replace(/\\b\\w/g, c => c.toUpperCase())')
    .replace(/\.size\(\)/g, '.length')
    .replace(/\.length\(\)/g, '.length');

  try {
    const keys = Object.keys(env);
    const vals = keys.map((k) => env[k]);
    // eslint-disable-next-line no-new-func
    const fn = new Function(...keys, `"use strict"; return (${jsExpr});`);
    return fn(...vals);
  } catch {
    return trimmed;
  }
}

function splitTopLevel(str, delimiter = ',') {
  const parts = [];
  let cur = '';
  let depth = 0;
  let quote = null;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (quote) {
      cur += ch;
      if (ch === quote && str[i - 1] !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    if (ch === ')' || ch === ']' || ch === '}') depth--;
    if (ch === delimiter && depth === 0) {
      parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

/* ---------- Lightweight Python Runner ---------- */
function runPython(code) {
  const logs = [];
  const env = {};
  const lines = code.replace(/\r\n/g, '\n').split('\n');
  let i = 0;

  function execBlock(startIdx, minIndent) {
    let idx = startIdx;
    while (idx < lines.length) {
      const raw = lines[idx];
      const stripped = raw.trim();
      if (!stripped || stripped.startsWith('#')) {
        idx++;
        continue;
      }
      const indent = raw.search(/\S/);
      if (indent < minIndent) break;

      // For loop: for x in range(...) or for x in list:
      const forRange = stripped.match(/^for\s+(\w+)\s+in\s+range\(([^)]+)\)\s*:/);
      if (forRange) {
        const varName = forRange[1];
        const rArgs = splitTopLevel(forRange[2]).map((a) => Number(evalSafeExpr(a, env)));
        let start = 0, end = 0, step = 1;
        if (rArgs.length === 1) end = rArgs[0];
        else if (rArgs.length === 2) [start, end] = rArgs;
        else if (rArgs.length >= 3) [start, end, step] = rArgs;
        let nextIdx = idx + 1;
        let iterGuard = 0;
        for (let v = start; step > 0 ? v < end : v > end; v += step) {
          if (++iterGuard > 200) break;
          env[varName] = v;
          nextIdx = execBlock(idx + 1, indent + 1);
        }
        // Skip block if loop ran 0 times
        if (iterGuard === 0) {
          while (nextIdx < lines.length) {
            const t = lines[nextIdx].trim();
            if (!t || t.startsWith('#')) { nextIdx++; continue; }
            if (lines[nextIdx].search(/\S/) <= indent) break;
            nextIdx++;
          }
        }
        idx = nextIdx;
        continue;
      }

      const forIn = stripped.match(/^for\s+(\w+)\s+in\s+(.+)\s*:/);
      if (forIn) {
        const varName = forIn[1];
        const seq = evalSafeExpr(forIn[2], env);
        let nextIdx = idx + 1;
        if (Array.isArray(seq) || typeof seq === 'string') {
          let ran = false;
          for (const item of seq) {
            ran = true;
            env[varName] = item;
            nextIdx = execBlock(idx + 1, indent + 1);
          }
          if (!ran) {
            while (nextIdx < lines.length && (lines[nextIdx].trim() === '' || lines[nextIdx].search(/\S/) > indent)) {
              nextIdx++;
            }
          }
        }
        idx = nextIdx;
        continue;
      }

      // If / elif / else
      const ifMatch = stripped.match(/^if\s+(.+)\s*:/);
      if (ifMatch) {
        let matched = Boolean(evalSafeExpr(ifMatch[1], env));
        let cursor = idx + 1;
        if (matched) {
          cursor = execBlock(cursor, indent + 1);
        } else {
          while (cursor < lines.length) {
            const t = lines[cursor].trim();
            if (!t || t.startsWith('#')) { cursor++; continue; }
            if (lines[cursor].search(/\S/) <= indent) break;
            cursor++;
          }
        }
        while (cursor < lines.length) {
          const t = lines[cursor].trim();
          const cIndent = lines[cursor].search(/\S/);
          if (!t || t.startsWith('#')) { cursor++; continue; }
          if (cIndent !== indent) break;
          const elifMatch = t.match(/^elif\s+(.+)\s*:/);
          const elseMatch = t.match(/^else\s*:/);
          if (elifMatch) {
            const runThis = !matched && Boolean(evalSafeExpr(elifMatch[1], env));
            cursor++;
            if (runThis) {
              matched = true;
              cursor = execBlock(cursor, indent + 1);
            } else {
              while (cursor < lines.length) {
                const nt = lines[cursor].trim();
                if (!nt || nt.startsWith('#')) { cursor++; continue; }
                if (lines[cursor].search(/\S/) <= indent) break;
                cursor++;
              }
            }
          } else if (elseMatch) {
            cursor++;
            if (!matched) {
              matched = true;
              cursor = execBlock(cursor, indent + 1);
            } else {
              while (cursor < lines.length) {
                const nt = lines[cursor].trim();
                if (!nt || nt.startsWith('#')) { cursor++; continue; }
                if (lines[cursor].search(/\S/) <= indent) break;
                cursor++;
              }
            }
          } else {
            break;
          }
        }
        idx = cursor;
        continue;
      }

      // Skip def header nicely (supports simple single-return / print functions)
      const defMatch = stripped.match(/^def\s+(\w+)\s*\(([^)]*)\)\s*:/);
      if (defMatch) {
        const fnName = defMatch[1];
        const params = defMatch[2].split(',').map((p) => p.trim()).filter(Boolean);
        const bodyStart = idx + 1;
        let bodyEnd = bodyStart;
        while (bodyEnd < lines.length) {
          const nt = lines[bodyEnd].trim();
          if (!nt || nt.startsWith('#')) { bodyEnd++; continue; }
          if (lines[bodyEnd].search(/\S/) <= indent) break;
          bodyEnd++;
        }
        const bodyLines = lines.slice(bodyStart, bodyEnd);
        env[fnName] = (...args) => {
          const localEnv = { ...env };
          params.forEach((p, pi) => { localEnv[p] = args[pi]; });
          for (const bl of bodyLines) {
            const bt = bl.trim();
            if (!bt || bt.startsWith('#')) continue;
            const retM = bt.match(/^return\s+(.+)/);
            if (retM) return evalSafeExpr(retM[1], localEnv);
            const prM = bt.match(/^print\((.*)\)$/);
            if (prM) {
              const pArgs = splitTopLevel(prM[1]).map((a) => formatValue(evalSafeExpr(a, localEnv)));
              logs.push({ type: 'log', text: pArgs.join(' ') });
            }
          }
          return undefined;
        };
        idx = bodyEnd;
        continue;
      }

      // print(...)
      const printMatch = stripped.match(/^print\((.*)\)$/);
      if (printMatch) {
        const args = splitTopLevel(printMatch[1]);
        let sep = ' ';
        const values = [];
        for (const arg of args) {
          const sepM = arg.match(/^sep\s*=\s*(["'])(.*)\1$/);
          if (sepM) {
            sep = sepM[2];
          } else {
            const v = evalSafeExpr(arg, env);
            values.push(Array.isArray(v) ? JSON.stringify(v) : formatValue(v));
          }
        }
        logs.push({ type: 'log', text: values.join(sep) });
        idx++;
        continue;
      }

      // Dict/list assignment or variable assignment
      const augAssign = stripped.match(/^(\w+)\s*(\+=|-=|\*=)\s*(.+)$/);
      if (augAssign) {
        const [, name, op, rhs] = augAssign;
        const val = evalSafeExpr(rhs, env);
        if (op === '+=') env[name] = (env[name] ?? 0) + val;
        if (op === '-=') env[name] = (env[name] ?? 0) - val;
        if (op === '*=') env[name] = (env[name] ?? 0) * val;
        idx++;
        continue;
      }

      const appendMatch = stripped.match(/^(\w+)\.append\((.+)\)$/);
      if (appendMatch && Array.isArray(env[appendMatch[1]])) {
        env[appendMatch[1]].push(evalSafeExpr(appendMatch[2], env));
        idx++;
        continue;
      }

      const assignMatch = stripped.match(/^(\w+)\s*=\s*(.+)$/);
      if (assignMatch && !stripped.includes('==')) {
        env[assignMatch[1]] = evalSafeExpr(assignMatch[2], env);
        idx++;
        continue;
      }

      // Standalone function call (e.g. greet("Maya"))
      const callMatch = stripped.match(/^(\w+)\((.*)\)$/);
      if (callMatch && typeof env[callMatch[1]] === 'function') {
        const callArgs = splitTopLevel(callMatch[2]).map((a) => evalSafeExpr(a, env));
        env[callMatch[1]](...callArgs);
        idx++;
        continue;
      }

      idx++;
    }
    return idx;
  }

  try {
    execBlock(i, 0);
    if (logs.length === 0) {
      logs.push({
        type: 'info',
        text: 'Executed in browser simulator. Use print(...) to show output.',
      });
    }
    return {
      mode: 'console',
      ok: true,
      simulated: true,
      logs,
      plainText: logs.map((l) => l.text).join('\n'),
    };
  } catch (err) {
    logs.push({ type: 'error', text: `Error: ${err.message}` });
    return { mode: 'console', ok: false, simulated: true, logs, plainText: err.message };
  }
}

/* ---------- Lightweight C-Family (Java, C, C++) Runner ---------- */
function formatPrintf(fmt, args) {
  let argIdx = 0;
  return fmt
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t')
    .replace(/%%|%(\.\d+)?[dfscl]/g, (spec, prec) => {
      if (spec === '%%') return '%';
      const val = args[argIdx++];
      if (spec.endsWith('f')) {
        const digits = prec ? Number(prec.slice(1)) : 2;
        return Number(val ?? 0).toFixed(digits);
      }
      if (spec.endsWith('d') || spec.endsWith('l')) return Math.trunc(Number(val ?? 0));
      return String(val ?? '');
    });
}

function runCFamily(code, language) {
  const logs = [];
  const env = {};
  const lines = code.replace(/\r\n/g, '\n').split('\n');
  let buffer = '';

  const flushBuffer = () => {
    if (buffer.length > 0) {
      buffer.split('\n').forEach((line, idx, arr) => {
        if (idx === arr.length - 1 && line === '') return;
        logs.push({ type: 'log', text: line });
      });
      buffer = '';
    }
  };

  function processLines(list) {
    for (let i = 0; i < list.length; i++) {
      const stripped = list[i].trim();
      if (!stripped || stripped.startsWith('//') || stripped.startsWith('/*') || stripped.startsWith('*') || stripped.startsWith('#include') || stripped.startsWith('using ') || stripped.startsWith('import ')) {
        continue;
      }
      if (stripped.startsWith('public class') || stripped.startsWith('class ') || stripped.startsWith('public static void main') || stripped.startsWith('int main') || stripped === '{' || stripped === '}' || stripped.startsWith('return 0')) {
        continue;
      }

      // Simple for loop
      const forMatch = stripped.match(/^for\s*\(\s*(?:int\s+)?(\w+)\s*=\s*([^;]+);\s*\1\s*(<=|<|>=|>)\s*([^;]+);\s*\1(\+\+|--|\+=\s*\d+)\s*\)\s*\{?/);
      if (forMatch) {
        const [, varName, startExpr, cmp, endExpr, stepStr] = forMatch;
        const start = Number(evalSafeExpr(startExpr, env));
        const end = Number(evalSafeExpr(endExpr, env));
        let step = 1;
        if (stepStr === '--') step = -1;
        else if (stepStr.startsWith('+=')) step = Number(stepStr.slice(2).trim());

        const body = [];
        let depth = stripped.includes('{') ? 1 : 0;
        if (depth === 0 && i + 1 < list.length) {
          body.push(list[++i]);
        } else {
          while (++i < list.length) {
            const l = list[i];
            if (l.includes('{')) depth++;
            if (l.includes('}')) depth--;
            if (depth <= 0) break;
            body.push(l);
          }
        }
        let guard = 0;
        for (let v = start; ; v += step) {
          if (++guard > 200) break;
          const ok = cmp === '<' ? v < end : cmp === '<=' ? v <= end : cmp === '>' ? v > end : v >= end;
          if (!ok) break;
          env[varName] = v;
          processLines(body);
        }
        continue;
      }

      // Simple if / else block
      const ifMatch = stripped.match(/^if\s*\(([^)]+)\)\s*\{?/);
      if (ifMatch) {
        const cond = Boolean(evalSafeExpr(ifMatch[1], env));
        const ifBody = [];
        const elseBody = [];
        let depth = stripped.includes('{') ? 1 : 0;
        if (depth === 0 && i + 1 < list.length) {
          ifBody.push(list[++i]);
        } else {
          while (++i < list.length) {
            const lt = list[i].trim();
            if (depth === 1 && /^\}\s*else\b/.test(lt)) {
              let eDepth = lt.includes('{') ? 1 : 0;
              if (eDepth === 0 && i + 1 < list.length) {
                elseBody.push(list[++i]);
              } else {
                while (++i < list.length) {
                  const el = list[i].trim();
                  if (el.includes('}')) eDepth--;
                  if (eDepth <= 0) break;
                  if (el.includes('{')) eDepth++;
                  elseBody.push(list[i]);
                }
              }
              break;
            }
            if (lt.includes('}')) depth--;
            if (depth <= 0) break;
            if (lt.includes('{')) depth++;
            ifBody.push(list[i]);
          }
        }
        if (cond) processLines(ifBody);
        else if (elseBody.length) processLines(elseBody);
        continue;
      }

      // Typed variable declarations (int, double, float, String, string, bool, boolean, char)
      const arrayDecl = stripped.match(/^(?:const\s+)?(?:int|double|float|String|std::string|string|char)\s+(\w+)\s*\[\s*\]\s*=\s*\{([^}]+)\}\s*;/);
      if (arrayDecl) {
        env[arrayDecl[1]] = splitTopLevel(arrayDecl[2]).map((a) => evalSafeExpr(a, env));
        continue;
      }

      const vecDecl = stripped.match(/^(?:std::)?vector<[^>]+>\s+(\w+)\s*=\s*\{([^}]+)\}\s*;/);
      if (vecDecl) {
        env[vecDecl[1]] = splitTopLevel(vecDecl[2]).map((a) => evalSafeExpr(a, env));
        continue;
      }

      const cStrDecl = stripped.match(/^(?:const\s+)?char\s+(\w+)\s*\[\s*\]\s*=\s*(["'][\s\S]*["'])\s*;/);
      if (cStrDecl) {
        env[cStrDecl[1]] = evalSafeExpr(cStrDecl[2], env);
        continue;
      }

      const varDecl = stripped.match(/^(?:const\s+|final\s+)?(?:int|long|double|float|String|std::string|string|bool|boolean|char|auto)\s+(\w+)\s*=\s*([^;]+);/);
      if (varDecl) {
        env[varDecl[1]] = evalSafeExpr(varDecl[2], env);
        continue;
      }

      // Reassignment
      const reAssign = stripped.match(/^(\w+)\s*=\s*([^;]+);$/);
      if (reAssign && !stripped.includes('==')) {
        env[reAssign[1]] = evalSafeExpr(reAssign[2], env);
        continue;
      }

      // Java output
      if (language === 'java') {
        const printlnM = stripped.match(/System\.out\.println\((.*)\)\s*;/);
        if (printlnM) {
          const val = printlnM[1].trim() ? evalSafeExpr(printlnM[1], env) : '';
          buffer += `${formatValue(val)}\n`;
          continue;
        }
        const printM = stripped.match(/System\.out\.print\((.*)\)\s*;/);
        if (printM) {
          buffer += formatValue(evalSafeExpr(printM[1], env));
          continue;
        }
      }

      // C printf
      if (language === 'c') {
        const printfM = stripped.match(/printf\((.*)\)\s*;/);
        if (printfM) {
          const args = splitTopLevel(printfM[1]);
          if (args.length > 0) {
            const fmt = String(evalSafeExpr(args[0], env));
            const rest = args.slice(1).map((a) => evalSafeExpr(a, env));
            buffer += formatPrintf(fmt, rest);
          }
          continue;
        }
      }

      // C++ cout
      if (language === 'cpp') {
        const coutM = stripped.match(/(?:std::)?cout\s*<<\s*(.+);$/);
        if (coutM) {
          const parts = coutM[1].split('<<').map((p) => p.trim());
          for (const part of parts) {
            if (part === 'endl' || part === 'std::endl') {
              buffer += '\n';
            } else {
              buffer += formatValue(evalSafeExpr(part, env));
            }
          }
          continue;
        }
      }
    }
  }

  try {
    processLines(lines);
    flushBuffer();
    if (logs.length === 0) {
      logs.push({
        type: 'info',
        text: `Executed in ${language.toUpperCase()} browser simulator. Add a print statement to see output.`,
      });
    }
    return {
      mode: 'console',
      ok: true,
      simulated: true,
      logs,
      plainText: logs.map((l) => l.text).join('\n'),
    };
  } catch (err) {
    logs.push({ type: 'error', text: `Error: ${err.message}` });
    return { mode: 'console', ok: false, simulated: true, logs, plainText: err.message };
  }
}

export function runCode(language, code, options = {}) {
  switch (language) {
    case 'html':
      return { mode: 'preview', ok: true, html: buildHtmlPreview(code), plainText: code };
    case 'css':
      return { mode: 'preview', ok: true, html: buildCssPreview(code, options.previewHtml), plainText: code };
    case 'javascript':
      return runJavaScript(code);
    case 'python':
      return runPython(code);
    case 'java':
    case 'c':
    case 'cpp':
      return runCFamily(code, language);
    default:
      return runJavaScript(code);
  }
}

/**
 * Evaluate exercise / mini-project checks against both code and output
 */
export function evaluateChecks(checks = [], code = '', runResult = null) {
  const outputText = (runResult?.plainText || '').toLowerCase();
  return checks.map((check) => {
    let passed = false;
    if (check.type === 'code-regex') {
      const re = new RegExp(check.pattern, check.flags || 'i');
      passed = re.test(code);
    } else if (check.type === 'code-includes') {
      passed = code.toLowerCase().includes(check.value.toLowerCase());
    } else if (check.type === 'output-includes') {
      passed = outputText.includes(check.value.toLowerCase());
    } else if (check.type === 'output-not-empty') {
      passed = Boolean(runResult?.plainText?.trim());
    }
    return { ...check, passed };
  });
}
