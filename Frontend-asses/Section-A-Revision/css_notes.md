1️⃣ CSS Box Model (With Diagram)

Every HTML element is treated as a box in CSS.

It consists of 4 parts:

Content

Padding

Border

Margin

 Structure of Box Model

🔹 Layers Explained

Content

The actual text or image.

Controlled by width and height.

Padding

Space inside the element (between content and border).

Background color applies here.

Border

Surrounds padding and content.

Margin

Space outside the element.

Creates gap between elements.

Example:
div {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  margin: 10px;
}
 Total Width Calculation
Total width = width + padding + border + margin
= 200 + 40 + 10 + 20
= 270px

By default, box-sizing: content-box

To include padding & border inside width:

box-sizing: border-box;







2️⃣ CSS Specificity

Specificity decides which CSS rule wins when multiple rules apply to the same element.

🎯 Specificity Order (Highest → Lowest)
Selector Type	Value
Inline styles	1000
ID selector	100
Class / Attribute / Pseudo-class	10
Element selector	1

 






3️⃣ Margin vs Padding (With Visual Explanation)
🔹 Padding

Space inside the element

Background color applies

🔹 Margin

Space outside the element

Background does NOT apply

Visual Difference
4
Example
.box {
  background: lightblue;
  padding: 20px;
  margin: 20px;
}

 Padding increases internal spacing
 Margin creates space between elements





4️⃣ position: relative vs absolute
🔹 position: relative

Element moves relative to its normal position

Still occupies original space

div {
  position: relative;
  top: 20px;
}

✔ Moves 20px down
✔ Original space remains

🔹 position: absolute

Removed from normal document flow

Positioned relative to nearest positioned parent

.parent {
  position: relative;
}

.child {
  position: absolute;
  top: 0;
  right: 0;
}

✔ Child positions inside parent
✔ Does NOT occupy original space




5️⃣ display: none vs visibility: hidden

| display: none        | visibility: hidden        |
| -------------------- | ------------------------- |
| Removed from layout  | Stays in layout           |
| No space taken       | Space remains             |
| Layout shifts        | Layout unchanged          |
| Hidden instantly     | Can combine with opacity  |
| Not visible & no gap | Not visible but gap stays |


6️⃣ How to Center Elements

There are multiple ways.

🔹 1. Center Horizontally (Block Element)
div {
  width: 200px;
  margin: 0 auto;
}
🔹 2. Using Flexbox (Best Method)
.parent {
  display: flex;
  justify-content: center;  /* Horizontal */
  align-items: center;      /* Vertical */
  height: 100vh;
}
🔹 3. Using Grid
.parent {
  display: grid;
  place-items: center;
  height: 100vh;
}
🔹 4. Absolute + Transform
.child {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

 Quick Interview Summary

Box Model = content + padding + border + margin

Specificity = Inline > ID > Class > Element

Margin = outside space

Padding = inside space

Relative = keeps space

Absolute = removed from flow

display: none = removed

visibility: hidden = invisible but space kept

Best centering method = Flexbox