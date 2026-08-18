$excel = New-Object -ComObject Excel.Application
$excel.Visible = $false
$workbook = $excel.Workbooks.Open('C:\Users\f-yoshino\CascadeProjects\schedule_correct.xlsx')
$worksheet = $workbook.Sheets.Item(1)

# Output first 20 rows to understand structure
Write-Host "First 20 rows:"
for ($i = 1; $i -le 20; $i++) {
    $row = @()
    for ($j = 1; $j -le 20; $j++) {
        $cellValue = $worksheet.Cells.Item($i, $j).Text
        if ($cellValue) {
            $row += "Col${j}:$cellValue"
        }
    }
    if ($row.Count -gt 0) {
        Write-Host "Row ${i}: $($row -join ' | ')"
    }
}

$workbook.Close($false)
$excel.Quit()
