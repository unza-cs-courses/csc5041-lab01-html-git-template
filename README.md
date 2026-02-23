# CSC 5041 — Lab 1: Web Foundations, HTML5, and Git

| Detail | Value |
|--------|-------|
| **Course** | CSC 5041 — Web Programming |
| **Lab** | Lab 1 of 6 |
| **Weight** | 3.3% of final grade |
| **Estimated Time** | 2–3 hours (1 hour in class + 1–2 hours independent) |
| **Deadline** | Before Week 2 lecture |
| **Submission** | Push to GitHub Classroom repository |

---

## Purpose

This lab introduces the three foundational tools you will use throughout the course: HTML5 for structuring web content, Git for version control, and GitHub for collaboration and submission. By the end, you will have a working development environment, understand how web pages are structured, and be comfortable with the Git workflow used for all course submissions.

**Why this matters**: Every web application begins with well-structured HTML. Git is the industry-standard version control tool used by virtually all professional development teams. Mastering these from day one makes everything else in the course easier.

---

## Learning Outcomes

Upon completing this lab, you will be able to:

- **LO1.1** (Understand): Describe the role of HTML in the web technology stack and explain the purpose of semantic elements
- **LO1.2** (Apply): Create a valid HTML5 document with proper document structure, semantic elements, and form inputs
- **LO1.3** (Apply): Use Git to initialise a repository, stage changes, write meaningful commit messages, and push to GitHub
- **LO1.4** (Understand): Explain the client-server model and trace the lifecycle of an HTTP request
- **LO1.5** (Apply): Validate HTML using the W3C validator and fix reported errors

**Course LOs assessed**: LO-1, LO-2, LO-8

---

## Prerequisites

Before starting this lab, ensure you have:

- [ ] A GitHub account (free) — [github.com](https://github.com)
- [ ] Git installed on your computer — [git-scm.com/downloads](https://git-scm.com/downloads)
- [ ] Visual Studio Code installed — [code.visualstudio.com](https://code.visualstudio.com)
- [ ] VS Code extensions: "Live Server" and "HTML CSS Support"
- [ ] Accepted the Lab 1 assignment on GitHub Classroom (link provided on Moodle)

---

## Tasks

### Task 1: Environment Setup (15 minutes)

1. Accept the GitHub Classroom assignment link (provided on Moodle)
2. Clone your assigned repository to your local machine:
   ```bash
   git clone <your-repo-url>
   cd csc5041-lab01-<your-username>
   ```
3. Open the project folder in VS Code
4. Verify Git is working: `git status`

### Task 2: HTML5 Document Structure (20 minutes)

Create a file called `index.html` with the following requirements:

1. Proper HTML5 doctype and document structure (`<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`)
2. A `<meta charset="UTF-8">` tag and a `<meta name="viewport">` tag for mobile compatibility
3. A meaningful `<title>` element
4. Use at least **5 different semantic elements**: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>` (choose 5 or more)

**Content theme**: Create a personal introduction page about yourself — your name, academic background, why you're studying this course, and what you hope to learn.

**Commit your work**:
```bash
git add index.html
git commit -m "Add HTML5 document structure with semantic elements"
git push
```

### Task 3: HTML Content Elements (20 minutes)

Enhance your `index.html` to include:

1. At least **2 heading levels** (`<h1>`, `<h2>`, etc.) used in proper hierarchy
2. At least **2 paragraphs** of text
3. An **ordered list** and an **unordered list**
4. At least **1 image** with a descriptive `alt` attribute (use a placeholder image from [placehold.co](https://placehold.co) if needed)
5. At least **2 hyperlinks** — one internal (to another section) and one external

**Commit your work** with a descriptive message.

### Task 4: HTML Forms (20 minutes)

Create a new file called `contact.html` with:

1. A contact form containing:
   - Text input for name (with `<label>`)
   - Email input for email address (with `<label>`)
   - A `<select>` dropdown for "Reason for contact"
   - A `<textarea>` for the message
   - A submit button
2. Use appropriate `type` attributes on inputs (e.g., `type="email"`)
3. Add `required` attributes where appropriate
4. Add a `placeholder` attribute to the textarea

**Link** `contact.html` from your `index.html` navigation.

**Commit your work** with a descriptive message.

### Task 5: HTML Validation (15 minutes)

1. Visit the [W3C Markup Validation Service](https://validator.w3.org/#validate_by_input)
2. Copy and paste each of your HTML files and validate them
3. Fix **all errors** and **all warnings**
4. Take a screenshot or note the "Document checking completed. No errors or warnings to show." message
5. Create a file `VALIDATION.md` documenting your validation results

**Commit your work** with a descriptive message.

### Task 6: Accessibility Check (15 minutes)

1. Review your HTML against this checklist:
   - All images have descriptive `alt` text
   - Form inputs have associated `<label>` elements (using `for` attribute)
   - Heading levels don't skip (e.g., no `<h1>` followed by `<h3>`)
   - Page has a `lang` attribute on `<html>`
2. Add any missing accessibility features
3. Document what you checked in `VALIDATION.md`

**Commit your work** with a descriptive message.

---

## Required Deliverables

| File | Description |
|------|------------|
| `index.html` | Personal introduction page with semantic HTML5, content elements, and navigation |
| `contact.html` | Contact form with proper inputs, labels, and validation attributes |
| `VALIDATION.md` | Validation and accessibility check results |

---

## Marking Checklist (Self-Assessment)

Before submitting, verify:

- [ ] Repository contains all 3 required files
- [ ] `index.html` uses at least 5 semantic HTML5 elements
- [ ] `index.html` includes headings, paragraphs, lists, image (with alt text), and links
- [ ] `contact.html` has a complete form with labels, appropriate input types, and required attributes
- [ ] Both HTML files pass W3C validation with no errors
- [ ] `<html>` tag has a `lang` attribute
- [ ] All images have descriptive `alt` attributes
- [ ] All form inputs have associated `<label>` elements
- [ ] Git history shows **at least 4 meaningful commits** (not one giant commit)
- [ ] `VALIDATION.md` documents your validation and accessibility results

---

## Running Tests Locally

This repository includes automated tests that check your work against the lab requirements. Run them locally before submitting to catch issues early.

1. **Install dependencies** (first time only):
   ```bash
   npm install
   ```

2. **Run all tests**:
   ```bash
   npm test
   ```

3. **Read the output** — each test name describes what it checks. Fix failing tests and re-run.

> **Note**: These are the *visible* tests that help you check your own work. Your instructor may run additional hidden tests when grading. Passing all visible tests does not guarantee full marks, but failing them will cost marks.

---

## Extension Task (Bonus — up to 5% extra on this lab)

Create an additional page `about-web.html` that explains, in your own words:
1. What happens when you type a URL into a browser (the HTTP request lifecycle)
2. The difference between HTML, CSS, and JavaScript — and what role each plays
3. Why semantic HTML matters for accessibility

Use proper HTML5 structure and at least one diagram (can be a simple ASCII diagram or an image you create). Link this page from your `index.html` navigation.

---

## Resources

- [MDN: Getting started with HTML](https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Getting_started)
- [MDN: HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- [MDN: Your first form](https://developer.mozilla.org/en-US/docs/Learn/Forms/Your_first_form)
- [W3C Markup Validation Service](https://validator.w3.org/)
- [Git - Getting Started](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control)
- [GitHub Docs: Cloning a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository)

---

## Academic Integrity

- You may use MDN Web Docs, course materials, and official documentation
- You may discuss concepts with classmates, but all code must be your own
- AI tools (ChatGPT, Copilot, etc.) may be used for **explaining concepts** and **debugging**, but not for generating submission code directly
- If you use AI assistance, you must declare it in your AI Use Declaration form
- Your Git commit history should show incremental development, not a single large commit
