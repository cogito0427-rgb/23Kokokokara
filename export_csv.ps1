$excel = New-Object -ComObject Excel.Application
$excel.Visible = $false
$workbook = $excel.Workbooks.Open('C:\Users\f-yoshino\CascadeProjects\schedule_correct.xlsx')

# Save as CSV with Unicode encoding
$csvPath = 'C:\Users\f-yoshino\CascadeProjects\schedule_unicode.csv'
$workbook.SaveAs($csvPath, 6) # 6 = xlCSV

$workbook.Close($false)
$excel.Quit()

Write-Host "Exported to CSV: $csvPath"
