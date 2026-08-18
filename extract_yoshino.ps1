# Read the CSV file properly
$csvPath = 'C:\Users\f-yoshino\CascadeProjects\schedule_unicode.csv'
$csvData = Import-Csv $csvPath -Encoding UTF8

$teacherName = "吉野文博"
$scheduleData = @()
$currentDate = ""

foreach ($row in $csvData) {
    # Check if the date column has a date pattern
    $dateValue = $row | Select-Object -ExpandProperty "日期" -ErrorAction SilentlyContinue
    if ($dateValue -and $dateValue -match "(\d{2}/\d{2})\(([^\)]+)\)") {
        $currentDate = $matches[1]
    }
    
    # Check each column for the teacher name
    foreach ($prop in $row.PSObject.Properties) {
        if ($prop.Value -match $teacherName) {
            # Extract time from the 時間 column
            $timeSlot = $row | Select-Object -ExpandProperty "時間" -ErrorAction SilentlyContinue
            
            # Extract class info from the cell containing the teacher name
            $cellValue = $prop.Value
            if ($cellValue -match "\*\[([^\]]+)\]([^\n]+)") {
                $classCode = $matches[1]
                $className = ($matches[2] -replace "`n", " ").Trim()
            } else {
                $classCode = ""
                $className = $cellValue
            }
            
            $scheduleData += [PSCustomObject]@{
                Date = $currentDate
                Time = $timeSlot
                Column = $prop.Name
                ClassCode = $classCode
                ClassName = $className
                FullCell = $cellValue
            }
        }
    }
}

# Output the results
Write-Host "Classes taught by ${teacherName}:"
$scheduleData | Format-Table Date, Time, Column, ClassCode, ClassName -AutoSize

# Save to file
$scheduleData | Export-Csv -Path "C:\Users\f-yoshino\CascadeProjects\yoshino_schedule_extracted.csv" -NoTypeInformation -Encoding UTF8

Write-Host "`nFound $($scheduleData.Count) classes."
