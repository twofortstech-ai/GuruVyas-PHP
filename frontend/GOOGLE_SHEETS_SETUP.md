# Google Sheets Integration Setup Guide
## For Guru Vyas Academy Contact Form

This guide will help you connect the contact form to a Google Sheet so all enquiries are automatically saved.

---

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it **"Guru Vyas Academy - Enquiries"**
4. In **Row 1**, add these column headers (exactly as shown):

| A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|
| Timestamp | Name | Email | Phone | Grade | Area of Interest | Message |

5. Keep this sheet open — you'll need it in the next step.

---

## Step 2: Create the Google Apps Script

1. In your Google Sheet, go to **Extensions > Apps Script**
2. Delete any existing code in the editor
3. Paste the following code:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.timestamp || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.grade || '',
      data.area_of_interest || '',
      data.message || ''
    ]);
    
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Click **Save** (Ctrl+S) and name the project **"Contact Form Handler"**

---

## Step 3: Deploy as Web App

1. Click **Deploy > New deployment**
2. Click the gear icon next to "Select type" and choose **Web app**
3. Set the following:
   - **Description**: Contact Form Handler
   - **Execute as**: Me (your email)
   - **Who has access**: **Anyone**
4. Click **Deploy**
5. Click **Authorize access** and follow the prompts:
   - Choose your Google account
   - If you see "Google hasn't verified this app", click **Advanced > Go to Contact Form Handler (unsafe)**
   - Click **Allow**
6. **Copy the Web App URL** — it will look like:
   ```
   https://script.google.com/macros/s/AKfycbx.../exec
   ```

---

## Step 4: Add the URL to Your Website

1. Open the file: `frontend/src/pages/Contact.jsx`
2. Find this line near the top:
   ```javascript
   const GOOGLE_SCRIPT_URL = "YOUR_GOOGLE_APPS_SCRIPT_URL_HERE";
   ```
3. Replace it with your actual URL:
   ```javascript
   const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx.../exec";
   ```
4. Save the file
5. Rebuild: `yarn build`
6. Re-upload the `build` folder to cPanel

---

## Step 5: Test It

1. Go to your website's Contact page
2. Fill in the form and click "Send Enquiry"
3. Check your Google Sheet — a new row should appear with the form data!

---

## Troubleshooting

- **Form submits but no data in sheet**: Make sure "Who has access" is set to "Anyone" in the deployment settings.
- **Need to update the script?** Go to Extensions > Apps Script, edit the code, then click Deploy > Manage deployments > Edit (pencil icon) > Update version > Deploy.
- **Want email notifications too?** Add this to the Apps Script after `sheet.appendRow(...)`:
  ```javascript
  MailApp.sendEmail({
    to: 'guruvyasacademy@gmail.com',
    subject: 'New Enquiry from ' + data.name,
    body: 'Name: ' + data.name + '\nEmail: ' + data.email + '\nPhone: ' + data.phone + '\nGrade: ' + data.grade + '\nInterest: ' + data.area_of_interest + '\nMessage: ' + data.message
  });
  ```

---

## That's it! 
All contact form submissions will now automatically appear in your Google Sheet. No backend server needed.
