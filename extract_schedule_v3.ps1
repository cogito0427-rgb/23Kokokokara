# Simple PowerShell script using Select-String
$filePath = "C:\Users\f-yoshino\CascadeProjects\schedule_unicode.csv"
$outputFile = "C:\Users\f-yoshino\CascadeProjects\extracted_schedule.txt"

# Find all lines containing the teacher's name
$matches = Select-String -Path $filePath -Pattern "吉野文博" -Encoding UTF8

Write-Host "Found $($matches.Count) occurrences`n"

# Output line numbers and context
foreach ($match in $matches) {
    $lineNum = $match.LineNumber
    $line = $match.Line
    
    # Get surrounding lines for context
    $startLine = [Math]::Max(1, $lineNum - 5)
    $endLine = [Math]::Min((Get-Content $filePath -Encoding UTF8).Count, $lineNum + 2)
    
    Write-Host "=== Line $lineNum ==="
    Get-Content $filePath -Encoding UTF8 | Select-Object -Skip ($startLine - 1) -First ($endLine - $startLine + 1)
    Write-Host ""
}
