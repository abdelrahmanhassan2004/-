
const fs = require('fs');
const path = 'js/questions.js';

try {
    let content = fs.readFileSync(path, 'utf8');

    // Regex to find questionsIntermediate array
    const regex = /const questionsIntermediate = (\[[\s\S]*?\]);/;
    const match = content.match(regex);

    if (match) {
        let jsonStr = match[1];
        // The file usually has valid JSON objects inside the array, 
        // but JavaScript object keys might not be quoted in some valid JS. 
        // Based on view_file, they ARE quoted: "id": 1.
        // So JSON.parse should work on the array string.

        let questions = JSON.parse(jsonStr);
        let count = 0;

        questions.forEach(q => {
            // Store correct text
            const correctOption = q.options[q.correct];

            // Shuffle options
            for (let i = q.options.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [q.options[i], q.options[j]] = [q.options[j], q.options[i]];
            }

            // Find new correct index
            q.correct = q.options.indexOf(correctOption);
            count++;
        });

        console.log(`Shuffled ${count} questions.`);

        // Re-serialize with indentation
        const newJsonStr = JSON.stringify(questions, null, 4);

        // Replace in content
        const newContent = content.replace(match[0], `const questionsIntermediate = ${newJsonStr};`);

        fs.writeFileSync(path, newContent, 'utf8');
        console.log('Successfully updated questions.js');
    } else {
        console.error('Could not find questionsIntermediate array');
    }

} catch (e) {
    console.error('Error:', e);
}
