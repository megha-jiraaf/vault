export const sampleDocs = [
  {
    id: 'sample-1',
    title: 'NCD Issuer Onboarding SOP',
    type: 'SOP',
    filename: 'ncd-issuer-onboarding-sop.md',
    uploadedAt: '2024-01-15T09:00:00.000Z',
    preview: 'End-to-end standard operating procedure for onboarding NCD issuers onto the Jiraaf platform.',
    content: `# NCD Issuer Onboarding SOP

## Overview
This document outlines the end-to-end standard operating procedure for onboarding Non-Convertible Debenture (NCD) issuers onto the Jiraaf platform. Total timeline: **30 business days**.

---

## Stage 1: Initial Inquiry & NDA (Day 1–2)

**Objective:** Establish initial contact, assess issuer fit, and execute NDA.

**Steps:**
1. BD team receives inquiry via email/referral
2. Initial screening call scheduled within 24 hours
3. Mutual NDA executed (template available in Legal Shared Drive)
4. Issuer added to CRM with status: "Inquiry"

**Documents Required:**
- Signed NDA (both parties)
- Issuer introductory deck (if available)

**Responsible:** BD Team Lead

---

## Stage 2: Document Submission (Day 3–7)

**Objective:** Collect all required documentation for due diligence.

**Documents Required from Issuer:**
1. Certificate of Incorporation
2. Memorandum & Articles of Association (MOA/AOA)
3. Audited financials for last 3 years
4. Latest Board Resolution authorizing NCD issuance
5. Credit Rating Report (CRISIL/ICRA/CARE/India Ratings)
6. Draft Information Memorandum (IM)
7. SEBI filing draft
8. List of existing borrowings and security details
9. Promoter KYC documents (PAN, Aadhaar, passport)
10. Company PAN card
11. GST registration certificate
12. Bank statements for last 12 months

**Cure Period:** If any documents are missing at submission, a **3-day cure period** is granted. If documents are not submitted within the cure period, the onboarding process is **paused** and the issuer is notified formally.

**Responsible:** Compliance Team + BD Team

---

## Stage 3: Due Diligence & Legal Review (Day 8–15)

**Objective:** Complete financial, legal, and compliance due diligence.

**Activities:**
- Financial due diligence by Finance team
- Legal review of MOA/AOA and existing borrowings by Legal team
- Compliance check against SEBI regulations
- Risk assessment by Risk team
- Background verification of promoters
- Review of credit rating report

**Escalation:** Any red flags (ongoing litigation, poor credit history, regulatory issues) to be escalated to CXO within 24 hours.

**Output:** Due Diligence Report with Approval/Reject/Conditional Approval recommendation

**Responsible:** Legal + Compliance + Risk teams

---

## Stage 4: SEBI Filing & Approval (Day 16–25)

**Objective:** Complete SEBI filing and obtain necessary approvals.

**Activities:**
1. Finalize Information Memorandum with issuer
2. File with SEBI via intermediary
3. SEBI review period (typically 5–7 working days)
4. Respond to SEBI queries (if any)
5. Obtain final SEBI acknowledgment
6. Stock exchange listing application (NSE/BSE as applicable)

**Notes:**
- SEBI processing time not within Jiraaf's control; timeline may extend
- Issuer must not make any public announcements during this period

**Responsible:** Legal Team + SEBI-registered intermediary

---

## Stage 5: Listing & Go-Live (Day 26–30)

**Objective:** Activate the NCD on the Jiraaf platform for investor subscriptions.

**Activities:**
1. Final product review by Product team
2. Interest rate and coupon schedule finalized
3. NCD listed on Jiraaf platform (draft state)
4. QA testing of payment and allotment flows
5. Issuer approval of live listing details
6. Platform go-live

**Post Go-Live:**
- Investor communications drafted by Marketing
- Jiraaf deal page published
- RM team briefed on deal highlights

**Responsible:** Product + Tech + Marketing teams

---

## Timeline Summary

| Stage | Days | Key Output |
|-------|------|-----------|
| Stage 1: Inquiry & NDA | Day 1–2 | Signed NDA |
| Stage 2: Document Submission | Day 3–7 | Complete document package |
| Stage 3: Due Diligence | Day 8–15 | Due Diligence Report |
| Stage 4: SEBI Filing | Day 16–25 | SEBI acknowledgment |
| Stage 5: Go-Live | Day 26–30 | Live NCD listing |

**Total: 30 business days (end-to-end)**

---

## Contact & Escalation

- Primary: BD Team Lead (bd@jiraaf.com)
- Compliance queries: compliance@jiraaf.com
- Legal queries: legal@jiraaf.com
- CXO escalation: escalations@jiraaf.com
`,
  },
  {
    id: 'sample-2',
    title: 'Investor KYC Flow — altGraaf & Jiraaf',
    type: 'Process Guide',
    filename: 'investor-kyc-flow.md',
    uploadedAt: '2024-01-20T10:30:00.000Z',
    preview: 'Complete KYC process guide for individual, HNI, and NRI investors across altGraaf and Jiraaf platforms.',
    content: `# Investor KYC Flow — altGraaf & Jiraaf

## Overview
This document describes the Know Your Customer (KYC) process for all investor types on the Jiraaf and altGraaf platforms.

---

## 1. Standard Individual KYC

**Applicable to:** Resident Indian individuals with investment amount ≤ ₹50 lakhs

**Documents Required:**
- PAN card (mandatory)
- Aadhaar card (mandatory)
- Recent passport-size photograph / selfie
- Bank account details (cancelled cheque or bank statement)

**Process:**
1. Investor initiates KYC on platform
2. PAN verification via NSDL/CDSL API (real-time)
3. Aadhaar verification via DigiLocker (preferred) or manual upload
4. Selfie captured via camera (liveness check)
5. KYC documents submitted for review
6. Processing time: **24–48 hours**
7. KYC approval notification via email + SMS

**Platform Differences:**
- **altGraaf:** DigiLocker integration available; fully digital KYC
- **Jiraaf:** DigiLocker also available for amounts ≤ ₹50 lakhs

---

## 2. HNI (High Net-Worth Individual) KYC

**Applicable to:** Investors with investment amount > ₹50 lakhs (Jiraaf only)

**Additional Documents Required (over Standard KYC):**
- Last 6 months' bank statement
- Net worth certificate from CA (not older than 6 months)
- Income Tax Return for last 2 years

**Process:**
1. Standard KYC documents submitted digitally
2. Additional HNI documents uploaded
3. Dedicated Relationship Manager assigned
4. Manual review by Compliance team
5. Processing time: **3–5 business days**
6. KYC approval with HNI tier designation

**Platform Differences:**
- **altGraaf:** No HNI threshold; all KYC is digital regardless of amount
- **Jiraaf:** Amounts > ₹50 lakhs require physical KYC (documents couriered or verified in-person)

---

## 3. NRI KYC

**Applicable to:** Non-Resident Indians, OCIs, and PIOs

**Documents Required:**
- Valid Indian Passport
- OCI/PIO card (if applicable)
- Foreign bank account statement (last 3 months)
- NRE/NRO bank account details in India
- FEMA declaration (self-attested)
- Address proof in country of residence
- Overseas address proof

**Process:**
1. Investor selects "NRI" category during registration
2. Passport details submitted and verified
3. OCI/PIO card uploaded (if applicable)
4. FEMA declaration submitted
5. Foreign bank statement verified
6. NRE/NRO account linked for transactions
7. Processing time: **3–5 business days** (may extend due to international document verification)

**Special Notes:**
- NRI investments governed by FEMA regulations
- Only NRE/NRO accounts can be used for investment
- Repatriation rules apply to returns

---

## 4. Re-KYC Requirements

| Investor Type | Re-KYC Frequency | Trigger |
|--------------|------------------|---------|
| Standard Individual | Every 2 years | Automated reminder |
| HNI | Every 2 years | Automated + RM reminder |
| NRI | Annually | Automated reminder |
| Institutional | Annually | Compliance team |

**Re-KYC Process:**
1. Investor receives reminder email 30 days before expiry
2. Investor logs in and updates documents
3. Review processed within same timelines as initial KYC
4. Investment activity paused if Re-KYC not completed within 30 days of expiry

---

## 5. KYC Rejection & Resubmission

**Common Rejection Reasons:**
- PAN mismatch with Aadhaar
- Blurry/invalid document upload
- Name mismatch across documents
- Expired documents
- Incomplete FEMA declaration (NRI)

**Resubmission Process:**
1. Investor notified with specific rejection reason
2. Investor corrects and resubmits within 7 days
3. Standard processing timeline restarts
4. After 2 rejections, case escalated to KYC team (kyc@jiraaf.com)

---

## 6. Contact & Support

| Query Type | Contact |
|-----------|---------|
| KYC Status | kyc@jiraaf.com |
| NRI KYC | nri-kyc@jiraaf.com |
| Compliance queries | compliance@jiraaf.com |
| Slack channel | #kyc-support |
`,
  },
  {
    id: 'sample-3',
    title: 'Investment Flow Guide',
    type: 'Product Spec',
    filename: 'investment-flow-guide.md',
    uploadedAt: '2024-01-22T11:00:00.000Z',
    preview: 'Step-by-step guide to the investor journey from browsing bonds to receiving allotment and coupon schedule.',
    content: `# Investment Flow Guide

## Overview
This document describes the complete investor journey from browsing bonds to receiving certificates and coupon schedules on Jiraaf.

---

## Step-by-Step Investment Flow

### Step 1: Browse Bonds
- Investor logs in to Jiraaf app/web
- Browse bond listings on the Explore page
- Filter by: asset type, yield, tenure, minimum investment
- View deal cards: issuer name, coupon rate, credit rating, tenure

### Step 2: Select Bond
- Click on bond card to open deal details page
- Review: Information Memorandum, credit rating report, issuer profile
- Check: coupon schedule, payment dates, security details
- View: risk disclosures and investor FAQs

### Step 3: Check Eligibility
- System checks KYC status (must be approved)
- Checks investment limits (as per SEBI regulations)
- Checks for any investment restrictions (NRI restrictions if applicable)
- If not eligible: redirect to complete KYC / resolve issue

### Step 4: Enter Investment Amount
- Minimum investment: **₹10,000** for most bonds
- Some bonds have higher minimums (displayed on deal page)
- Enter amount (must be in multiples of ₹1,000 for NCDs)
- System displays: units, yield, expected returns, payment schedule preview

### Step 5: Payment
**Available Payment Methods:**
- UPI (instant, up to ₹2 lakhs)
- NEFT (2–4 hours, any amount)
- RTGS (same day for large amounts, minimum ₹2 lakhs)

**Payment Notes:**
- Payment must come from KYC-verified bank account
- UPI payments: settled immediately
- NEFT/RTGS: settlement by T+1

### Step 6: Payment Confirmation (T+1)
- Payment received and reconciled by operations team
- Investor receives email + SMS confirmation
- Investment appears as "Pending Allotment" in portfolio

### Step 7: Allotment Confirmation (T+2 for NCDs)
- Allotment completed based on subscription and availability
- Allotment advice sent to investor email
- Investment status changes to "Active" in portfolio
- Demat account credit initiated (if demat mode)

### Step 8: Certificate Issued (T+3)
- Digital investment certificate generated
- Certificate downloadable from portfolio section
- Physical certificate mailed if requested (7–10 business days)

### Step 9: Coupon Schedule Visible in Dashboard
- Full coupon schedule visible in portfolio
- Calendar view of upcoming payment dates
- Email reminders sent 3 days before each coupon date

---

## Failed Payment Handling

**Auto-Refund Process:**
1. Payment failure detected within 2 hours
2. Investor notified via email + SMS immediately
3. Failed payment appears in "Transaction History" as failed
4. Auto-refund initiated within same business day
5. Refund credited to source bank account within **3 business days**

**If refund not received in 3 business days:**
- Contact: payments@jiraaf.com
- Provide: Transaction ID, amount, date
- Resolution within 2 business days of complaint

---

## Minimum Investment Amounts

| Bond Type | Minimum Investment |
|-----------|-------------------|
| NCDs | ₹10,000 |
| Commercial Paper | ₹5,00,000 |
| Invoice Discounting | ₹25,000 |
| Market-Linked Debentures | ₹1,00,000 |

---

## Investment Limits (SEBI Regulations)

- Individual investors: No upper limit (subject to issuer cap)
- NRI investors: As per FEMA guidelines
- Institutional investors: As per applicable regulations

---

## Contacts

| Issue | Contact |
|-------|---------|
| Payment issues | payments@jiraaf.com |
| Allotment queries | operations@jiraaf.com |
| Certificate issues | demat@jiraaf.com |
| KYC issues | kyc@jiraaf.com |
| Slack | #investment-ops |
`,
  },
  {
    id: 'sample-4',
    title: 'HR Policy FAQ',
    type: 'HR Policy',
    filename: 'hr-policy-faq.md',
    uploadedAt: '2024-02-01T09:00:00.000Z',
    preview: 'Comprehensive HR policies for Jiraaf employees covering leave, payroll, onboarding, and employee support.',
    content: `# Jiraaf HR Policy FAQ

## Leave Policy

### Casual Leave (CL)
- **Entitlement:** 10 days per calendar year
- **Accrual:** 10 days credited on January 1st
- **Usage:** Minimum half-day, maximum 3 consecutive days
- **Application:** Minimum 2 days prior notice in HR portal
- **Carry Forward:** Not allowed; lapses on December 31st

### Sick Leave (SL)
- **Entitlement:** 12 days per calendar year
- **Accrual:** 12 days credited on January 1st
- **Medical Certificate:** Required for sick leave exceeding **3 consecutive days**
- **Usage:** Can be taken without prior notice; inform reporting manager same day
- **Carry Forward:** Unused sick leave lapses; not encashable

### Earned Leave (EL) / Privilege Leave
- **Entitlement:** 15 days per calendar year
- **Accrual:** 1.25 days per month
- **Carry Forward:** Up to **10 days** can be carried forward to next year
- **Application:** Minimum 7 days prior notice for > 3 days; 3 days for shorter leaves
- **Encashment:** Allowed at time of separation (up to 30 days cumulative)

### Other Leave Types
| Leave Type | Days | Notes |
|-----------|------|-------|
| Maternity Leave | 26 weeks | As per Maternity Benefit Act |
| Paternity Leave | 10 days | Within 3 months of child's birth |
| Bereavement Leave | 3 days | Immediate family; additional CL can be applied |
| Marriage Leave | 3 days | Once during employment |

---

## Payroll

### Salary Processing
- **Processing Date:** 25th of every month
- **Credit Date:** By **28th of every month** (may vary for bank holidays)
- **Payslip:** Available on HR portal by 26th

### Salary Delay
- If salary not credited by 28th: Email hr@jiraaf.com with subject "Salary Credit Issue – [Month] – [Employee ID]"
- Resolution within 1 business day
- Slack channel: **#payroll-queries**

### Components
| Component | Description |
|-----------|-------------|
| Basic | 40% of CTC |
| HRA | 20% of Basic |
| Special Allowance | Variable component |
| PF | 12% of Basic (employee + employer) |
| Gratuity | As per Gratuity Act |

### TDS & Tax
- Form 16 issued by June 15th each year
- Investment declarations due by April 30th (provisional) and February 28th (final)
- Tax queries: finance@jiraaf.com

---

## Onboarding

### Day 1 — IT Setup
- Laptop/workstation issued
- Email account activated
- Slack workspace access
- Required software installed
- Access to HR portal, project management tools

### Day 2–3 — Product Training
- Product walkthrough by Product team
- Platform demo (Jiraaf app + altGraaf)
- Introduction to key documents in Vault
- Compliance and regulatory briefing

### Week 2 — Buddy Assignment
- Buddy (peer employee) assigned by HR
- 30-day check-in scheduled with HR
- Department-specific onboarding with team lead
- Goal setting session with manager

### Probation Period
- **Duration:** 6 months
- **Review:** At 3 months and 6 months
- **Confirmation:** Letter issued within 1 week of successful completion

---

## Employee Support & Contacts

| Query | Contact |
|-------|---------|
| General HR | hr@jiraaf.com |
| Payroll issues | hr@jiraaf.com (subject: Payroll) |
| Leave queries | hr@jiraaf.com or #hr-queries |
| IT issues | it-support@jiraaf.com or #it-help |
| Benefits | benefits@jiraaf.com |
| Grievances | grievances@jiraaf.com (confidential) |

**Slack Channels:**
- **#hr-queries** — General HR questions (answered within 4 business hours)
- **#payroll-queries** — Salary and payroll related
- **#it-help** — IT support and access issues
- **#new-joiners** — For newly joined employees

---

## Work From Home (WFH) Policy
- **Eligibility:** All employees after probation completion
- **Frequency:** Up to 2 days per week (as per role, manager discretion)
- **Application:** Via HR portal with manager approval
- **Mandatory Office Days:** Tuesday and Thursday (all-hands days)

---

## Performance Review Cycle
- **Mid-Year Review:** July–August
- **Annual Review:** January–February
- **Rating Scale:** 1–5 (5 being exceptional)
- **Increment Effective Date:** April 1st
`,
  },
  {
    id: 'sample-5',
    title: 'Team Directory & Escalation Matrix',
    type: 'Reference',
    filename: 'team-directory-escalation.md',
    uploadedAt: '2024-02-05T10:00:00.000Z',
    preview: 'Quick reference for Jiraaf team contacts, escalation paths, and Slack channels for all departments.',
    content: `# Team Directory & Escalation Matrix

## Quick Reference Escalation Matrix

| Issue Type | First Contact | Team | Slack Channel | Escalation (If Unresolved 24h) |
|-----------|--------------|------|--------------|-------------------------------|
| Tech bugs / Platform issues | it-support@jiraaf.com | Engineering | #tech-bugs | CTO (cto@jiraaf.com) |
| Compliance / Regulatory | compliance@jiraaf.com | Compliance | #compliance | Chief Compliance Officer |
| Customer payment issues | payments@jiraaf.com | Operations | #payment-ops | Head of Operations |
| Relationship Manager support | rm-support@jiraaf.com | Sales/BD | #rm-support | Head of Sales |
| Product queries / Feature requests | product@jiraaf.com | Product | #product-feedback | CPO |
| Database access / Data requests | data@jiraaf.com | Engineering | #data-requests | CTO |
| KYC issues | kyc@jiraaf.com | Compliance/KYC | #kyc-support | KYC Lead |
| Legal queries / Contract review | legal@jiraaf.com | Legal | #legal-queries | General Counsel |
| Marketing / Brand | marketing@jiraaf.com | Marketing | #marketing | Head of Marketing |
| Finance / Invoices | finance@jiraaf.com | Finance | #finance-queries | CFO |
| HR / People | hr@jiraaf.com | HR | #hr-queries | CHRO |
| Investor relations | ir@jiraaf.com | IR | #investor-relations | CEO |

---

## Department Heads

| Department | Head | Email | Phone (Internal) |
|-----------|------|-------|-----------------|
| Technology | CTO | cto@jiraaf.com | Ext. 101 |
| Product | CPO | cpo@jiraaf.com | Ext. 102 |
| Compliance | CCO | compliance-head@jiraaf.com | Ext. 103 |
| Finance | CFO | cfo@jiraaf.com | Ext. 104 |
| Legal | General Counsel | legal-head@jiraaf.com | Ext. 105 |
| Sales & BD | Head of Sales | sales-head@jiraaf.com | Ext. 106 |
| Operations | Head of Operations | ops-head@jiraaf.com | Ext. 107 |
| HR & People | CHRO | hr-head@jiraaf.com | Ext. 108 |
| Marketing | Head of Marketing | mkt-head@jiraaf.com | Ext. 109 |

---

## Key Slack Channels

| Channel | Purpose |
|---------|---------|
| #general | Company-wide announcements |
| #engineering | Engineering team discussions |
| #product | Product updates and discussions |
| #tech-bugs | Reporting and tracking bugs |
| #compliance | Compliance discussions |
| #kyc-support | KYC team support |
| #payment-ops | Payment operations |
| #rm-support | RM team coordination |
| #hr-queries | HR questions (answered in 4h) |
| #new-joiners | New employee community |
| #it-help | IT support |
| #data-requests | Database and data access |
| #legal-queries | Legal team queries |
| #finance-queries | Finance and invoice queries |

---

## Process Owners

| Process | Owner | Contact |
|---------|-------|---------|
| NCD Onboarding | BD Lead | bd@jiraaf.com |
| Investor KYC | KYC Lead | kyc@jiraaf.com |
| Investment Operations | Ops Lead | operations@jiraaf.com |
| Platform Releases | Tech Lead | releases@jiraaf.com |
| Regulatory Filings | Compliance Lead | compliance@jiraaf.com |
| Customer Support | CS Lead | support@jiraaf.com |

---

## Emergency Contacts

For urgent issues outside business hours:
- **Tech Outage:** oncall-tech@jiraaf.com (monitored 24/7)
- **Compliance Emergency:** oncall-compliance@jiraaf.com
- **Customer Escalation:** oncall-support@jiraaf.com

**Business Hours:** Monday–Friday, 9:00 AM – 7:00 PM IST
`,
  },
]
