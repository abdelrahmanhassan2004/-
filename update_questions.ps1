
$Head = Get-Content "d:/منصه عبدو الباشا/js/questions.js" -TotalCount 353
$NewPart = Get-Content "d:/منصه عبدو الباشا/new_intermediate.js"
$FinalContent = $Head + $NewPart
$FinalContent | Set-Content "d:/منصه عبدو الباشا/js/questions.js" -Encoding UTF8
Write-Host "File updated successfully."
