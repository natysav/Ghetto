/**
 * Google Apps Script - Paste this into your Google Sheet's Apps Script editor.
 *
 * Setup:
 * 1. Open your Google Sheet
 * 2. Click Extensions → Apps Script
 * 3. Delete any existing code and paste this entire file
 * 4. Click Deploy → New deployment → Web app
 * 5. Set "Who has access" to "Anyone"
 * 6. Click Deploy, authorize when prompted, and copy the URL
 * 7. Paste that URL into the app's Settings page
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    // Get or create "Workouts" sheet
    var sheet = ss.getSheetByName('Workouts');
    if (!sheet) {
      sheet = ss.insertSheet('Workouts');
      // Add headers
      sheet.appendRow([
        'Date',
        'Session',
        'Category',
        'Deload',
        'Exercise Code',
        'Exercise Name',
        'Rep Type',
        'R1', 'R2', 'R3', 'R4', 'R5',
        'Weight (kg)',
        'Tempo',
        'Notes'
      ]);
      // Format header row
      sheet.getRange(1, 1, 1, 15).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    // Write one row per exercise
    var exercises = data.exercises || [];
    for (var i = 0; i < exercises.length; i++) {
      var ex = exercises[i];
      var rounds = ex.rounds || [];
      var row = [
        data.date,
        data.session,
        data.category,
        data.deload ? 'YES' : '',
        ex.code,
        ex.name,
        ex.repType,
        rounds[0] || '',
        rounds[1] || '',
        rounds[2] || '',
        rounds[3] || '',
        rounds[4] || '',
        ex.weight || '',
        ex.tempo || '',
        i === 0 ? (data.notes || '') : ''  // notes only on first row
      ];
      sheet.appendRow(row);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', rows: exercises.length }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test function - run this in Apps Script to verify it works
function testDoPost() {
  var testPayload = {
    postData: {
      contents: JSON.stringify({
        date: '2025-04-06',
        session: 'Bent Arm Strength (BAS)',
        category: 'Strength',
        deload: false,
        notes: 'Test workout',
        exercises: [
          { code: 'A1', name: 'Pike push-ups', repType: 'reps', rounds: ['3', '3', '4'], weight: '', tempo: '32X1' },
          { code: 'A2', name: '(Weighted) ring chin up', repType: 'reps', rounds: ['3', '3', '3'], weight: '5', tempo: '2222' }
        ]
      })
    }
  };
  var result = doPost(testPayload);
  Logger.log(result.getContent());
}
