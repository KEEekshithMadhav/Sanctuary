/**
 * Google Apps Script reference handler for NEXHOUZ Sanctuary Enquiries Sheet.
 *
 * Expected Sheet Columns (Row 1 headers, Columns A-J):
 *   A: Lead ID
 *   B: Timestamp
 *   C: Full Name
 *   D: Mobile Number
 *   E: Email Address
 *   F: Preferred Plot Size
 *   G: Budget Range
 *   H: Enquiry Type
 *   I: Questions / Requirements
 *   J: CRM Sync Status   (SUCCESS | FAILED | PENDING)
 *
 * Deploy as Web App:
 *   Execute as: Me
 *   Who has access: Anyone
 */

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheets()[0];

    var rawBody = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    var data = JSON.parse(rawBody);

    // Ensure headers exist on an empty sheet
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Lead ID",
        "Timestamp",
        "Full Name",
        "Mobile Number",
        "Email Address",
        "Preferred Plot Size",
        "Budget Range",
        "Enquiry Type",
        "Questions / Requirements",
        "CRM Sync Status"
      ]);
    }

    var leadId =
      data.leadId ||
      data.lead_id ||
      data["Lead ID"] ||
      "SAN-" + Math.floor(1000 + Math.random() * 9000);

    var timestamp = data.timestamp || new Date().toISOString();
    var fullName = data.fullName || data.name || "";
    var rawPhone = String(data.mobileNumber || data.mobile || "");
    // Prefix with apostrophe when leading '+' is present so Sheets does not parse as a formula
    var mobileNumber = rawPhone.charAt(0) === "+" ? "'" + rawPhone : rawPhone;
    var emailAddress = data.emailAddress || data.email || "";
    var preferredPlotSize = data.preferredPlotSize || data.plotSize || "";
    var budgetRange = data.budgetRange || data.budget || "";
    var enquiryType = data.enquiryType || "";
    var questionsOrRequirements = data.questionsOrRequirements || data.message || "";
    var crmSyncStatus =
      data.crmSyncStatus || data.crm_sync_status || data["CRM Sync Status"] || "PENDING";

    sheet.appendRow([
      leadId,
      timestamp,
      fullName,
      mobileNumber,
      emailAddress,
      preferredPlotSize,
      budgetRange,
      enquiryType,
      questionsOrRequirements,
      crmSyncStatus
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({
        success: true,
        leadId: leadId,
        crmSyncStatus: crmSyncStatus
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({
        success: false,
        error: err && err.message ? err.message : String(err)
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
