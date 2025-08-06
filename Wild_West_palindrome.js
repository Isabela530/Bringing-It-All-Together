/*Isabela Teck's put all together assignment*/
//make an class for the input of text/words//
// Define a class to store and analyze the input text
class TextAnalyzer {
    constructor(originalText) {
        this.originalText = originalText;
        this.cleanedText = this.cleanText(originalText);
    }

    // Remove punctuation, spaces, and make lowercase
    cleanText(text) {
        return text.toLowerCase().replace(/[^a-z0-9]/g, '');
    }

    // Check if the cleaned text is a palindrome
    isPalindrome() {
        const reversed = this.reverseText();
        return this.cleanedText === reversed;
    }

    // Reverse the cleaned text manually using a loop
    reverseText() {
        let reversed = '';
        for (let i = this.cleanedText.length - 1; i >= 0; i--) {
            reversed += this.cleanedText[i];
        }
        return reversed;
    }

    // Count characters and words
    getStats() {
        return {
            charCount: this.cleanedText.length,
            wordCount: this.originalText.trim().split(/\s+/).length
        };
    }
}

// Get reference to the form
const form = document.getElementById('textForm');

// Add submit event listener
form.onsubmit = function(event) {
    event.preventDefault(); // Stop the form from reloading the page

    // Get user input
    const input = document.getElementById('userInput').value;

    // Validate input
    if (input.trim() === '') {
        document.getElementById('results').innerHTML = "<p>Please rustle up some input, partner!</p>";
        return;
    }

    // Create TextAnalyzer object
    const analyzer = new TextAnalyzer(input);

    // Check if it's a palindrome
    const isPalin = analyzer.isPalindrome();
    const stats = analyzer.getStats();

    // Build result message
    let message = `<p><strong>Original:</strong> ${input}</p>`;
    message += `<p><strong>Cleaned:</strong> ${analyzer.cleanedText}</p>`;
    message += `<p><strong>Reversed:</strong> ${analyzer.reverseText()}</p>`;
    message += `<p><strong>Characters:</strong> ${stats.charCount}, <strong>Words:</strong> ${stats.wordCount}</p>`;

    if (isPalin) {
        message += `<p style="color: green;"><strong>There is an snake in my boot! That's a palindrome, cowboy! 🤠</strong></p>`;
    } else {
        message += `<p style="color: red;"><strong> 🧲No luck, partner. That ain't no palindrome🐎</strong></p>`;
    }

    // Output result using innerHTML
    document.getElementById('results').innerHTML = message;
}
