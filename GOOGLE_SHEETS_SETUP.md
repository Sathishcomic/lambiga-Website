# Connect contact and careers forms to Google Sheets

The contact and careers forms share one Google Apps Script endpoint. Student training enquiries and career applications are written to the `lambiga leads` tab, with a `Form Type` column distinguishing the two. After submitting, the form opens a WhatsApp draft with the same details; the user can choose whether to send it.

## Step 1: Create the spreadsheet

1. Sign in to the Google account that should own the leads.
2. Open [Google Sheets](https://sheets.google.com) and create a blank spreadsheet, for example **Lambiga Leads**.
3. Keep the spreadsheet open. The Apps Script will write to the existing `lambiga leads` tab shown in the sheet. If it does not exist, the script creates it and adds the column headings.

## Step 2: Add the Apps Script

1. In the spreadsheet, choose **Extensions → Apps Script**.
2. In `Code.gs`, remove the sample function.
3. Open `integrations/google-apps-script/Code.gs` in this project and copy its contents into the Apps Script editor.
4. Click **Save** and give the Apps Script project a name, such as **Lambiga Lead Capture**.

The script uses the spreadsheet it is attached to; do not add a spreadsheet ID or a Google password to the website.

## Step 3: Deploy the script as a web app

1. In Apps Script, choose **Deploy → New deployment**.
2. Click the gear icon and choose **Web app**.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone** so the public website can submit forms.
5. Click **Deploy**, review the requested Google permissions, and authorize the script.
6. Copy the **Web app URL**. It should end in `/exec`.

Treat the web app URL as public because it is included in the website build. The script validates required fields, limits field lengths, and ignores the hidden anti-spam field, but public endpoints can still receive unwanted submissions. Review the sheet regularly.

## Step 4: Connect the website

1. In the project root (next to `package.json`), create a file named `.env.local`.
2. Add this line and replace the example with the URL copied in Step 3:

   ```dotenv
   VITE_GOOGLE_SHEETS_WEB_APP_URL=https://script.google.com/macros/s/PASTE_YOUR_DEPLOYMENT_ID/exec
   ```

3. Save `.env.local`.
4. Stop and restart the Vite development server (`npm run dev`) so Vite loads the new variable.

`.env.local` is ignored by Git. Never put a Google password, service-account key, or other private credential in a `VITE_` variable.

## Step 5: Test both forms

1. Open the **Contact Us** page and submit a test course enquiry.
2. Confirm a thank-you message appears and a WhatsApp draft opens. Sending that WhatsApp message is optional.
3. Repeat on the **Careers** page. Confirm the thank-you message and WhatsApp draft appear.
4. Open the spreadsheet and confirm rows appear in the `lambiga leads` tab with `Course enquiry` / `Career application` in **Form Type** and the matching course or career details.
5. If no row appears, check Apps Script **Executions** for errors and confirm `.env.local` contains the deployed `/exec` URL.

The browser sends the form to Apps Script in no-cors mode, so it cannot read a detailed Google-side response. Verify that rows appear in `lambiga leads` and check Apps Script **Executions** if they do not. After editing the script, deploy a new version of the web app. If you create a new deployment, replace the URL in `.env.local` and restart Vite.

## Step 6: Publish the website

Add `VITE_GOOGLE_SHEETS_WEB_APP_URL` to the environment variables in your hosting provider, then rebuild and redeploy the website. If you edit the Apps Script after deployment, choose **Deploy → Manage deployments → Edit → New version → Deploy**.
