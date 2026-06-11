'use strict';

const fs = require('fs');

/**
 * Parse JSDoc-generated HTML file for Mars3D API documentation
 * Zero dependencies - uses regex + string operations only
 */

/**
 * Extract text content from HTML, stripping tags
 */
function extractText(html) {
  if (!html) return '';
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extract method/property name from h4.name element
 */
function extractMemberName(nameContent) {
  if (!nameContent) return null;
  const text = extractText(nameContent);
  const match = text.match(/^([\w.]+)\s*[<(:]/);
  if (match) return match[1];
  const simpleMatch = text.match(/^([\w.]+)/);
  return simpleMatch ? simpleMatch[1] : text.split(' ')[0];
}

/**
 * Extract return type from signature
 */
function extractReturnType(signature) {
  if (!signature) return null;
  const match = signature.match(/&rarr;\s*<[^>]*>([^<]*)<\/a>/);
  if (match) return extractText(match[1]);
  const typeMatch = signature.match(/&rarr;\s*<[^>]*class="([^"]+)"/);
  if (typeMatch) return typeMatch[1];
  const arrowMatch = signature.match(/&rarr;\s*(.+?)(?:\s*<|$)/);
  if (arrowMatch) return extractText(arrowMatch[1]).trim();
  return null;
}

/**
 * Parse parameter list string into array of parameter names
 */
function parseParameterList(paramsStr) {
  if (!paramsStr) return [];
  return paramsStr.split(',').map(p => {
    const cleaned = p.replace(/<[^>]*>/g, '').trim();
    const match = cleaned.match(/^(\w+)/);
    return match ? match[1] : cleaned;
  }).filter(p => p && p !== 'options');
}

/**
 * Extract description from description div
 */
function extractDescription(article) {
  if (!article) return null;
  const match = article.match(/<div class="description">\s*<p>([\s\S]*?)<\/p>\s*<\/div>/);
  return match ? extractText(match[1]) : null;
}

/**
 * Extract methods from method sections
 */
function extractMethods(article) {
  const methods = [];
  if (!article) return methods;

  const methodRegex = /<h4 class="name"\s+id="([^"]+)"[^>]*>[\s\S]*?<a href="#[^"]*" class="doc-link"><\/a>\s*([\s\S?]*?)<span class="signature">\(([^)]*)\)[^<]*<\/span>([\s\S]*?)<\/h4>[\s\S]*?<div class="description">\s*<p>([\s\S]*?)<\/p>/g;

  let match;
  while ((match = methodRegex.exec(article)) !== null) {
    const id = match[1];
    const name = extractMemberName(match[2]) || id;
    const params = match[3] || '';
    const rest = match[4] || '';
    const description = extractText(match[5]);
    const returnType = extractReturnType(rest);

    methods.push({
      name,
      params: parseParameterList(params),
      returnType,
      description
    });
  }

  // Extract static properties/members (starting with .)
  const staticRegex = /<h4 class="name"\s+id="(\.[^"]+)"[^>]*>[\s\S]*?<a href="#[^"]*" class="doc-link"><\/a>\s*([\s\S]*?)<span class="signature">\s*:\s*([^<]+)<\/span>/g;
  while ((match = staticRegex.exec(article)) !== null) {
    const name = extractText(match[2]).trim();
    const type = extractText(match[3]);
    methods.push({
      name,
      type,
      params: [],
      returnType: type,
      description: ''
    });
  }

  return methods;
}

/**
 * Extract return type from doclink section
 */
function extractReturnTypeFromDoclink(html) {
  if (!html) return null;
  const match = html.match(/returnType"><a[^>]*>([^<]*)<\/a>/);
  return match ? extractText(match[1]) : null;
}

/**
 * Extract properties from properties tables
 */
function extractProperties(article) {
  const properties = [];
  if (!article) return properties;

  const propRegex = /<table class="props">[\s\S]*?<\/table>/g;
  const tableMatches = article.match(propRegex);
  if (!tableMatches) return properties;

  for (const table of tableMatches) {
    const rowRegex = /<td class="name"><code>([^<]+)<\/code><\/td>[\s\S]*?<td class="type">[\s\S]*?<span class="param-type">([\s\S]*?)<\/span>[\s\S]*?<\/td>[\s\S]*?<td class="description last">([\s\S]*?)<\/td>/g;
    let rowMatch;
    while ((rowMatch = rowRegex.exec(table)) !== null) {
      const name = rowMatch[1].trim();
      const typeHtml = rowMatch[2];
      const descHtml = rowMatch[3];
      properties.push({
        name,
        type: extractText(typeHtml),
        description: extractText(descHtml)
      });
    }
  }

  return properties;
}

/**
 * Extract examples from example sections
 */
function extractExamples(article) {
  const examples = [];
  if (!article) return examples;

  const exampleRegex = /<div class="example">\s*<pre><code class="language-javascript">([\s\S]*?)<\/code><\/pre>/g;
  let match;
  while ((match = exampleRegex.exec(article)) !== null) {
    const code = match[1]
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .trim();
    if (code) examples.push(code);
  }

  return examples;
}

/**
 * Extract class-level "Extends" info (parent class).
 * Looks for the subsection-title with title="Extends" and finds the next <a href="X.html">X</a> link
 * inside the following <ul><li>...</li></ul> list.
 * This is the class-level inheritance, NOT method-level inherited-from (which is per-member).
 *
 * Note: JSDoc-generated HTML for some files (e.g. Map.html) has a malformed closing tag
 * "?/h3>" instead of "</h3>" due to GBK encoding artifacts. Accept both.
 */
function extractExtends(article) {
  if (!article) return null;

  // Match the <h3 class="subsection-title" title="Extends">...</h3> block,
  // then capture the next <a href="SomeClass.html"> link inside <ul><li>...
  // Anchoring on <ul><li> prevents matching unrelated self-references like <a href="Map.html">Map</a>
  // that may appear in method signatures before the Extends list.
  // Accept both proper </h3> and malformed ?/h3> closing tags.
  const h3Close = '<\/?h3>|\\?\\/h3>';
  const extendsRegex = new RegExp(
    '<h3 class="subsection-title"[^>]*title="Extends"[^>]*>[\\s\\S]*?(?:' + h3Close + ')[\\s\\S]*?<ul>[\\s\\S]*?<li>[\\s\\S]*?<a\\s+href="([^"]+?\\.html)"[^>]*>([^<]+)<\\/a>',
    'i'
  );
  const m = article.match(extendsRegex);
  if (m) {
    const linkText = m[2].trim();
    if (linkText) return linkText;
    return m[1].replace(/\.html$/, '');
  }

  return null;
}

/**
 * Parse a single HTML file
 * @param {string} filePath - Path to HTML file
 * @returns {Object|null} Parsed result or null if file missing/error
 */
function parseHtmlFile(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      return null;
    }

    const content = fs.readFileSync(filePath, 'utf-8');

    // Extract title
    const titleMatch = content.match(/<title>([^<]+)<\/title>/);
    const title = titleMatch ? titleMatch[1].trim() : null;

    // Extract main article section
    const articleMatch = content.match(/<article>([\s\S]*?)<\/article>/);
    const article = articleMatch ? articleMatch[1] : null;

    // Extract class name from h1
    const classNameMatch = content.match(/<h1 class="page-title"[^>]*>[\s\S]*?<a href[^>]*><img[^>]*><\/a>\s*(\w+)/);
    const className = classNameMatch ? classNameMatch[1] : null;

    // Extract constructor signature from first h4.name in container-overview
    const ctorMatch = article ? article.match(/<div class="container-overview">[\s\S]*?<h4 class="name"\s+id="[^"]*"[^>]*>[\s\S]*?<a href="#[^"]*" class="doc-link"><\/a>\s*([\s\S]*?)<span class="signature">\(([^)]*)\)/) : null;
    const constructor = ctorMatch ? {
      signature: extractText(ctorMatch[1]).replace(/\s+/g, ' ').trim(),
      params: parseParameterList(ctorMatch[2])
    } : null;

    // Extract description
    const description = extractDescription(article);

    // Extract methods
    const methods = extractMethods(article);

    // Extract properties
    const properties = extractProperties(article);

    // Extract examples
    const examples = extractExamples(article);

    // Extract extends
    const extendsClass = extractExtends(article);

    return {
      filePath,
      title,
      name: className,
      className,
      extends: extendsClass,
      constructor,
      description,
      methods,
      properties,
      examples
    };
  } catch (err) {
    console.error(`Error parsing ${filePath}: ${err.message}`);
    return null;
  }
}

/**
 * Parse multiple HTML files
 * @param {string[]} filePaths - Array of file paths
 * @returns {Object[]} Array of parsed results (null entries for failed files)
 */
function parseMultipleFiles(filePaths) {
  return filePaths.map(filePath => parseHtmlFile(filePath));
}

// Export functions
module.exports = {
  parseHtmlFile,
  parseMultipleFiles
};