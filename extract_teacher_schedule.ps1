# PowerShell script to extract schedule for 吉野文博
$filePath = "C:\Users\f-yoshino\CascadeProjects\schedule_unicode.csv"
$teacherName = "吉野文博"
$outputFile = "C:\Users\f-yoshino\CascadeProjects\extracted_schedule.csv"

$lines = Get-Content $filePath -Encoding UTF8
$schedule = @()
$currentDate = $null
$currentTime = $null

for ($i = 0; $i -lt $lines.Count; $i++) {
    $line = $lines[$i]
    
    # Check if line contains date (format: MM/DD(weekday))
    if ($line -match '^\d{2}/\d{2}\(.+\)') {
        $currentDate = $line.Split(',')[0]
        $currentTime = $null
    }
    # Check if line contains time (format: HH:MM - HH:MM)
    elseif ($line -match '^\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2}') {
        $currentTime = $line.Split(',')[0]
    }
    
    # Check if teacher name appears in this line
    if ($line -match [regex]::Escape($teacherName)) {
        # Look backwards for class name (usually 1-3 lines before)
        $className = $null
        for ($j = [Math]::Max(0, $i - 5); $j -lt $i; $j++) {
            $prevLine = $lines[$j]
            if ($prevLine -match '(初級[IV]+:\d+|中級[IV]+:\d+|上級[ABC]?:\d+|J\d+:\d+|S:\d+|A:\d+|B:\d+|C:\d+|D:\d+)') {
                $className = $matches[1]
                break
            }
        }
        
        $schedule += [PSCustomObject]@{
            Line = ($i + 1)
            Date = $currentDate
            Time = $currentTime
            Class = $className
            Teacher = $teacherName
        }
    }
}

# Output results
Write-Host "Found $($schedule.Count) classes taught by $teacherName`n"
$schedule | Format-Table -AutoSize

# Save to CSV
$schedule | Export-Csv -Path $outputFile -Encoding UTF8 -NoTypeInformation
Write-Host "`nSaved to $outputFile"
