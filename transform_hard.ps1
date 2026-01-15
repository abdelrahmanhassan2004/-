$jsonContent = Get-Content -Path "raw_questions_hard.json" -Raw -Encoding UTF8
$questions = $jsonContent | ConvertFrom-Json

$transformed = @()

$i = 1
foreach ($q in $questions) {
    $correctIndex = -1
    for ($j = 0; $j -lt $q.options.Count; $j++) {
        if ($q.options[$j] -eq $q.answer) {
            $correctIndex = $j
            break
        }
    }

    # Fallback to trim match
    if ($correctIndex -eq -1) {
        for ($j = 0; $j -lt $q.options.Count; $j++) {
            if ($q.options[$j].Trim() -eq $q.answer.Trim()) {
                $correctIndex = $j
                break
            }
        }
    }

    $newObj = [PSCustomObject]@{
        id          = $i
        question    = $q.question
        options     = $q.options
        correct     = $correctIndex
        explanation = ""
    }
    $transformed += $newObj
    $i++
}

$transformed | ConvertTo-Json -Depth 10 -Compress | Out-File "hard_transformed.json" -Encoding UTF8
Write-Host "Transformation complete. Count: $($transformed.Count)"
