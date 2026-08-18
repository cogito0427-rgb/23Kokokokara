$excel = New-Object -ComObject Excel.Application
$excel.Visible = $false
$workbook = $excel.Workbooks.Open('C:\Users\f-yoshino\CascadeProjects\schedule_correct.xlsx')
$worksheet = $workbook.Sheets.Item(1)
$usedRange = $worksheet.UsedRange
$rows = $usedRange.Rows.Count
$cols = $usedRange.Columns.Count

# Sample some cells to see the actual content
Write-Host "Sampling cells with Japanese text:"
$count = 0
for ($i = 1; $i -le $rows; $i++) {
    for ($j = 1; $j -le $cols; $j++) {
        $cellValue = $worksheet.Cells.Item($i, $j).Text
        if ($cellValue -and $cellValue.Length -gt 0) {
            # Check if it contains non-ASCII characters (likely Japanese)
            $hasNonAscii = $false
            foreach ($char in $cellValue.ToCharArray()) {
                if ([int]$char -gt 127) {
                    $hasNonAscii = $true
                    break
                }
            }
            if ($hasNonAscii) {
                Write-Host "Row $i, Col ${j}: $cellValue"
                $count++
                if ($count -ge 50) {
                    break
                }
            }
        }
    }
    if ($count -ge 50) {
        break
    }
}

$workbook.Close($false)
$excel.Quit()
