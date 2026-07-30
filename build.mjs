// Gerador do site estático do Manual do CS50.
//
// Entradas:
//   site.config.json     configuração (idiomas, saída, base path)
//   i18n/<idioma>.json   strings da interface
//   content/index.json   estrutura do índice (independente de idioma)
//   content/pages/<idioma>/<slug>.md   páginas de manual
//
// Saída: site/<idioma>/index.html e site/<idioma>/<seção>/<slug>/index.html

import { readFile, readdir, writeFile, mkdir, rm, cp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const root = path.dirname(fileURLToPath(import.meta.url));
const readJSON = async (p) => JSON.parse(await readFile(path.join(root, p), 'utf8'));

const config = await readJSON('site.config.json');
const index = await readJSON('content/index.json');
const basePath = (config.basePath || '').replace(/\/$/, '');

const strings = {};
for (const locale of config.locales) {
    strings[locale] = await readJSON(`i18n/${locale}.json`);
}

// ---------------------------------------------------------------- utilidades

const escapeHTML = (s) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const escapeAttr = (s) => escapeHTML(s).replace(/'/g, '&#39;');

/**
 * t('site.title', { name: 'x' }) — busca a string no idioma atual, cai para o
 * idioma de fallback e, em último caso, devolve a própria chave.
 */
function translator(locale) {
    return (key, vars = {}) => {
        const value =
            strings[locale]?.[key] ?? strings[config.fallbackLocale]?.[key] ?? key;
        return value.replace(/\{(\w+)\}/g, (_, name) =>
            name in vars ? vars[name] : `{${name}}`
        );
    };
}

const url = (...parts) => `${basePath}/${parts.filter(Boolean).join('/')}`;

// --------------------------------------------------------- front matter (YAML)

/** Subconjunto de YAML suficiente para o front matter: chave: valor e listas. */
function parseFrontMatter(source) {
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
    if (!match) return { data: {}, body: source };

    const data = {};
    for (const line of match[1].split(/\r?\n/)) {
        const m = /^([A-Za-z_][\w-]*)\s*:\s*(.*)$/.exec(line.trim());
        if (!m) continue;
        let [, key, raw] = m;
        raw = raw.trim();
        let value;
        if (raw.startsWith('[') && raw.endsWith(']')) {
            value = raw
                .slice(1, -1)
                .split(',')
                .map((s) => s.trim().replace(/^["']|["']$/g, ''))
                .filter(Boolean);
        } else if (raw === 'true' || raw === 'false') {
            value = raw === 'true';
        } else if (raw !== '' && !Number.isNaN(Number(raw))) {
            value = Number(raw);
        } else {
            value = raw.replace(/^["']|["']$/g, '');
        }
        data[key] = value;
    }
    return { data, body: source.slice(match[0].length) };
}

// ------------------------------------------------------ realce de sintaxe (C)

const C_TYPES = new Set([
    'auto', 'bool', 'char', 'const', 'double', 'enum', 'extern', 'float', 'int',
    'long', 'register', 'restrict', 'short', 'signed', 'static', 'struct',
    'typedef', 'union', 'unsigned', 'void', 'volatile', 'size_t', 'ssize_t',
    'string', 'FILE', 'time_t', 'va_list', 'clock_t', 'div_t', 'uint8_t',
    'uint32_t', 'int32_t', 'int64_t'
]);
const C_KEYWORDS = new Set([
    'break', 'case', 'continue', 'default', 'do', 'else', 'for', 'goto', 'if',
    'return', 'sizeof', 'switch', 'while'
]);
const C_CONSTANTS = new Set(['NULL', 'true', 'false', 'EOF', 'EXIT_SUCCESS', 'EXIT_FAILURE']);

/** Realce leve de C, com nomes de classe no estilo Rouge (mesmo do site original). */
function highlightC(code) {
    const token = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|(^[ \t]*#[a-z]+)|("(?:[^"\\\n]|\\.)*")|('(?:[^'\\\n]|\\.)*')|(<[A-Za-z0-9_./]+\.h>)|(\b\d+(?:\.\d+)?[fFuUlL]*\b)|([A-Za-z_]\w*)|([{}()\[\];,.])|([+\-*/%=<>!&|^~?:]+)|(\s+)|(.)/gm;

    let out = '';
    let inPreprocessor = false;
    let m;
    while ((m = token.exec(code)) !== null) {
        const [text, comment, hash, str, chr, include, num, ident, punct, op, space, other] = m;
        if (space) {
            if (space.includes('\n')) inPreprocessor = false;
            out += escapeHTML(space);
            continue;
        }
        if (comment) out += span('c1', text);
        else if (hash) {
            inPreprocessor = true;
            out += span('cp', text);
        } else if (include) out += span('cpf', text);
        else if (str) out += highlightString(text);
        else if (chr) out += span('s', text);
        else if (num) out += span('mi', text);
        else if (ident) {
            const after = code.slice(m.index + text.length).match(/^\s*/)[0].length;
            const next = code[m.index + text.length + after];
            if (inPreprocessor && !C_TYPES.has(text)) out += span('cp', text);
            else if (C_TYPES.has(text)) out += span('kt', text);
            else if (C_KEYWORDS.has(text)) out += span('k', text);
            else if (C_CONSTANTS.has(text)) out += span('kc', text);
            else if (next === '(') out += span('nf', text);
            else out += span('n', text);
        } else if (punct) out += span('p', text);
        else if (op) out += span('o', text);
        else out += escapeHTML(other ?? text);
    }
    return out;
}

const span = (cls, text) => `<span class="${cls}">${escapeHTML(text)}</span>`;

function highlightString(text) {
    return text
        .split(/(\\.|%-?\d*\.?\d*[a-zA-Z])/)
        .filter((s) => s !== '')
        .map((part) => {
            if (/^\\./.test(part)) return span('se', part);
            if (/^%/.test(part)) return span('si', part);
            return span('s', part);
        })
        .join('');
}

// ------------------------------------------------------------------ markdown

/**
 * Constrói um renderer do marked ligado a um idioma, para resolver os esquemas
 * de link próprios do projeto:
 *   man:3/printf   -> /<idioma>/3/printf   (link entre páginas do manual)
 *   man:printf     -> mesma seção da página atual
 *   tip:texto      -> balãozinho explicativo (popover), como no site original
 */
function makeRenderer(locale, currentSection) {
    return {
        code({ text, lang }) {
            const language = (lang || '').trim();
            const body = language === 'c' ? highlightC(text) : escapeHTML(text);
            return `<div class="highlight language-${escapeAttr(language || 'plaintext')}"><pre><code>${body}</code></pre></div>\n`;
        },
        codespan({ text }) {
            return `<code>${escapeHTML(text)}</code>`;
        },
        link({ href, title, tokens }) {
            const text = this.parser.parseInline(tokens);
            if (href.startsWith('tip:')) {
                return `<a class="tip" tabindex="0" role="button" data-tip="${escapeAttr(href.slice(4))}">${text}</a>`;
            }
            if (href.startsWith('man:')) {
                let target = href.slice(4);
                if (!/^\d\//.test(target)) target = `${currentSection}/${target}`;
                return `<a href="${escapeAttr(url(locale, target))}">${text}</a>`;
            }
            const external = /^https?:/.test(href);
            const attrs = external ? ' rel="noopener" target="_blank"' : '';
            const t = title ? ` title="${escapeAttr(title)}"` : '';
            return `<a href="${escapeAttr(href)}"${t}${attrs}>${text}</a>`;
        },
        table(token) {
            // Mantém as tabelas roláveis em telas estreitas.
            const html = marked.Renderer.prototype.table.call(this, token);
            return `<div class="table-wrapper">${html}</div>`;
        }
    };
}

function render(markdown, locale, section) {
    // Parte do renderer padrão e sobrescreve só o que muda, para herdar o resto.
    const renderer = Object.assign(new marked.Renderer(), makeRenderer(locale, section));
    return marked.parse(markdown, { async: false, gfm: true, renderer });
}

/**
 * Divide o corpo em seções (`# @id` ou `# TÍTULO`) e, dentro de cada uma,
 * separa os blocos `::: simples` / `::: completo` (níveis de detalhe).
 */
function parseSections(body) {
    const sections = [];
    const lines = body.split(/\r?\n/);
    let current = null;
    for (const line of lines) {
        const m = /^#\s+(.+?)\s*$/.exec(line);
        if (m) {
            current = { raw: m[1], lines: [] };
            sections.push(current);
        } else if (current) {
            current.lines.push(line);
        } else if (line.trim() !== '') {
            current = { raw: null, lines: [line] };
            sections.push(current);
        }
    }
    return sections.map((s) => ({ ...s, ...splitDetail(s.lines.join('\n')) }));
}

const DETAIL_ALIASES = {
    simples: 'less', simple: 'less', less: 'less', sencilla: 'less',
    completo: 'more', completa: 'more', full: 'more', more: 'more'
};

function splitDetail(text) {
    if (!/^:::/m.test(text)) return { less: text.trim(), more: '' };
    const parts = { less: [], more: [] };
    let bucket = 'less';
    for (const line of text.split(/\r?\n/)) {
        const open = /^:::\s*(\w+)\s*$/.exec(line);
        if (open) {
            bucket = DETAIL_ALIASES[open[1].toLowerCase()] || 'less';
            continue;
        }
        if (/^:::\s*$/.test(line)) {
            bucket = 'less';
            continue;
        }
        parts[bucket].push(line);
    }
    return { less: parts.less.join('\n').trim(), more: parts.more.join('\n').trim() };
}

// ------------------------------------------------------------- páginas (I/O)

/** Carrega uma página no idioma pedido, caindo para o idioma de fallback. */
const pageCache = new Map();
async function loadPage(locale, slug) {
    const key = `${locale}:${slug}`;
    if (pageCache.has(key)) return pageCache.get(key);
    const file = path.join(root, 'content', 'pages', locale, `${slug}.md`);
    let result = null;
    if (existsSync(file)) {
        const { data, body } = parseFrontMatter(await readFile(file, 'utf8'));
        result = { data, body, locale };
    }
    pageCache.set(key, result);
    return result;
}

async function resolvePage(locale, slug) {
    const chain = [locale, config.fallbackLocale, config.defaultLocale];
    for (const candidate of chain) {
        const page = await loadPage(candidate, slug);
        if (page) return { ...page, requested: locale, translated: candidate === locale };
    }
    return null;
}

// ------------------------------------------------------------------ templates

function layout({ locale, title, description, body, bodyClass = '', pageType, showFooter = false }) {
    const t = translator(locale);
    const lang = t('locale.htmlLang');
    const alternates = config.locales
        .map((l) => `<link rel="alternate" hreflang="${strings[l]['locale.htmlLang']}" href="${escapeAttr(url(l))}">`)
        .join('\n        ');

    return `<!DOCTYPE html>
<html lang="${escapeAttr(lang)}" dir="${escapeAttr(t('locale.dir'))}" data-theme="light">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="initial-scale=1, width=device-width">
        <title>${escapeHTML(title)}</title>
        <meta name="description" content="${escapeAttr(description)}">
        ${alternates}
        <link rel="icon" href="${escapeAttr(url('assets/favicon.svg'))}" type="image/svg+xml">
        <link rel="stylesheet" href="${escapeAttr(url('assets/style.css'))}">
        <script>
            // Segue o tema do sistema, como o manual original, e antes da pintura
            // para a página não piscar.
            (function () {
                var dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
            })();
        </script>
    </head>
    <body class="${bodyClass}" data-locale="${escapeAttr(locale)}" data-page="${escapeAttr(pageType)}">
        ${navbar(locale)}
        <main class="container">
${body}
${showFooter ? footer(locale) : ''}
        </main>
        <div class="popover" id="popover" hidden></div>
        <script src="${escapeAttr(url('assets/app.js'))}" defer></script>
    </body>
</html>
`;
}

function navbar(locale) {
    const t = translator(locale);
    // O seletor só aparece quando há mais de um idioma publicado.
    const languageSwitcher =
        config.locales.length > 1
            ? `<label class="visually-hidden" for="language">${escapeHTML(t('language.label'))}</label>
                <select id="language" class="select" data-locale-switcher>${config.locales
                    .map(
                        (l) =>
                            `<option value="${escapeAttr(l)}"${l === locale ? ' selected' : ''}>${escapeHTML(
                                strings[l]['locale.name']
                            )}</option>`
                    )
                    .join('')}</select>`
            : '';

    return `<nav class="navbar">
            <a class="navbar-brand" href="${escapeAttr(url(locale))}">
                <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16"><path fill="currentColor" d="M2 3.5h1.5V5H2V3.5Zm3.5 0H14V5H5.5V3.5ZM2 7.25h1.5v1.5H2v-1.5Zm3.5 0H14v1.5H5.5v-1.5ZM2 11h1.5v1.5H2V11Zm3.5 0H14v1.5H5.5V11Z"/></svg>
                ${escapeHTML(t('site.title'))}
            </a>
            ${languageSwitcher ? `<div class="navbar-tools">${languageSwitcher}</div>` : ''}
        </nav>`;
}

function footer(locale) {
    const t = translator(locale);
    const link = `<a href="${escapeAttr(config.upstream)}" rel="noopener" target="_blank">manual.cs50.io</a>`;
    return `<footer class="footer">
            <p>${escapeHTML(t('footer.unofficial'))}</p>
            <p>${t('footer.original', { link })} · ${escapeHTML(t('footer.license'))}</p>
        </footer>`;
}

// --------------------------------------------------------------------- índice

async function buildIndex(locale) {
    const t = translator(locale);
    const groups = [];

    for (const header of index.headers) {
        const items = [];
        for (const entry of header.entries) {
            const page = await resolvePage(locale, entry.slug);
            if (!page) continue;
            const summary = render(
                page.data.summary || '',
                locale,
                entry.section
            ).replace(/^<p>|<\/p>\s*$/g, '');
            items.push(
                `                    <li${entry.frequent ? ' data-frequent' : ''}>
                        <a href="${escapeAttr(url(locale, `${entry.section}/${entry.slug}`))}">${escapeHTML(entry.slug)}</a>
                        -
                        <span class="summary">${summary}</span>
                    </li>`
            );
        }
        if (!items.length) continue;
        groups.push(`            <section class="group">
                <h1 id="${escapeAttr(header.id)}"><a href="#${escapeAttr(header.id)}">${escapeHTML(header.id)}</a></h1>
                <ul>
${items.join('\n')}
                </ul>
            </section>`);
    }

    const tagline = t('site.tagline', {
        lessComfortable: `<a class="tip" tabindex="0" role="button" data-tip="${escapeAttr(
            t('site.lessComfortablePopover')
        )}">${escapeHTML(t('site.lessComfortable'))}</a>`
    });

    const body = `            <p class="tagline">${tagline}</p>

            <form role="search" onsubmit="return false">
                <div class="search-field">
                    <label class="visually-hidden" for="q">${escapeHTML(t('search.label'))}</label>
                    <input id="q" class="input" type="search" autocomplete="off" placeholder="${escapeAttr(
                        t('search.placeholder')
                    )}">
                </div>
                <div class="switch">
                    <input id="filter" type="checkbox" checked>
                    <label for="filter">${escapeHTML(t('filter.frequent'))}</label>
                </div>
            </form>

            <p class="no-results" id="no-results" data-template="${escapeAttr(
                t('filter.noResults')
            )}" hidden></p>

${groups.join('\n')}`;

    return layout({
        locale,
        title: t('site.title'),
        description: t('site.description'),
        body,
        bodyClass: 'index',
        pageType: 'index',
        showFooter: true
    });
}

// -------------------------------------------------------------------- páginas

async function buildPage(locale, entry) {
    const t = translator(locale);
    const page = await resolvePage(locale, entry.slug);
    if (!page) return null;

    const pageLocale = page.locale;
    const sections = parseSections(page.body);

    // VEJA TAMBÉM é gerado a partir do front matter, para não repetir texto.
    const seeAlso = page.data.seeAlso || [];
    if (seeAlso.length) {
        const links = seeAlso
            .map((ref) => {
                const [section, slug] = ref.includes('/')
                    ? ref.split('/')
                    : [entry.section, ref];
                return `[${slug}](man:${section}/${slug})(${section})`;
            })
            .join(', ');
        sections.push({ raw: '@see-also', lines: [], less: links, more: '' });
    }

    const rendered = sections
        .map((section) => {
            const id = section.raw?.startsWith('@')
                ? section.raw.slice(1)
                : slugify(section.raw || '');
            const heading = section.raw?.startsWith('@')
                ? t(`section.${id}`)
                : section.raw;
            const less = section.less ? render(section.less, pageLocale, entry.section) : '';
            const more = section.more ? render(section.more, pageLocale, entry.section) : '';

            const headingHTML = heading
                ? `            <h1 id="${escapeAttr(id)}"><a href="#${escapeAttr(id)}">${escapeHTML(heading)}</a></h1>\n`
                : '';
            // Como no manual original, cada seção com dois níveis de detalhe tem
            // seu próprio interruptor.
            const toggle =
                less && more
                    ? `                <div class="switch">
                    <input id="switch-${escapeAttr(id)}" type="checkbox" checked>
                    <label for="switch-${escapeAttr(id)}">${escapeHTML(t('detail.toggleLabel'))}</label>
                </div>\n`
                    : '';
            return `${headingHTML}            <div class="section">
${toggle}${less ? `                <div data-detail="less">${less}</div>\n` : ''}${
                more ? `                <div data-detail="more" hidden>${more}</div>\n` : ''
            }            </div>`;
        })
        .join('\n');

    const notice = page.translated
        ? ''
        : `            <div class="notice">
                <strong>${escapeHTML(t('page.untranslatedTitle'))}</strong>
                <p>${escapeHTML(
                    t('page.untranslatedBody', {
                        language: strings[locale]['locale.name'],
                        fallback: strings[pageLocale]['locale.name'],
                        contribute: t('page.contribute')
                    })
                )}</p>
            </div>\n`;

    // Como no manual original, a página começa direto no primeiro título; a volta
    // ao índice é pelo nome do site, na barra superior.
    const title = `${page.data.title || entry.slug}(${entry.section}) — ${t('site.title')}`;
    const body = `${notice}${rendered}`;

    return layout({
        locale,
        title,
        description: stripHTML(render(page.data.summary || '', pageLocale, entry.section)),
        body,
        bodyClass: 'manpage',
        pageType: 'page'
    });
}

const stripHTML = (s) => s.replace(/<[^>]+>/g, '').trim();
const slugify = (s) =>
    s
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

// ----------------------------------------------------------------- raiz (/)

function buildRoot() {
    const links = config.locales
        .map(
            (l) =>
                `<li><a href="${escapeAttr(url(l))}" hreflang="${escapeAttr(
                    strings[l]['locale.htmlLang']
                )}">${escapeHTML(strings[l]['locale.name'])}</a></li>`
        )
        .join('');

    return `<!DOCTYPE html>
<html lang="${escapeAttr(strings[config.defaultLocale]['locale.htmlLang'])}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="initial-scale=1, width=device-width">
        <title>${escapeHTML(strings[config.defaultLocale]['site.title'])}</title>
        <link rel="canonical" href="${escapeAttr(url(config.defaultLocale))}">
        <script>
            // Envia a pessoa para o idioma do navegador, se existir tradução.
            (function () {
                var available = ${JSON.stringify(config.locales)};
                var base = ${JSON.stringify(basePath)};
                var saved = localStorage.getItem('locale');
                var wanted = [saved].concat(navigator.languages || [navigator.language || '']);
                var chosen = ${JSON.stringify(config.defaultLocale)};
                outer: for (var i = 0; i < wanted.length; i++) {
                    if (!wanted[i]) continue;
                    var tag = String(wanted[i]).toLowerCase();
                    for (var j = 0; j < available.length; j++) {
                        if (tag === available[j] || tag.split('-')[0] === available[j]) {
                            chosen = available[j];
                            break outer;
                        }
                    }
                }
                location.replace(base + '/' + chosen + '/');
            })();
        </script>
    </head>
    <body>
        <ul>${links}</ul>
    </body>
</html>
`;
}

// --------------------------------------------------------------------- build

const outDir = path.join(root, config.outDir);
await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

const write = async (relative, contents) => {
    const file = path.join(outDir, relative);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, contents);
};

let pages = 0;
let missing = [];

for (const locale of config.locales) {
    await write(path.join(locale, 'index.html'), await buildIndex(locale));
    for (const header of index.headers) {
        for (const entry of header.entries) {
            const html = await buildPage(locale, entry);
            if (!html) {
                missing.push(entry.slug);
                continue;
            }
            await write(path.join(locale, String(entry.section), entry.slug, 'index.html'), html);
            pages++;
        }
    }
}

await write('index.html', buildRoot());
await cp(path.join(root, 'src', 'assets'), path.join(outDir, 'assets'), { recursive: true });

// Relatório de cobertura da tradução, útil para quem for traduzir.
const total = index.headers.reduce((n, h) => n + h.entries.length, 0);
console.log(`\n${config.outDir}/ gerado: ${pages} páginas, ${config.locales.length} idiomas\n`);
for (const locale of config.locales) {
    const files = existsSync(path.join(root, 'content', 'pages', locale))
        ? (await readdir(path.join(root, 'content', 'pages', locale))).filter((f) => f.endsWith('.md'))
        : [];
    const pct = Math.round((files.length / total) * 100);
    console.log(`  ${locale}  ${String(files.length).padStart(3)}/${total} páginas traduzidas (${pct}%)`);
}
if (missing.length) {
    console.log(`\n  sem conteúdo em nenhum idioma: ${[...new Set(missing)].join(', ')}`);
}
console.log('');
