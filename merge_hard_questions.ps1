$questionsJsPath = "js/questions.js"
$rawPart2Path = "raw_questions_hard_part2.json"

# Read questions.js
$questionsJs = Get-Content -Path $questionsJsPath -Raw -Encoding UTF8

# Find split point
$marker = "const questionsHard ="
$index = $questionsJs.IndexOf($marker)

if ($index -eq -1) {
    Write-Error "Could not find 'const questionsHard ='"
    exit 1
}

# Extract JSON part
$jsonPart = $questionsJs.Substring($index + $marker.Length).Trim()
if ($jsonPart.EndsWith(";")) {
    $jsonPart = $jsonPart.Substring(0, $jsonPart.Length - 1)
}

# Parse existing
$existingHard = $jsonPart | ConvertFrom-Json

# Read and transform new questions
$rawPart2 = Get-Content -Path $rawPart2Path -Raw -Encoding UTF8 | ConvertFrom-Json
$transformedPart2 = @()

foreach ($q in $rawPart2) {
    $correctIndex = -1
    for ($j = 0; $j -lt $q.options.Count; $j++) {
        if ($q.options[$j] -eq $q.answer) {
            $correctIndex = $j
            break
        }
    }
    
    # Fallback trim
    if ($correctIndex -eq -1) {
         for ($j = 0; $j -lt $q.options.Count; $j++) {
            if ($q.options[$j].Trim() -eq $q.answer.Trim()) {
                $correctIndex = $j
                break
            }
        }
    }

    $newObj = [PSCustomObject]@{
        id          = $q.id
        question    = $q.question
        options     = $q.options
        correct     = $correctIndex
        explanation = ""
    }
    $transformedPart2 += $newObj
}

# Merge
$finalHard = $existingHard + $transformedPart2

# Write back
$before = $questionsJs.Substring(0, $index)
$newArrayJson = $finalHard | ConvertTo-Json -Depth 10 -Compress
# PowerShell ConvertTo-Json might escape characters or fail with encoding if not careful, 
# but usually works for typical JSON. We use -Compress to minimize space, or leave formatting.
# The user file was formatted. Let's try to keep it readable if possible, but -Compress is safer for specific PS versions quirks.
# Actually, let's use readable format.
$newArrayJson = $finalHard | ConvertTo-Json -Depth 10

$newContent = $before + "const questionsHard = " + $newArrayJson + ";"
$newContent | Out-File -FilePath $questionsJsPath -Encoding UTF8

Write-Host "Successfully merged $($transformedPart2.Count) questions. Total: $($finalHard.Count)"
