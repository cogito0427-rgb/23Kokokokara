# PowerShell script with UTF-8 BOM encoding
$OutputEncoding = [System.Text.Encoding]::UTF8
$filePath = "C:\Users\f-yoshino\CascadeProjects\schedule_unicode.csv"
$outputFile = "C:\Users\f-yoshino\CascadeProjects\extracted_schedule.csv"

# Read file with UTF-8 encoding
$reader = New-Object System.IO.StreamReader($filePath, [System.Text.Encoding]::UTF8)
$lines = @()
while ($null -ne ($line = $reader.ReadLine())) {
    $lines += $line
}
$reader.Close()

$schedule = @()
$currentDate = $null
$currentTime = $null

for ($i = 0; $i -lt $lines.Count; $i++) {
    $line = $lines[$i]
    
    # Check if line contains date (format: MM/DD(weekday))
    if ($line -match '^(\d{2}/\d{2}\(.+\))') {
        $currentDate = $matches[1]
        $currentTime = $null
    }
    # Check if line contains time (format: HH:MM - HH:MM)
    elseif ($line -match '^(\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2})') {
        $currentTime = $matches[1]
    }
    
    # Check if teacher name appears in this line
    if ($line -match '吉野文博') {
        # Look backwards for class name (usually 1-3 lines before)
        $className = $null
        for ($j = [Math]::Max(0, $i - 5); $j -lt $i; $j++) {
            $prevLine = $lines[$j]
            if ($prevLine -match '(J\d+:\d+|初級[IV]+:\d+|中級[IV]+:\d+|上級[ABC]?:\d+|S:\d+|A:\d+|B:\d+|C:\d+|D:\d+)') {
                $className = $matches[1]
                break
            }
        }
        
        $schedule += [PSCustomObject]@{
            Line = ($i + 1)
            Date = $currentDate
            Time = $currentTime
            Class = $className
            Teacher = "吉野文博"
        }
    }
}

# Output results
Write-Host "Found $($schedule.Count) classes taught by 吉野文博`n"
$schedule | Format-Table -AutoSize

# Save to CSV with UTF-8 BOM
$csv = $schedule | ConvertTo-Csv -NoTypeInformation
[System.IO.File]::WriteAllLines($outputFile, $csv, [System.Text.Encoding]::UTF8)
Write-Host "`nSaved to $outputFile"
