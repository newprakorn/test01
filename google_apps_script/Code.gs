/**
 * Creates the maintenance database structure in the active Google Sheets file.
 * Run setupMaintenanceDatabase() from Apps Script to create sheets, headers,
 * data validation, formulas, and PM due-date conditional formatting.
 */
function setupMaintenanceDatabase() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const assetSheet = getOrCreateSheet_(spreadsheet, 'Asset_Master');
  const logSheet = getOrCreateSheet_(spreadsheet, 'Maintenance_Log');

  setupAssetMaster_(assetSheet);
  setupMaintenanceLog_(logSheet, assetSheet);
}

function setupAssetMaster_(sheet) {
  const headers = [
    'Asset_ID',
    'Asset_Name',
    'Asset_Type',
    'Install_Date',
    'PM_Interval_Days',
    'Next_PM_Date',
    'Status',
    'Notes',
  ];

  applyHeaders_(sheet, headers);
  sheet.setFrozenRows(1);
  sheet.getRange('D2:D').setNumberFormat('yyyy-mm-dd');
  sheet.getRange('E2:E').setNumberFormat('0');
  sheet.getRange('F2:F').setNumberFormat('yyyy-mm-dd');

  const intervalRule = SpreadsheetApp.newDataValidation()
    .requireNumberGreaterThan(0)
    .setAllowInvalid(false)
    .build();
  sheet.getRange('E2:E').setDataValidation(intervalRule);

  const pmDueRule = SpreadsheetApp.newConditionalFormatRule()
    .whenFormulaSatisfied('=AND($F2<>"",$F2<=TODAY())')
    .setBackground('#f4cccc')
    .setFontColor('#990000')
    .setRanges([sheet.getRange('A2:H')])
    .build();
  sheet.setConditionalFormatRules([pmDueRule]);

  sheet.autoResizeColumns(1, headers.length);
}

function setupMaintenanceLog_(sheet, assetSheet) {
  const headers = [
    'Log_Date',
    'Asset_ID',
    'Asset_Name',
    'Work_Type',
    'Cause',
    'Downtime_Hours',
    'Technician',
    'Action_Taken',
    'Next_Action',
  ];

  applyHeaders_(sheet, headers);
  sheet.setFrozenRows(1);
  sheet.getRange('A2:A').setNumberFormat('yyyy-mm-dd');
  sheet.getRange('F2:F').setNumberFormat('0.00');

  const assetIdRange = assetSheet.getRange('A2:A');
  const assetIdRule = SpreadsheetApp.newDataValidation()
    .requireValueInRange(assetIdRange, true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange('B2:B').setDataValidation(assetIdRule);

  const workTypeRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['PM', 'CM'], true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange('D2:D').setDataValidation(workTypeRule);

  const downtimeRule = SpreadsheetApp.newDataValidation()
    .requireNumberGreaterThanOrEqualTo(0)
    .setAllowInvalid(false)
    .build();
  sheet.getRange('F2:F').setDataValidation(downtimeRule);

  sheet.getRange('C2').setFormula(
    '=ARRAYFORMULA(IF(B2:B="","",IFNA(VLOOKUP(B2:B,Asset_Master!A:B,2,FALSE),"")))'
  );

  sheet.autoResizeColumns(1, headers.length);
}

function getOrCreateSheet_(spreadsheet, sheetName) {
  const existingSheet = spreadsheet.getSheetByName(sheetName);
  return existingSheet || spreadsheet.insertSheet(sheetName);
}

function applyHeaders_(sheet, headers) {
  sheet.clear();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.getRange(1, 1, 1, headers.length)
    .setBackground('#1f4e78')
    .setFontColor('#ffffff')
    .setFontWeight('bold');
}
