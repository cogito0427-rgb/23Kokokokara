$excel = New-Object -ComObject Excel.Application
$excel.Visible = $false
$workbook = $excel.Workbooks.Open('C:\Users\f-yoshino\CascadeProjects\schedule_correct.xlsx')
$worksheet = $workbook.Sheets.Item(1)
$usedRange = $worksheet.UsedRange
$rows = $usedRange.Rows.Count
$cols = $usedRange.Columns.Count

# First, let's find all unique teacher names
$teacherNames = @{}
for ($i = 1; $i -le $rows; $i++) {
    for ($j = 1; $j -le $cols; $j++) {
        $cellValue = $worksheet.Cells.Item($i, $j).Text
        if ($cellValue.Length -gt 0) {
            # Look for patterns that might be teacher names (Japanese characters)
            if ($cellValue -match "[\u4e00-\u9faf]{2,4}") {
                if (-not $teacherNames.ContainsKey($cellValue)) {
                    $teacherNames[$cellValue] = 0
                }
                $teacherNames[$cellValue]++
            }
        }
    }
}

Write-Host "Found teacher names:"
$teacherNames.Keys | ForEach-Object { Write-Host "  $_ ($($teacherNames[$_]) occurrences)" }

# Now search for "吉野文博" specifically and also partial matches
$teacherName = "吉野文博"
$partialName = "吉野"
$scheduleData = @()

Write-Host "`nSearching for: $teacherName"
Write-Host "Also searching for partial: $partialName"

for ($i = 1; $i -le $rows; $i++) {
    $rowHasTeacher = $false
    $rowHasPartial = $false
    $timeSlot = ""
    $className = ""
    
    # Check each cell in the row
    for ($j = 1; $j -le $cols; $j++) {
        $cellValue = $worksheet.Cells.Item($i, $j).Text
        if ($cellValue -match $teacherName) {
            $rowHasTeacher = $true
            Write-Host "Found exact match at row $i, column ${j}: $cellValue"
        }
        if ($cellValue -match $partialName) {
            $rowHasPartial = $true
            Write-Host "Found partial match at row $i, column ${j}: $cellValue"
        }
    }
    
    if ($rowHasTeacher -or $rowHasPartial) {
        # Extract time from first column (assuming time is in column 1 or 2)
        $timeSlot = $worksheet.Cells.Item($i, 1).Text
        if (-not $timeSlot) {
            $timeSlot = $worksheet.Cells.Item($i, 2).Text
        }
        
        # Extract date from previous rows (look for date pattern)
        $dateSlot = ""
        for ($k = $i - 1; $k -ge 1; $k--) {
            $dateCell = $worksheet.Cells.Item($k, 1).Text
            if ($dateCell -match "\d{1,2}/\d{1,2}") {
                $dateSlot = $dateCell
                break
            }
        }
        
        # Get the full row data
        $rowData = @()
        for ($j = 1; $j -le $cols; $j++) {
            $rowData += $worksheet.Cells.Item($i, $j).Text
        }
        
        $scheduleData += [PSCustomObject]@{
            Date = $dateSlot
            Time = $timeSlot
            MatchType = if ($rowHasTeacher) { "Exact" } else { "Partial" }
            RowData = $rowData -join " | "
        }
    }
}

# Output the results
Write-Host "`nSchedule data found:"
$scheduleData | Format-Table -AutoSize

$workbook.Close($false)
$excel.Quit()

# Also save to a file for reference
$scheduleData | Export-Csv -Path "C:\Users\f-yoshino\CascadeProjects\yoshino_schedule.csv" -NoTypeInformation -Encoding UTF8
