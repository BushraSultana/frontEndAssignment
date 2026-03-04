
##  Beginner Level

### 1️⃣ What is HTML and what does it stand for?

HTML stands for **HyperText Markup Language**.
It is the standard markup language used to create web pages.
HTML structures content using elements like headings, paragraphs, images, and links.
It is not a programming language — it is a markup language.
Browsers read HTML files and render them into visible web pages.
HTML works together with CSS (styling) and JavaScript (behavior).

---

### 2️⃣ What is the purpose of `<!DOCTYPE html>`?

`<!DOCTYPE html>` declares that the document is written in HTML5.
It must be the very first line in an HTML document.
It tells the browser to render the page in **standards mode**.
Without it, browsers may use **quirks mode**, which causes layout issues.
It ensures consistent behavior across modern browsers.

---

### 3️⃣ Difference between HTML elements and HTML tags

An **HTML tag** is the markup inside angle brackets (e.g., `<p>`).
An **HTML element** includes the opening tag, content, and closing tag.
Example: `<p>Hello</p>` → entire structure is an element.
Tags define how content is structured.
Elements represent the complete building block of HTML.

---

### 4️⃣ Difference between `<div>` and `<span>`

`<div>` is a **block-level element**.
It takes full width and starts on a new line.
It is commonly used for layout and grouping sections.

`<span>` is an **inline element**.
It does not start on a new line.
It is mainly used for styling small portions of text.

---

### 5️⃣ What are semantic HTML elements? Give 5 examples

Semantic elements clearly describe their meaning.
They improve readability and accessibility.
They help search engines understand page structure.

Examples:

* `<header>`
* `<nav>`
* `<section>`
* `<article>`
* `<footer>`

They make code cleaner and more meaningful.

---

### 6️⃣ Difference between `<section>` and `<article>`

`<section>` groups related content together.
It represents a thematic grouping of content.
Example: Skills section of a portfolio.

`<article>` represents independent, self-contained content.
Example: Blog post, news article, forum post.
Articles can be reused independently.

---

### 7️⃣ When should you use `<header>`, `<main>`, and `<footer>`?

`<header>` is used for introductory content like logo, navigation, title.
It can appear at top of page or inside sections.

`<main>` represents the primary content of the page.
Only one `<main>` should exist per page.

`<footer>` contains closing content like copyright, links, contact info.

---

### 8️⃣ Purpose of `<nav>` element

`<nav>` is used for navigation links.
It contains menus, internal page links, or main navigation.
It improves accessibility for screen readers.
Search engines identify important navigation links.
It should not be used for all links — only major navigation blocks.

---

### 9️⃣ Block-level vs Inline elements

Block-level elements start on a new line.
They take full available width.
Examples: `<div>`, `<p>`, `<section>`.

Inline elements do not start on a new line.
They take only necessary width.
Examples: `<span>`, `<a>`, `<strong>`.

---

### 🔟 What are void elements?

Void elements do not have closing tags.
They cannot contain content.
They are also called self-closing elements.

Examples:
`<img>`
`<br>`
`<hr>`
`<input>`
`<meta>`

---

#  Intermediate Level

### 1️⃣1️⃣ Difference between id and class

`id` must be unique in a page.
`class` can be used multiple times.
`id` is accessed in CSS using `#`.
`class` is accessed using `.`
JavaScript commonly uses id for single elements.

---

### 1️⃣2️⃣ What are data attributes?

Data attributes start with `data-`.
They store custom information inside HTML elements.
Example: `data-user-id="101"`.
They are accessed via JavaScript using `dataset`.
Useful for dynamic content without affecting structure.

---

### 1️⃣3️⃣ Purpose of alt attribute

`alt` provides alternative text for images.
It is shown if the image fails to load.
Screen readers read alt text for visually impaired users.
It improves SEO.
It is mandatory for accessibility.

---

### 1️⃣4️⃣ Difference between `<strong>` & `<b>`, `<em>` & `<i>`

`<strong>` adds importance (semantic meaning).
`<b>` only makes text bold (visual styling).

`<em>` adds emphasis (semantic meaning).
`<i>` only italicizes text visually.

Semantic tags are better for accessibility.

---

### 1️⃣5️⃣ What are meta tags?

Meta tags provide metadata about the webpage.
They are placed inside `<head>`.
They are not visible to users.
They help search engines understand content.
Examples: charset, description, author.

---

### 1️⃣6️⃣ What is viewport meta tag?

`<meta name="viewport" content="width=device-width, initial-scale=1.0">`
It controls page layout on mobile devices.
Ensures proper scaling on different screens.
Essential for responsive design.
Prevents zooming issues.



### 1️⃣7️⃣ Difference between `<link>` and `<script>`

`<link>` connects external resources (CSS, icons).
It does not contain code.

`<script>` is used to add JavaScript.
It can be inline or external.
It controls behavior and interactivity.



### 1️⃣8️⃣ Different input types (HTML5)

Examples:
`text`
`password`
`email`
`number`
`date`
`file`
`radio`
`checkbox`
`range`
`tel`
`url`

They provide built-in validation and mobile keyboard optimization.



### 1️⃣9️⃣ Purpose of name attribute

The `name` attribute identifies form data.
It is used when submitting forms to the server.
Without `name`, input data is not sent.
It acts as key in key-value pair.
Essential for backend processing.



### 2️⃣0️⃣ GET vs POST

GET sends data via URL.
POST sends data in request body.
GET is less secure.
POST is more secure for sensitive data.
GET has length limitations; POST does not.



### 2️⃣1️⃣ Purpose of `<label>`

`<label>` improves form accessibility.
Clicking label focuses associated input.
It is linked using `for` attribute.
Example: `<label for="email">`.
Helps screen readers.



### 2️⃣2️⃣ required, pattern, min, max

`required` makes field mandatory.
`pattern` validates input format (regex).
`min` sets minimum value.
`max` sets maximum value.
Used for client-side validation.



### 2️⃣3️⃣ placeholder vs value

`placeholder` shows hint text.
It disappears when user types.

`value` sets default input value.
It remains unless changed.
Placeholder is not submitted; value is.



### 2️⃣4️⃣ `<button>` vs `<input type="button">` vs `<input type="submit">`

`<button>` is flexible and can contain HTML.
`input type="button"` triggers JavaScript.
`input type="submit"` submits form.
`<button>` is preferred in modern development.



### 2️⃣5️⃣ target attribute

`target` defines where link opens.
`_blank` opens link in new tab.
Security risk: reverse tabnabbing.
Solution: use `rel="noopener noreferrer"`.
Prevents malicious access to window object.



#  Advanced Level

### 2️⃣6️⃣ Purpose of ARIA attributes

ARIA stands for Accessible Rich Internet Applications.
They improve accessibility for dynamic content.
Used when semantic HTML is not enough.
Example: `aria-label`, `aria-hidden`.
Helps screen readers interpret UI correctly.



### 2️⃣7️⃣ How to make forms accessible

Use proper `<label>` tags.
Provide meaningful placeholders.
Use ARIA attributes if needed.
Ensure keyboard navigation works.
Provide clear error messages.



### 2️⃣8️⃣ `<script>` vs defer vs async

Normal `<script>` blocks HTML parsing.
`defer` loads script and executes after HTML parsing.
`async` loads and executes independently.
Defer maintains order; async does not.
Defer is preferred for most cases.



### 2️⃣9️⃣ HTML entities

Entities represent reserved characters.
Used when character conflicts with HTML syntax.
Examples:
`&lt;` for `<`
`&gt;` for `>`
`&amp;` for `&`
`&copy;` for ©

Prevent parsing errors.



### 3️⃣0️⃣ Purpose of `<picture>` element

`<picture>` provides responsive images.
It allows multiple image sources.
Works with different screen sizes.
Supports modern formats like WebP.
`<img>` only displays single image.



### 3️⃣1️⃣ What is srcset?

`srcset` provides multiple image versions.
Browser chooses best image based on screen size.
Improves performance.
Reduces bandwidth usage.
Used with `<img>`.



### 3️⃣2️⃣ `<audio>` vs `<video>`

`<audio>` embeds sound files.
`<video>` embeds video files.
Both support controls attribute.
Both allow multiple source formats.
Used for multimedia content.



### 3️⃣3️⃣ Embedding iframes & security

`<iframe>` embeds external webpage.
Used for YouTube, maps, etc.
Security risks: clickjacking.
Use `sandbox` attribute.
Limit permissions carefully.

---

### 3️⃣4️⃣ Shadow DOM

Shadow DOM isolates component styles.
Used in Web Components.
Prevents CSS conflicts.
Encapsulates structure and styling.
Improves modularity.

---

### 3️⃣5️⃣ contenteditable attribute

`contenteditable="true"` makes element editable.
Used for rich text editors.
Allows user to modify content.
Works without JavaScript.
Often used in CMS systems.


