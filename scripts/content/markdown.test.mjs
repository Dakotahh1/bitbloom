import { describe, expect, it } from 'vitest';
import { createRenderer, toText } from './markdown.mjs';

const { render } = createRenderer();

describe('markdown', () => {
  it('keeps the types of a generic written without backticks', () => {
    const html = render('Usa un ArrayList<Object> y un Map<String, Integer>.');
    expect(html).toContain('ArrayList&lt;Object&gt;');
    expect(toText(html)).toBe('Usa un ArrayList<Object> y un Map<String, Integer>.');
  });

  it('keeps a type at the start of a line', () => {
    expect(toText(render('<Object> acepta cualquier cosa.'))).toBe('<Object> acepta cualquier cosa.');
    expect(toText(render('<Object>'))).toBe('<Object>');
  });

  it('turns alerts into callouts whose body is still Markdown', () => {
    const html = render('> [!TIP]\n> Una `List<Object>` y una **Lista<Object>**.\n\nSigue.');
    expect(html).toContain('<aside class="callout tip">');
    expect(html).toContain('<p class="callout-title">Consejo</p>');
    expect(html).toContain('<code>List&lt;Object&gt;</code>');
    expect(html).toContain('<strong>Lista&lt;Object&gt;</strong>');
    expect(html).toContain('</aside>');
    expect(html).toContain('<p>Sigue.</p>');
  });

  it('shows a block without a language as text, not as code', () => {
    const input = render('Con la entrada:\n\n```\n14 int\n```');
    expect(input).toContain('<div class="code-block plain text"><pre><code>14 int</code></pre></div>');
    const code = render('```c\nint a;\n```');
    expect(code).toContain('<span class="code-lang">C</span>');
    expect(code).toContain('tok-');
  });
});
