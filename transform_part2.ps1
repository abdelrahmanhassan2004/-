
$jsonContent = Get-Content -Raw "raw_questions_part2.json" -Encoding UTF8 | ConvertFrom-Json
$transformed = @()

foreach ($q in $jsonContent) {
    $options = $q.options
    $answer = $q.answer
    $correctIndex = $options.IndexOf($answer)

    if ($correctIndex -eq -1) {
        Write-Host "Error: Answer '$answer' not found in options for question ID $($q.id)"
    }

    $newObj = [PSCustomObject]@{
        id          = $q.id
        question    = $q.question
        options     = $options
        correct     = $correctIndex
        explanation = ""
    }
    $transformed += $newObj
}

$transformed | ConvertTo-Json -Depth 10 | Out-File "intermediate_transformed_part2.json" -Encoding utf8
