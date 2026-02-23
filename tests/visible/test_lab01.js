const fs = require('fs');
const path = require('path');

/**
 * CSC 5041 — Lab 1: HTML & Git Basics
 * Visible Test Suite
 *
 * These tests are visible to students and run on every push.
 * They check for the structural requirements specified in the lab handout.
 */

describe('Lab 1: HTML & Git Basics', () => {

  // ───────────────────────────────────────────────
  // 1. Required Files
  // ───────────────────────────────────────────────

  describe('Required Files', () => {
    test('index.html exists', () => {
      expect(fs.existsSync('index.html')).toBe(true);
    });

    test('contact.html exists', () => {
      expect(fs.existsSync('contact.html')).toBe(true);
    });

    test('VALIDATION.md exists', () => {
      expect(fs.existsSync('VALIDATION.md')).toBe(true);
    });
  });

  // ───────────────────────────────────────────────
  // 2. HTML Document Structure (index.html)
  // ───────────────────────────────────────────────

  describe('HTML Document Structure (index.html)', () => {
    let html;

    beforeAll(() => {
      if (fs.existsSync('index.html')) {
        html = fs.readFileSync('index.html', 'utf8');
      } else {
        html = '';
      }
    });

    test('has DOCTYPE declaration', () => {
      expect(html.toLowerCase()).toMatch(/<!doctype\s+html>/);
    });

    test('has meta charset UTF-8', () => {
      expect(html.toLowerCase()).toMatch(/meta\s[^>]*charset\s*=\s*["']?utf-8/);
    });

    test('has meta viewport tag', () => {
      expect(html.toLowerCase()).toMatch(/meta\s[^>]*name\s*=\s*["']viewport["']/);
    });

    test('has a title element with content', () => {
      expect(html).toMatch(/<title>.+<\/title>/s);
    });

    test('has lang attribute on <html> element', () => {
      expect(html).toMatch(/<html[^>]+lang\s*=\s*["'][a-z]{2,}/i);
    });

    test('uses at least 5 different semantic elements', () => {
      const semanticElements = [
        '<header', '<nav', '<main', '<article',
        '<section', '<aside', '<footer'
      ];
      const found = semanticElements.filter(el =>
        html.toLowerCase().includes(el)
      );
      expect(found.length).toBeGreaterThanOrEqual(5);
    });
  });

  // ───────────────────────────────────────────────
  // 3. Content Elements (index.html)
  // ───────────────────────────────────────────────

  describe('Content Elements (index.html)', () => {
    let html;

    beforeAll(() => {
      if (fs.existsSync('index.html')) {
        html = fs.readFileSync('index.html', 'utf8');
      } else {
        html = '';
      }
    });

    test('has at least 2 different heading levels', () => {
      const headings = html.match(/<h[1-6]/gi) || [];
      const levels = new Set(headings.map(h => h.charAt(2)));
      expect(levels.size).toBeGreaterThanOrEqual(2);
    });

    test('has at least 2 paragraphs', () => {
      const paragraphs = html.match(/<p[\s>]/gi) || [];
      expect(paragraphs.length).toBeGreaterThanOrEqual(2);
    });

    test('has at least 1 image with alt attribute', () => {
      expect(html).toMatch(/<img[^>]+alt\s*=\s*["'][^"']+["']/i);
    });

    test('has at least 1 hyperlink', () => {
      expect(html).toMatch(/<a[^>]+href\s*=/i);
    });

    test('has an ordered or unordered list', () => {
      const hasList = html.toLowerCase().includes('<ol') ||
                      html.toLowerCase().includes('<ul');
      expect(hasList).toBe(true);
    });
  });

  // ───────────────────────────────────────────────
  // 4. Contact Form (contact.html)
  // ───────────────────────────────────────────────

  describe('Contact Form (contact.html)', () => {
    let html;

    beforeAll(() => {
      if (fs.existsSync('contact.html')) {
        html = fs.readFileSync('contact.html', 'utf8');
      } else {
        html = '';
      }
    });

    test('has a <form> element', () => {
      expect(html.toLowerCase()).toMatch(/<form/);
    });

    test('has <label> elements', () => {
      const labels = html.match(/<label/gi) || [];
      expect(labels.length).toBeGreaterThanOrEqual(2);
    });

    test('has an email input type', () => {
      expect(html.toLowerCase()).toMatch(/type\s*=\s*["']email["']/);
    });

    test('has a <textarea> element', () => {
      expect(html.toLowerCase()).toMatch(/<textarea/);
    });

    test('has a submit button', () => {
      expect(html.toLowerCase()).toMatch(/type\s*=\s*["']submit["']/);
    });

    test('has a <select> dropdown', () => {
      expect(html.toLowerCase()).toMatch(/<select/);
    });
  });

  // ───────────────────────────────────────────────
  // 5. Cross-Page Navigation
  // ───────────────────────────────────────────────

  describe('Navigation', () => {
    test('index.html links to contact.html', () => {
      if (fs.existsSync('index.html')) {
        const html = fs.readFileSync('index.html', 'utf8');
        expect(html.toLowerCase()).toMatch(/href\s*=\s*["']contact\.html["']/);
      } else {
        throw new Error('index.html not found');
      }
    });
  });
});
