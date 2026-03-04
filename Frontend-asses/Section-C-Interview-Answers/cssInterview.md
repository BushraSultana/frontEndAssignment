
#  Basic Level

### 1️⃣ What is CSS and what does it stand for?

CSS stands for **Cascading Style Sheets**.
It is used to style and design HTML web pages.
CSS controls layout, colors, fonts, spacing, and responsiveness.
It separates content (HTML) from presentation (design).
This separation improves maintainability and readability of code.
CSS works together with HTML and JavaScript to build modern websites.

---

### 2️⃣ What are the different ways to apply CSS to HTML?

There are three main ways to apply CSS:

1. Inline CSS
2. Internal CSS
3. External CSS

Each method applies styles differently.
External CSS is the most recommended approach for large projects.
Using proper structure improves scalability and maintainability.

---

### 3️⃣ Difference between inline, internal, and external CSS

Inline CSS is written directly inside an HTML element using the `style` attribute.
Internal CSS is written inside `<style>` tag in the `<head>` section.
External CSS is written in a separate `.css` file and linked using `<link>`.
Inline has highest priority but is not scalable.
External CSS is best for large and professional projects.

---

### 4️⃣ What are CSS selectors? List different types.

Selectors are used to target HTML elements for styling.
They define which elements CSS rules apply to.

Common types:

* Element selector (`p`, `div`)
* Class selector (`.className`)
* ID selector (`#idName`)
* Universal selector (`*`)
* Attribute selector (`input[type="text"]`)
* Descendant selector (`div p`)

Selectors are essential for applying precise styling.

---

### 5️⃣ What is the universal selector (*)?

The universal selector is represented by `*`.
It selects all elements in the document.
Example: `* { margin: 0; }`
It is commonly used to reset default browser styles.
It has very low specificity.
Useful for global styling.

---

### 6️⃣ What are class selectors and id selectors?

Class selectors use a dot (`.`).
Example: `.box { color: red; }`
They can be applied to multiple elements.

ID selectors use a hash (`#`).
Example: `#header { background: blue; }`
IDs must be unique within a page.

---

### 7️⃣ Difference between class and id in CSS

Class can be reused multiple times.
ID must be unique.
Class specificity is lower than ID.
ID has higher priority in CSS rules.
Classes are preferred for reusable styling.

---

### 8️⃣ What are pseudo-classes? Give 5 examples.

Pseudo-classes define special states of elements.
They are preceded by `:` symbol.
They style elements based on user interaction or structure.

Examples:

* `:hover`
* `:active`
* `:focus`
* `:first-child`
* `:nth-child()`

They improve interactivity and dynamic styling.

---

### 9️⃣ What are pseudo-elements?

Pseudo-elements style specific parts of elements.
They are preceded by `::`.

Examples:

* `::before`
* `::after`
* `::first-letter`
* `::first-line`
* `::selection`

They are used to add decorative content or style portions of text.

---

### 🔟 Difference between :hover and :active

`:hover` applies when mouse pointer is over an element.
`:active` applies when the element is being clicked.
Hover is temporary while pointing.
Active lasts while mouse button is pressed.
Both improve user interaction feedback.

---

#  Intermediate Level – Box Model & Layout

### 1️⃣1️⃣ What is the CSS box model?

The box model describes how elements are structured.
It consists of:

1. Content
2. Padding
3. Border
4. Margin

Content is the actual data.
Padding is space inside border.
Border surrounds padding.
Margin is outer space between elements.

---

### 1️⃣2️⃣ Margin vs Padding

Margin creates space outside the element.
Padding creates space inside the element.
Margin does not affect background color.
Padding includes background color.
Margins can collapse; padding does not.

---

### 1️⃣3️⃣ What is margin collapse?

Margin collapse happens when vertical margins of two elements overlap.
The larger margin is applied.
It occurs between block-level elements.
It only affects vertical margins.
Does not happen with padding or borders.

---

### 1️⃣4️⃣ What is box-sizing: border-box?

It changes how width and height are calculated.
Width includes content + padding + border.
Prevents layout overflow issues.
Makes responsive design easier.
Common practice: `* { box-sizing: border-box; }`

---

### 1️⃣5️⃣ Default value of box-sizing

Default value is `content-box`.
Width only includes content.
Padding and border are added separately.
Can cause unexpected layout expansion.

---

### 1️⃣6️⃣ content-box vs border-box

Content-box excludes padding and border from width.
Border-box includes padding and border.
Border-box simplifies layout calculations.
Content-box is default.
Border-box is widely preferred.

---

### 1️⃣7️⃣ Different display property values

`block` – Takes full width.
`inline` – Takes necessary width only.
`inline-block` – Inline but supports width/height.
`none` – Removes element from layout.
`flex` – Enables flexbox layout.
`grid` – Enables grid layout.

---

### 1️⃣8️⃣ display: none vs visibility: hidden

display: none removes element completely.
It does not take space.

visibility: hidden hides element visually.
It still takes space.
Display affects layout; visibility does not.

---

### 1️⃣9️⃣ display: inline-block

Combines inline and block properties.
Does not start new line.
Allows setting width and height.
Useful for horizontal layouts.
Commonly used in navigation menus.

---

### 2️⃣0️⃣ block vs inline-block

Block starts new line.
Inline-block does not.
Both allow width and height.
Inline-block allows side-by-side layout.
Block takes full width.

---

# ✅ Positioning & Specificity

### 2️⃣1️⃣ What is CSS specificity?

Specificity determines which rule is applied.
It is calculated based on selector type.
Inline > ID > Class > Element.
More specific selector wins.
Helps resolve styling conflicts.

---

### 2️⃣2️⃣ Specificity values

Inline styles = 1000
ID = 100
Class/attribute/pseudo-class = 10
Element/pseudo-element = 1
Universal selector = 0

Higher value wins.

---

### 2️⃣3️⃣ What is the cascade?

Cascade means styles are applied in order.
Last declared rule overrides earlier ones.
Specificity also affects cascade.
Inline styles override external styles.
Important part of CSS behavior.

---

### 2️⃣4️⃣ What does !important do?

It overrides all other rules.
Even higher specificity rules.
Breaks natural cascade.
Makes debugging difficult.
Should be avoided unless necessary.

---

### 2️⃣5️⃣ Position values

`static` – Default.
`relative` – Positioned relative to itself.
`absolute` – Positioned relative to nearest positioned parent.
`fixed` – Relative to viewport.
`sticky` – Toggles between relative and fixed.

---

### 2️⃣6️⃣ relative vs absolute

Relative keeps original space.
Absolute removes from normal flow.
Absolute depends on nearest positioned ancestor.
Relative is used as reference for absolute.
Absolute is used for overlays.

---

### 2️⃣7️⃣ position: fixed

Fixed stays relative to viewport.
Does not move while scrolling.
Used for navbars and chat buttons.
Removed from normal flow.
Always visible.

---

### 2️⃣8️⃣ position: sticky

Acts like relative until threshold reached.
Then behaves like fixed.
Used for sticky headers.
Requires top/bottom value.
Works within scroll container.

---

### 2️⃣9️⃣ What is z-index?

Controls stacking order of elements.
Higher value appears on top.
Works only on positioned elements.
Negative values push backward.
Used for modals and overlays.

---

### 3️⃣0️⃣ What is stacking context?

Stacking context determines layering.
Created by position, opacity, transform, etc.
z-index works inside stacking context.
Elements cannot escape parent stacking context.
Important for complex layouts.

---

#  Advanced Level – Units & Responsive

### 3️⃣1️⃣ CSS units

px – Fixed pixel value.
% – Relative to parent.
em – Relative to parent font size.
rem – Relative to root font size.
vh – 1% of viewport height.
vw – 1% of viewport width.

Used for responsive design.

---

### 3️⃣2️⃣ em vs rem

em depends on parent font size.
rem depends on root font size.
em can cause compounding issues.
rem is more predictable.
rem preferred for consistent scaling.

---

### 3️⃣3️⃣ Relative vs absolute units

Absolute units (px) are fixed.
Relative units adapt to screen size.
Relative units improve responsiveness.
Absolute used for precise control.
Relative preferred for flexible layouts.

---

### 3️⃣4️⃣ Viewport units

vh – height percentage of screen.
vw – width percentage of screen.
vmin – smaller of vw or vh.
vmax – larger of vw or vh.
Useful for full-screen sections.

---

### 3️⃣5️⃣ Media queries

Used for responsive design.
Apply styles based on screen size.
Example: `@media (max-width: 768px)`
Adjust layout for mobile.
Core part of responsive websites.

---

### 3️⃣6️⃣ Mobile-first approach

Design starts for small screens first.
Then expand using min-width queries.
Improves performance.
Encourages clean design.
Best modern practice.

---

### 3️⃣7️⃣ min-width vs max-width

min-width applies styles above size.
max-width applies styles below size.
Mobile-first uses min-width.
Desktop-first uses max-width.
Helps control responsive breakpoints.

---

### 3️⃣8️⃣ CSS variables

Defined using `--variable-name`.
Used with `var()`.
Example: `color: var(--primary-color);`
Reusable and dynamic.
Improves maintainability.

---

### 3️⃣9️⃣ calc() function

Performs calculations in CSS.
Example: `width: calc(100% - 50px);`
Allows mixing units.
Improves layout flexibility.
Evaluated by browser.

---

### 4️⃣0️⃣ CSS preprocessors (Sass, Less)

They extend CSS functionality.
Support variables, nesting, mixins.
Make code reusable and modular.
Compiled into normal CSS.
Improve productivity and maintainability.

---

