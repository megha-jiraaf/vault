export const sampleDocs = [
  {
    id: 'sample-1',
    title: 'Investment Flow on Jiraaf',
    type: 'Process Guide',
    filename: 'investment-flow-jiraaf.md',
    uploadedAt: '2024-03-01T09:00:00.000Z',
    preview: 'Step-by-step investment flow on Jiraaf — from opportunity listing to payment and RFQ with NSE.',
    content: `# Investment Flow on Jiraaf

## Step 1: Opportunity Listing
- Investor browses available opportunities on the platform.

## Step 2: Opportunity Details
- Selecting an opportunity displays all details: yield, tenure, pricing details, minimum investment units, units availability, and supporting documents.
- Investor selects the number of units and clicks **Invest Now**.

## Step 3: Investment Overview
- Next page shows the investment overview and order sheet.
- Investor must accept the terms and conditions before proceeding.

## Step 4: Payment Selection
- Investor is taken to the payment selection page.
- Payment gateway: **Cashfree** is integrated.
- Supported payment methods:
  - **UPI** — available only for investments less than ₹2 lakhs.
  - **Net Banking** — a limited set of banks supported by Cashfree is shown.
- Investor selects their bank name and account; the Cashfree SDK opens for payment.

## Step 5: Post-Payment — RFQ with NSE
- On successful payment, an **RFQ (Request for Quote) is raised with NSE**.

## Step 6: Status Page
- After payment, a status page is shown with one of the following statuses:
  - **Success**
  - **Payment In Progress**
  - **Payment Failed**
`,
  },
  {
    id: 'sample-2',
    title: 'KYC & Compliance Flow - Detailed QA Guide',
    type: 'QA Guide',
    filename: 'kyc-compliance-flow.md',
    uploadedAt: '2025-12-01T09:00:00.000Z',
    preview: 'Detailed KYC and compliance flow covering registration, NSE KYC, KRA registration, e-signing, AML checks, and data retention.',
    content: `# KYC & Compliance Flow - Detailed QA Guide

## Flow Overview

The KYC (Know Your Customer) and compliance flow ensures that all investors meet regulatory requirements before and during their investment journey. This is critical for regulatory compliance and risk management.

---

## KYC Flow Architecture

### Overview

\`\`\`
Investor Registration
    ↓
Basic KYC Check
    ├── Mandatory: PAN
    ├── Mandatory: Mobile
    ├── Mandatory: Email
    └── Basic: Personal Details
    ↓
NSE KYC (if securities investment)
    ├── NSDL Account Verification
    ├── Demat Account Linking
    └── Beneficiary Registration
    ↓
KRA Registration (for securities)
    ├── CVL Provider (Traditional)
    └── Digio Provider (Modern)
    ↓
Document E-Signing (if required)
    ├── DigiO e-sign service
    └── Document retention
    ↓
Final KYC Status: APPROVED
    ↓
Investor can invest
\`\`\`

---

## Phase 1: Onboarding & Initial Registration

### 1.1 User Registration

**Entry Point**: /register or Partner onboarding

**Validation**:
- Email format valid
- Mobile format valid (10 digits)
- PAN format valid (AAAAA9999A)
- PAN/Email/Mobile not already registered
- User age >= 18 years

**Response Status**: EmailVerificationPending → Verified

### 1.2 Email & Mobile Verification

- OTP validity: 5 minutes
- Max 3 failed attempts
- Both email and mobile verification required

---

## Phase 2: Basic KYC Details

### 2.1 Personal Details

**Fields collected**: firstName, lastName, middleName, dob, gender, maritalStatus, nationality, documentType (PAN/Aadhaar/Passport/License), documentNumber, occupation, annualIncome, incomeSource, politicalExposure, termsAccepted, consentProvided

**Key Validations**:
- Age >= 18 years
- If politically exposed: pepRelation and pepDate required
- Both termsAccepted and consentProvided must be true

### 2.2 Basic Details (Risk Profile)

**Fields**: isPoliticallyInvolved, investmentExperience (Beginner/Intermediate/Advanced), riskTolerance (Conservative/Moderate/Aggressive), consentProvided

### 2.3 Address Details

**Fields**: currentAddress (addressLine1, addressLine2, city, state, pincode, country, addressProof), permanentAddressSameAsCurrent

**Validations**:
- Pincode: 6 digits, valid Indian pincode
- Permanent address required if not same as current

### 2.4 Bank Account Details

**Fields**: bankName, accountHolder, accountNumber (9–18 digits), ifscCode (11 chars: 4 letters + 0 + 6 alphanumeric), accountType (Saving/Current/NRI)

**Penny Drop Verification**: A small amount (Re. 1) is sent to verify account ownership. Only one primary account allowed.

---

## Phase 3: NSE KYC & NSDL Verification

### 3.1 Demat Account Details

**Fields**: dematAccountNumber, dematType (NSDL/CDSL), dematProvider

**Formats**:
- NSDL: IN9100XX1234567890 (20 chars)
- CDSL: 1234567890ABCDEF (16 chars)

### 3.2 NSE Registration Verification

**Statuses**: PendingVerification, Approved, Rejected, OnHold

**Process**:
1. Investor submits demat details
2. System sends to NSE via API
3. NSE verifies with NSDL/CDSL
4. Webhook updates investor record

### 3.3 Beneficiary Registration

Auto-registered after NSE approval with: name, relationship (Self), PAN, bank account, IFSC.

---

## Phase 4: KRA Registration (for Securities)

### 4.1 KRA Providers

- **CVL** (Credit Information Bureau - KRA Division): Traditional, document-based, 2–5 days
- **Digio**: Modern, digital/eKYC, same day

### 4.2 CVL KRA Flow

**Status Values**: INITIATED → PAN_INQUIRY → AWAIT_MODIFY_DATA → HOLD → COMPLETED / SKIPPED

**Process**: PAN inquiry (2–3 days) → CVL receives PAN details → Investor confirms via email/SMS → KRA Certificate generated

### 4.3 Digio KRA Flow

**Status Values**: INITIATED → PAN_INQUIRY → REGISTRATION → COMPLETED / FAILED

**Process**: Digio initiates PAN download → Sends verification link → Investor completes OTP/eKYC verification → KRA complete (same day)

### 4.4 KRA SLA

| Provider | Timeline |
|----------|----------|
| CVL | 2–5 days |
| Digio | < 1 day |

---

## Phase 5: Document E-Signing

### 5.1 E-Sign Process (via Digio)

1. Documents submitted for e-signing
2. Investor receives e-sign link via email and SMS
3. Investor signs with OTP verification
4. Signed document stored and downloadable
5. KYC status moves to Approved

**Document Statuses**: Pending, Signed, Rejected, Expired

---

## Phase 6: Final KYC Status

### Overall KYC Status Values

- NotInitiated
- InProgress
- Approved
- Rejected
- OnHold

### Steps Tracked

personalDetails → basicDetails → addressDetails → bankDetails → dematDetails → kraRegistration → esigning

**KYC Validity**: 3 years from approval date

**SLA for final approval**: < 1 hour after all steps complete

---

## KYC Nudges & Reminders

**Nudge Types**:
- Incomplete KYC
- NSE KYC pending
- KYC expiring (warning sent before expiry)
- Bank account unverified
- Demat not linked

---

## KYC Updates & Re-verification

Investors can request updates to: mobile, address, bankDetails.

Re-verification triggered:
- Bank: Penny drop re-verification
- Demat: NSE re-verification
- Address: Manual verification

Old KYC remains valid during update process.

---

## Error Scenarios & Recovery

| Scenario | Error Message | Recovery |
|----------|---------------|----------|
| Invalid PAN | "PAN does not exist" | Verify PAN, resubmit |
| Name Mismatch | "Name doesn't match PAN record" | Update name, resubmit |
| Age < 18 | "Must be 18 years old" | Cannot proceed |
| Duplicate KYC | "PAN already KYC'd by another user" | Contact support |
| Bank Verification Failed | "Bank account verification failed" | Add alternative bank, retry |
| NSE Rejection | "NSDL account not found" | Verify demat details, retry |
| KRA Failure | "PAN not found in records" | Contact KRA provider, retry |

---

## Compliance & Regulatory Checks

### AML Checks (automatic during KYC approval)

Checked against:
- PEP (Politically Exposed Persons) list
- Sanctions list
- OFAC list
- RBI blacklist

If flagged: account placed UnderReview, escalated to compliance team.

### Regulatory Restrictions

**NRI / Foreign Investors**:
- NRI status confirmation required
- Higher documentation
- Investment limits may apply
- FEMA compliance checks

**Resident Indians**:
- Standard KYC
- TDS applicability
- Portfolio limit checks

---

## Data Retention Policy

| Data Type | Retention |
|-----------|-----------|
| Active investor personal details | Indefinitely |
| Closed investor details | 7 years (regulatory) |
| Bank details (inactive) | 3 years |
| Failed bank verification | 1 year |
| Sensitive documents | Encrypted; purged after regulatory period |

### Data Protection Rights

- Right to access (data export)
- Right to be forgotten (account deletion)
- Data portability
- Consent management

---

## Performance SLA

| Process | SLA |
|---------|-----|
| Personal details save | < 100ms |
| Demat verification | 2–3 days (NSE) |
| NSE KYC approval | 1–7 days |
| KRA registration (CVL) | 2–5 days |
| KRA registration (Digio) | < 1 day |
| E-signing | < 1 hour |
| Final approval | < 1 hour after all steps |

---

*Last Updated: December 2025*
*Version: 1.0*
`,
  },
  {
    id: 'sample-3',
    title: 'Research Analysis (RA) Papers on Jiraaf',
    type: 'Product Spec',
    filename: 'ra-papers-jiraaf.md',
    uploadedAt: '2025-12-01T10:00:00.000Z',
    preview: 'Product spec for Research Analysis papers on Jiraaf — RA license capabilities, platform scope, admin features, and Phase 1 plan.',
    content: `# Research Analysis (RA) Papers on Jiraaf

---

## What You Can Do with an RA License

### 1. Publish Bond Research Reports
- Create detailed reports on bonds: issuer profile, creditworthiness, yield analysis, risk-return trade-off.
- Give buy/hold/sell recommendations on listed bonds.
- Suggest suitable bonds for different investor profiles (within regulatory limits).

### 2. Add Research-Driven Insights
- Show risk grades, credit ratings, duration analysis, sensitivity to interest rate changes.
- Provide comparison charts (e.g., "Bond A vs Bond B") with research-backed commentary.

### 3. Offer Market & Sectoral Analysis
- Periodic insights like "Corporate bond yields are trending upward due to RBI policy…"
- Macroeconomic outlook to help investors understand bond performance.
- Opinions on Bonds, Sectors, and Issuers.

### 4. Build Investor Trust
- Jiraaf will act as a distributor of Yield X reports. It is important to maintain the same opinion as the RA.
- Yield X will maintain the repository of RA data.
- SEBI-registered RA license number displayed on all reports and disclosures for credibility.

---

## Boundaries & Compliance

- **RA ≠ Advisor**: An RA license allows publishing general research and recommendations.
  - Recommendations can be at the opportunity level.
  - Recommendations cannot be at an individual investor level.
  - Model portfolios can be created but must not name specific securities and should show only basic allocation.
- For personalized investment advice (tailored portfolios, risk profiling), a Registered Investment Advisor (RIA) license is additionally required.
- **Disclosure rules**: Every report must disclose conflicts of interest (details TBD).
- Disclaimers must be displayed stating reports are powered by Yield X entity.

---

## Where It Fits on the Platform

### Opportunity Listing Page
- Denote deals that have an RA report.
- Filter deals by RA report availability.

### Opportunity Details Screen
- Insights, recommendations, comparisons from the analysis.
- PDF download of the RA report.

### Dedicated RA Section / Landing Page
- Top Bonds section.
- Listing of all RA papers.
- PDF download.

### Notifications / Nudges
- Alerts like "Research desk update: Rising yields make 2Y corporate bonds attractive."
- Smart target group-based nudges.

---

## Assumptions

- Not every live deal necessarily has an RA report.
- RA report can be tagged to any ISIN that is live on the platform.
  - Fresh issuance: 15–20 days to create an RA report.
  - Existing borrower: 1–2 days for the business team to generate a report.
- RA recommendation can change over time:
  - Always show the latest recommendation.
  - Maintain versioning history in the system.
- RA license is applied under the Yield X entity.
- Disclaimers must state reports are powered by Yield X.

---

## Tentative Full Scope (Website & Mobile App — Jiraaf)

### Dedicated RA Landing Page
- Listing of all RA papers with categories:
  - Sectorial Analysis (to confirm)
  - Subsector Analysis (to confirm)
  - Issuer Analysis
  - All Papers
- PDF download for each paper.
- Option to invest directly from listing (for live deals).
- Option for investors to show interest in an RA paper for a particular ISIN.

### Opportunity Listing
- Identifier showing RA report available.
- Add RA as a filter.
- Option for investors to show interest in a new RA paper.

### Opportunity Details
- Recommendation with score.
- RA summary (highlights; exact content to be agreed upon).
- PDF download.

### Nudges
- Alerts for addition of new RA papers.
- Individual ISIN-related recommendation-based nudges.

### Research-Driven Insights
- Risk grades, credit ratings, duration analysis, interest rate sensitivity.
- Comparison charts with research-backed commentary.

### Market & Sectoral Analysis
- Periodic macroeconomic insights.

### RA on Home Page (Mobile)

### Additional Features
- Creation of Model Portfolios.
- Diversification of portfolios.
- Sector mapping to existing opportunities (show subsectors).
- FAQ section.

---

## Tentative Phase 1 Scope

1. **Landing Page**
   - Listing page of all RA papers.
   - One-pager for each paper.
   - Download paper (PDF).

2. **Opportunity Listing**
   - Identification of deals that have RA papers.

3. **Opportunity Details**
   - Recommendation with score.
   - Summary of why we recommend (opinion).
   - Insights.

4. **RA One-Pager for a Given ISIN**
   - RA one-pager summary.
   - Download of full paper.

### Phase 1 Prerequisites
- Opportunity Revamp on Web (in progress).
- Header Menu Revamp.
- Sector Renaming / Data Migration (pending).

---

## Admin Capabilities

### Upload a Research Paper
- Search ISIN using CBONDS to fetch borrower name and security name.
- If ISIN not on CBONDS: manually enter ISIN, borrower name, and security name.
- Set Report Published Date (no validation required).
- Select recommendation.
- Tag live ISIN (single RA paper can be tagged to multiple listings of the same ISIN).
- Sector selection (search dropdown).
- PDF upload (after appending data).
- Option to add new report:
  - Upload logo.
  - Excel upload (data parsed and displayed on UI).
- Publish flow: Publish to admin users first → then Publish to all investors.

### Manage RA Listings
- List all RA papers with active status:
  - Draft
  - Live
  - Archived
- Edit RA paper details:
  - Upload new PDF.
  - Upload new Excel (to be parsed).
- Archive an RA paper.

### Impact Areas of Admin Actions
- Research listing on UI.
- Opportunity details on UI.
`,
  },
  {
    id: 'sample-4',
    title: 'Leave Policy — Jiraaf',
    type: 'HR Policy',
    filename: 'leave-policy-jiraaf.md',
    uploadedAt: '2025-12-01T11:00:00.000Z',
    preview: 'Complete leave policy for Jiraaf employees covering Privilege Leave, Sick Leave, Casual Leave, Maternity, Paternity, Bereavement, and Public Holidays.',
    content: `# Leave Policy — Jiraaf

---

## Privilege Leave (PL) / Earned Leave

- All employees with a year of service are entitled to **18 working days** of Privilege Leave per year.
- Minimum **1 day** and maximum **10 days** continuous leaves can be availed as PL.
- Any leave more than 3 days is considered under Privilege Leave. Reasons can vary: vacation, long sickness, family illness, marriage, etc.
- At the end of each calendar year, any PL in excess of **45 days** will lapse.
- Employees joining later in the year receive a pro-rated leave balance.
- Intervening public holidays and weekends are not counted as leave.
- Accumulated PL, up to a maximum of **30 days**, can be encashed at the time of exit from the organisation at the rate of the Basic salary component, at the discretion of the manager.
- A skip-level manager's approval is required if applied leaves exceed defined limits.
- We encourage all employees to avail their Privilege Leave for leisure and wellbeing.

---

## Sick Leave (SL)

- **6 days** per calendar year.
- Minimum **0.5 day**, maximum **3 days** at a time.
- New joiners are eligible on a pro-rata basis.
- A doctor's certificate must be submitted to HR if more than 3 days of SL are availed.
- No carry forward — unused SL lapses at end of the calendar year.
- Sick leaves are fully paid.
- Cannot be combined with PL.

---

## Casual Leave (CL)

- **6 days** per calendar year.
- Granted for unforeseen situations requiring 1–2 days off (e.g., unanticipated family calls, child's school).
- Minimum **0.5 day**, maximum **3 days** at a time.
- New joiners are eligible on a pro-rata basis based on Date of Joining.
- No carry forward — unused CL lapses at end of the calendar year.
- Cannot be combined with PL.

---

## Public Holidays

- Public holidays are published by the State Government in line with Central Government guidelines.
- All employees are eligible for **10 mandatory holidays** and **2 optional holidays** from the published list.
- The HR department publishes the list of public holidays at the beginning of every year.

---

## Maternity Leave (ML)

- Awarded to female employees who are bearing a child or have suffered a miscarriage.
- Eligible as per the **Maternity Benefit Act**.
- Maximum entitlement: **26 weeks (182 days)**, of which not more than **8 weeks (56 days)** shall precede the expected date of delivery.
- Weekly offs and holidays falling during this period are counted as part of leave.
- In case of **miscarriage**: 45 days of paid leave.
- In case of **adoption** (child aged < 3 months): 84 days of leave.
- The valid policy document is available under the employee's document window in Keka.

---

## Paternity Leave

- **7 days** of paternity leave for male employees to spend time with their newborn.
- Can be availed a maximum of **two times** in an employee's tenure (first two children only).

---

## Bereavement Leave

- All employees are eligible for bereavement leave.
- **5 days** of paid leave in case of loss of an immediate family member.

---

## Loss of Pay (LOP)

- Any absence without intimation to the reporting manager, or leaves exceeding the leave balance, will be treated as **Loss of Pay (LOP)** and result in salary deduction.
- Repetitive and intentional LOP will lead to disciplinary action against the employee.

---

## General Notes

- Medical documents must be submitted to HR for any health-related leaves exceeding 3 days.
- Leave balances and policies are managed in **Keka** (HR system).
`,
  },
  {
    id: 'sample-5',
    title: 'Employee Milestone Moments Policy',
    type: 'HR Policy',
    filename: 'employee-milestone-moments.md',
    uploadedAt: '2025-12-01T12:00:00.000Z',
    preview: 'Policy for recognizing employee life milestones — marriage and newborn — with a gift voucher of INR 5000.',
    content: `# Employee Milestone Moments Policy

---

## 1. Introduction

The "Employee Milestone Moments" policy recognizes and celebrates significant life events of employees. It aims to foster a culture of support and appreciation by acknowledging important personal milestones.

---

## 2. Scope

Applies to all employees of AI Growth Pvt Ltd who meet the criteria below. Covers two life events: **marriage** and **birth of a child**.

---

## 3. Eligibility Criteria

- **Newly Married Employees**: Employees who get married during their tenure at the organisation.
- **Employees with a Newborn Child**: Employees who have a child born during their tenure at the organisation.

---

## 4. Policy Details

- Eligible employees receive a **gift voucher worth INR 5,000**.
- The voucher can be used at selected partner outlets or as specified by the organisation.

---

## 5. Terms and Conditions

- This benefit is available **only once per employee per life event**.
- The voucher is **non-transferable** and cannot be exchanged for cash.
- The organisation reserves the right to amend or discontinue this policy at any time.

---

## 6. Amendments

The organisation may review and update this policy periodically to reflect changes in organisational goals or external conditions.
`,
  },
  {
    id: 'sample-6',
    title: 'Public Holidays 2025 — Jiraaf',
    type: 'HR Policy',
    filename: 'public-holidays-2025.md',
    uploadedAt: '2025-12-01T13:00:00.000Z',
    preview: 'List of mandatory and optional public holidays for Jiraaf employees in 2025.',
    content: `# Public Holidays 2025 — Jiraaf

Employees are eligible for **10 mandatory holidays** and **2 optional holidays** from the list below. Optional leaves are marked accordingly.

---

## Mandatory Holidays

| Date | Day | Holiday |
|------|-----|---------|
| Jan 1 | Thursday | New Year's Day |
| Jan 26 | Monday | Republic Day |
| Mar 20 | Friday | Id-ul-Fitr |
| May 1 | Friday | Labour Day |
| Aug 28 | Friday | Raksha Bandhan |
| Sep 14 | Monday | Ganesh Chaturthi |
| Oct 2 | Friday | Gandhi Jayanti |
| Oct 20 | Tuesday | Dussehra / Mahanavami / Ayudhapooja |
| Nov 9 | Monday | Diwali / Govardhan Pooja |
| Dec 25 | Friday | Christmas |

---

## Optional Holidays (choose 2)

| Date | Day | Holiday |
|------|-----|---------|
| Jan 15 | Thursday | Pongal / Makar Sankranti |
| Mar 4 | Wednesday | Holi |
| Apr 3 | Friday | Good Friday |
| May 27 | Wednesday | Id-ul-Zuha (Bakrid) |
| Jun 26 | Friday | Muharram |
| Sep 4 | Friday | Janmashtami |
| Oct 29 | Thursday | Karva Chauth |
| Nov 24 | Tuesday | Guru Nanak's Birthday |
`,
  },
]
