const fs = require('fs');

try {
    // 1. Read existing questions.js
    let questionsJs = fs.readFileSync('js/questions.js', 'utf8');

    // 2. Extract existing questionsHard array
    // It should be at the end: const questionsHard = [...];
    const startIndex = questionsJs.indexOf('const questionsHard =');
    if (startIndex === -1) {
        throw new Error("questionsHard array not found in js/questions.js");
    }

    // Capture everything after "const questionsHard = "
    // Assuming it ends with a semicolon or is the last thing.
    let jsonString = questionsJs.substring(startIndex + 'const questionsHard ='.length);
    // Trim potential semicolon at the end
    jsonString = jsonString.trim();
    if (jsonString.endsWith(';')) {
        jsonString = jsonString.slice(0, -1);
    }

    // Parse existing Hard questions
    let existingHard = [];
    try {
        existingHard = JSON.parse(jsonString);
    } catch (e) {
        console.error("Error parsing existing questionsHard JSON:", e);
        // Fallback: Use what we knew was there if parsing fails (e.g. slight syntax error in file)
        // But we just wrote it, so it should be valid.
        throw e;
    }

    // 3. Read new raw questions
    const rawPart2 = JSON.parse(fs.readFileSync('raw_questions_hard_part2.json', 'utf8'));

    // 4. Transform new questions
    const transformedPart2 = rawPart2.map((q) => {
        // Find index
        let correctIndex = q.options.findIndex(opt => opt === q.answer);
        if (correctIndex === -1) {
            correctIndex = q.options.findIndex(opt => opt.trim() === q.answer.trim());
        }

        return {
            id: q.id, // already 51-100
            question: q.question,
            options: q.options,
            correct: correctIndex,
            explanation: "" // No content provided, but field required
        };
    });

    // 5. Merge
    const finalHard = existingHard.concat(transformedPart2);

    // 6. Reconstruct file content
    // Take everything BEFORE questionsHard
    const fileContentBefore = questionsJs.substring(0, startIndex);

    // Create new array definition
    const newArrayDef = 'const questionsHard = ' + JSON.stringify(finalHard, null, 4) + ';\n';

    // Write back
    fs.writeFileSync('js/questions.js', fileContentBefore + newArrayDef, 'utf8');
    console.log('Successfully merged ' + transformedPart2.length + ' new questions. Total Hard: ' + finalHard.length);

} catch (err) {
    console.error('Error:', err);
}
