$questionsPath = "js/questions.js"
$hardPath = "hard_transformed.json"

# Read questions.js as specific encoding (likely UTF8)
$content = Get-Content -Path $questionsPath -Raw -Encoding UTF8

# Find the specific end of questionsIntermediate array
# It ends with ];
$endMarker = "];"
$lastIndex = $content.LastIndexOf($endMarker)

if ($lastIndex -ne -1) {
    # Trim content to valid end
    $cleanContent = $content.Substring(0, $lastIndex + $endMarker.Length)
} else {
    $cleanContent = $content
}

# Read hard questions
$hardContent = Get-Content -Path $hardPath -Raw -Encoding UTF8

# Append
$finalContent = $cleanContent + "`r`n`r`nconst questionsHard = " + $hardContent + ";`r`n"

# Write back
$finalContent | Out-File -FilePath $questionsPath -Encoding UTF8
Write-Host "Fixed questions.js and appended questionsHard."
