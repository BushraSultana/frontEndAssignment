1️⃣What is the purpose of DOCTYPE and why is it important?
<!DOCTYPE html> tells the browser that the document is written in HTML5.
 Why it is important:
•	Prevents quirks mode (old browser rendering behavior).
•	Ensures the browser uses standard mode.
•	Makes layout and CSS behave correctly.
It must be the first line in the HTML document.
________________________________________

2️⃣Explain Semantic HTML and give 5 examples
What is Semantic HTML?
Semantic HTML uses tags that clearly describe the meaning of the content.
Instead of:
<div></div>
We use meaningful tags like:
<header></header>

 Why important?
•	Better SEO
•	Better accessibility (screen readers)
•	Cleaner code structure
 5 Examples of Semantic Tags:
1.	<header> – Top section of page
2.	<nav> – Navigation links
3.	<main> – Main content
4.	<section> – Group of related content
5.	<footer> – Bottom section
________________________________________



3️⃣ Difference Between Block and Inline Elements
Feature	Block Element	Inline Element
Starts on new line?	Yes	No
Takes full width?	Yes	No
Can contain block elements?	Yes	No
 Examples:
Block Elements:
•	<div>
•	<p>
•	<h1>
Inline Elements:
•	<span>
•	<a>
•	<strong>
 Block = Big container
 Inline = Small content inside line
________________________________________
4️⃣ How do you make forms accessible and user-friendly?
 Best Practices:
1.	Use <label> properly with for attribute
2.	Use meaningful placeholder text
3.	Use validation attributes (required, pattern)
4.	Group related fields using <fieldset> and <legend>
5.	Show clear error messages
6.	Use proper input types (email, number, date)
 Accessibility helps screen readers and improves UX.
________________________________________


5️⃣ What are Data Attributes and when would you use them?
 What are they?
Custom attributes starting with data-.
Example:
<button data-user="vaish" data-id="101">Click</button>
 Why use them?
•	Store extra information in HTML
•	Used by JavaScript
•	Does not affect layout or styling
 When to use?
•	Storing user IDs
•	Storing product IDs
•	Passing small dynamic values
 Access in JavaScript:
element.dataset.user

