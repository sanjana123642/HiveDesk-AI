# HelpHive — Step-by-Step API & Trigger Setup Instructions (Beginner Guide)

Follow these exact steps in order. No prior coding experience is required.

## Step 1: Get Your Gemini API Key in Google AI Studio
1. Open [Google AI Studio](https://aistudio.google.com/) and sign in with your Google account.
2. Click **Get API key** in the left sidebar → click **Create API key**.
3. Copy the generated key and keep it private (never paste it into `.gs` files or GitHub).

## Step 2: Create the Google Form & Google Sheet
1. Go to [Google Forms](https://forms.google.com/) → click **Blank form** → name it `HelpHive_Ticket_Intake_Form`.
2. Add the 4 fields listed in `01_Google_Form_and_Sheet_Schema.md`.
3. Click **Responses** → **Link to Sheets** → **Create a new spreadsheet** named `HelpHive_Triage_DB`.
4. In the new Google Sheet, rename the bottom tab `Form Responses 1` to `Tickets`.

## Step 3: Add the Apps Script Code
1. Inside `HelpHive_Triage_DB`, click **Extensions** → **Apps Script**.
2. Delete the default `myFunction()` text inside `Code.gs`.
3. Copy the entire contents of `02_Apps_Script_Code.gs` and paste it into `Code.gs`.
4. Click the **Save** icon (floppy disk) or press `Ctrl + S`.

## Step 4: Store Your API Key Securely (`PropertiesService`)
You have two beginner-friendly ways:
- **Option A (Sheet Menu):** Reload the Google Sheet tab, click the new top menu **HelpHive AI Triage** → **1. Set Gemini API Key (Secure)** → paste your key → click **OK**.
- **Option B (Apps Script UI):** In Apps Script, click **Project Settings** (gear icon on the left) → scroll to **Script Properties** → click **Add script property** → Property: `GEMINI_API_KEY`, Value: `<your-key>` → **Save script properties**.

## Step 5: Initialize Sheet Tabs & Knowledge Base
1. In the Google Sheet menu, click **HelpHive AI Triage** → **2. Ensure Sheet Tabs & Headers**.
2. Open the newly created `Knowledge_Base` tab and copy all 10 sections (`KB-01` to `KB-10`) from `04_Synthetic_Test_Dataset/01_HelpHive_Knowledge_Base.md` into Columns A, B, and C.

## Step 6: Install the Form Submit Trigger
1. Click **HelpHive AI Triage** → **6. Install Form Submit Trigger**.
2. Google will ask you to **Authorize permissions** (Review Permissions → Choose Account → Advanced → Go to HelpHive Project → Allow).
3. Submit one fictional test ticket via your Google Form and watch Columns F through Q populate automatically within 2–5 seconds!

## Step 7: Human Approval (Mandatory)
1. Click the row of the processed ticket in `Tickets`.
2. Read the `AI-Generated Draft` (Col J) and `KB Evidence Used` (Col K).
3. Click **HelpHive AI Triage** → **4. Approve Selected Draft** (or **5. Reject & Escalate** if wrong).
4. Verify the action appears in `Audit_Log`. Notice that no email is ever sent automatically!
