const fs = require('fs');

try {
    // Read the current questions file (UTF-8)
    let questionsJs = fs.readFileSync('js/questions.js', 'utf8');

    // Remove the garbage appended at the end (anything after the last valid semicolon and newline of questionsIntermediate)
    // The valid file ended at line 1555 (];) approx.
    // We look for the last "];" and cut off anything after it that looks suspicious or is the new array start
    const lastSemi = questionsJs.lastIndexOf('];');
    if (lastSemi !== -1) {
        // Keep up to the last array closure
        questionsJs = questionsJs.substring(0, lastSemi + 2);
    }

    // Read the hard questions JSON
    const hardJson = fs.readFileSync('hard_transformed.json', 'utf8');

    // Append properly
    const newContent = questionsJs + '\n\nconst questionsHard = ' + hardJson + ';\n';

    fs.writeFileSync('js/questions.js', newContent, 'utf8');
    console.log('Successfully fixed and appended questionsHard.');
} catch (err) {
    console.error('Error:', err);
}
