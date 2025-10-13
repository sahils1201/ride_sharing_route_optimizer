/**
 * Google Apps Script for handling form submissions to Google Sheets
 * 
 * Instructions:
 * 1. Go to https://script.google.com/
 * 2. Create a new project
 * 3. Replace the default code with this script
 * 4. Save the project
 * 5. Deploy as web app with execute permissions for "Anyone"
 * 6. Copy the web app URL and replace the fetch URL in BookDemo.tsx
 */

function doPost(e) {
  try {
    // Get the active spreadsheet (replace with your sheet ID if needed)
    const sheet = SpreadsheetApp.getActiveSheet();
    
    // Parse the JSON data from the request
    const data = JSON.parse(e.postData.contents);
    
    // Prepare the row data to match your Google Sheet columns:
    // Time, First Name, Last Name, Country Code, Phone Number, Email, Designation, Organization Size, Organization Type
    const rowData = [
      data.time || new Date(),
      data.firstName || '',
      data.lastName || '',
      data.countryCode || '',
      data.phoneNumber || '',
      data.email || '',
      data.designation || '',
      data.organizationSize || '',
      data.organizationType || ''
    ];
    
    // Add the data to the sheet
    sheet.appendRow(rowData);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({success: true, message: 'Data saved successfully'}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Log the error for debugging
    console.error('Error in doPost:', error);
    
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  // Handle GET requests (optional)
  return ContentService
    .createTextOutput(JSON.stringify({message: 'Google Sheets API is working'}))
    .setMimeType(ContentService.MimeType.JSON);
}
