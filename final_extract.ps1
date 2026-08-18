# Read the CSV file
$lines = Get-Content 'C:\Users\f-yoshino\CascadeProjects\schedule_unicode.csv' -Encoding UTF8

$teacherName = "吉野文博"
$scheduleData = @()
$currentDate = ""
$currentTime = ""
$currentClassCode = ""
$currentClassName = ""
$inClassBlock = $false

for ($i = 0; $i -lt $lines.Count; $i++) {
    $line = $lines[$i]
    
    # Check if line contains date (MM/DD pattern at start)
    if ($line -match "^(\d{2}/\d{2})") {
        $currentDate = $matches[1]
        $currentTime = ""
        $inClassBlock = $false
    }
    
    # Check if line contains time pattern (in column 2)
    if ($line -match "^\s*\"?(\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2})") {
        $currentTime = $matches[1]
        $inClassBlock = $false
    }
    
    # Check if line starts a class block (contains *[code])
    if ($line -match "\*\[([^\]]+)\]") {
        $currentClassCode = $matches[1]
        $currentClassName = $line
        $inClassBlock = $true
    } elseif ($inClassBlock) {
        # Continue collecting class info
        $currentClassName += $line
    }
    
    # Check if line contains the teacher name
    if ($line -match $teacherName) {
        # Extract the class code if we're in a class block
        if (-not $currentClassCode -and $line -match "\*\[([^\]]+)\]") {
            $currentClassCode = $matches[1]
        }
        
        $scheduleData += [PSCustomObject]@{
            Date = $currentDate
            Time = $currentTime
            ClassCode = $currentClassCode
            ClassName = $currentClassName.Trim()
            LineNumber = $i + 1
        }
        
        # Reset for next entry
        $currentClassCode = ""
        $currentClassName = ""
        $inClassBlock = $false
    }
}

# Output the results
Write-Host "Classes taught by ${teacherName}:"
$scheduleData | Format-Table Date, Time, ClassCode -AutoSize

# Save to file
$scheduleData | Export-Csv -Path "C:\Users\f-yoshino\CascadeProjects\yoshino_final.csv" -NoTypeInformation -Encoding UTF8

Write-Host "Found $($scheduleData.Count) classes."
