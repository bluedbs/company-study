import { marked } from 'marked';
import DOMPurify from 'dompurify';

const el = selector => document.querySelector(selector);
const article = el('article');
const status = el('#status');
const docLink = file => '?' + new URLSearchParams({ doc: file });
function node(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}
async function fetchFresh(url) {
  const response = await fetch(url, { cache: 'no-cache' });
  if (!response.ok) throw Error('문서를 불러올 수 없다. 목록으로 돌아가거나 새로고침해 다시 시도한다.');
  return response;
}

function showList(reports) {
  const render = () => {
    const search = el('#search').value.trim().toLowerCase();
    const matches = reports.filter(report => report.name.toLowerCase().includes(search));
    if (el('#sort').value === 'name') {
      matches.sort((a, b) => a.name.localeCompare(b.name, 'ko'));
    }
    el('#count').textContent = matches.length;
    el('#reports').replaceChildren(...matches.map(({file, name, date}) => {
      const row = node('a', '', 'row');
      row.href = docLink(file);
      const arrow = node('span', '›');
      arrow.setAttribute('aria-hidden', 'true');
      row.append(node('span', name, 'name'), node('span', date, 'date'), arrow);
      return row;
    }));
    status.textContent = matches.length ? '' : '검색 결과가 없다.';
  };
  el('#sort').addEventListener('change', render);
  el('#search').addEventListener('input', render);
  render();
}

function prepareContent(fragment, url, reports) {
  for (const element of fragment.querySelectorAll('a[href], img[src]')) {
    const attr = element.tagName === 'IMG' ? 'src' : 'href';
    const raw = element.getAttribute(attr);
    if (raw.startsWith('#')) continue;
    const target = new URL(raw, url);
    const report = reports.find(item => new URL(item.file, location.href).pathname === target.pathname && target.origin === location.origin);
    element.setAttribute(attr, report && attr === 'href' ? docLink(report.file) + target.hash : target.href);
  }
  for (const table of fragment.querySelectorAll('table')) {
    const wrapper = node('div', '', 'scroll');
    table.replaceWith(wrapper);
    wrapper.append(table);
  }
  const ids = new Set();
  for (const heading of fragment.querySelectorAll('h2,h3')) {
    const base = heading.textContent.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s+/g, '-') || 'section';
    let id = base;
    let suffix = 1;
    while (ids.has(id)) id = base + '-' + suffix++;
    ids.add(id);
    heading.id = id;
    const link = node('a', heading.textContent);
    link.href = '#' + encodeURIComponent(id);
    el('#sections').append(link);
  }
  el('#outline').hidden = ids.size === 0;
}

async function diagrams() {
  const blocks = article.querySelectorAll('pre > code.language-mermaid');
  if (!blocks.length) return;
  const { default: mermaid } = await import('mermaid');
  mermaid.initialize({ startOnLoad:false, securityLevel:'strict', theme:'neutral' });
  for (const [index, block] of blocks.entries()) {
    try {
      const { svg } = await mermaid.render('diagram-' + index, block.textContent);
      const figure = document.createElement('figure');
      figure.innerHTML = svg;
      block.parentElement.replaceWith(figure);
    } catch { /* Keep the source diagram readable. */ }
  }
}
function revealSection() {
  if (!location.hash) return;
  const heading = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!heading || !article.contains(heading)) return;
  for (let parent = heading.parentElement; parent !== article; parent = parent.parentElement) {
    if (parent.tagName === 'DETAILS') parent.open = true;
  }
  el('#outline').open = false;
  heading.scrollIntoView();
}
async function start() {
  const file = new URLSearchParams(location.search).get('doc');
  el('#library').hidden = !!file;
  el('#reader').hidden = !file;
  const reports = await (await fetchFresh('./reports.json')).json();
  if (!file) return showList(reports);
  const report = reports.find(item => item.file === file);
  if (!report) throw Error('해당 문서를 찾을 수 없다. 문서 목록에서 현재 보고서를 확인한다.');
  const url = new URL(file, location.href);
  el('#source').href = url;
  const source = await (await fetchFresh(url)).text();
  const fragment = DOMPurify.sanitize(marked.parse(source), { RETURN_DOM_FRAGMENT:true, USE_PROFILES:{html:true} });
  prepareContent(fragment, url, reports);
  article.replaceChildren(fragment);
  document.title = report.name + ' · 기업 분석 노트';
  status.textContent = '';
  await diagrams();
  revealSection();
  window.addEventListener('hashchange', revealSection);
}
start().catch(error => { status.textContent = error.message; });
