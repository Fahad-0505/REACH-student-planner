# REACH Student Planner — Fiona's handover guide

**Staff handover updated 2 December 2026**  
**Existing link:** https://reach-student-planner-final-v4.onrender.com

## How to use it
There is no coding required. Share the existing website link with approved pilot users. The student controls their plan, tasks, estimated workload, confidence ratings and rewards. The coach receives an email only if the student chooses to send one. [Student quick-start guide](CLIENT_GUIDE.md).

## Try the live update

Open Settings and choose **Manage units & outlines**. Upload a sample unit outline and review the assessment rows against the outline. Check the title, due date and weight before confirming. To correct an existing percentage or change how the workload is divided, open **Assignments → Edit plan & timing**, make the changes and save. Use invented assessment details for staff demonstrations.

The 2 December release filtered incidental examples and total rows in the tested outline and retained an edited decimal weight after reload. The automated browser suite also exercised brief feedback, workload editing, confidence check-ins and claiming a reward.

## What changed in v1.1
- Direct Edit plan & timing on every assignment card, including existing plans.
- Add, remove, rename and reorder tasks; adjust minutes and dates; keep completion history and earned points.
- Total and remaining study estimates update in the editor.
- Public-shell-only offline caching; old app caches are removed on upgrade.
- Cloud sync will not write before account data is loaded; owner checks and version-conditional writes protect against silent concurrent overwrites.

## Release gates — do not invite the wider client base until verified
- [x] The assignment fix passed GitHub browser acceptance and smoke tests. Render deployed merged application revision `4b7a042`. The live HTML, application scripts, service worker and manifest matched the tested files.
- [ ] Confirm database access and RLS policies on the live project.
- [ ] Production custom SMTP was disabled on 2 December. Configure and verify a REACH-authorised sender. Supabase default email delivery is restricted to project-team addresses; it is not suitable for ordinary clients.
- [ ] Register a genuine non-team test user, confirm email, sign in on two devices, verify profile, edited tasks, extracted brief text and rewards sync, exercise conflict handling, password recovery, account switching and deletion. Use only synthetic data.
- [ ] Physically test iPhone and Android installation and mobile email draft.
- [ ] REACH approves privacy notice, data retention, support responsibilities and arrangements for underage users.
- [ ] A REACH-authorised administrator has independent access to the hosting, database and existing source repository; do not share personal passwords. A separate GitHub repository is not required.

## Behind the scenes
- GitHub stores the source; Render hosts the web app; Supabase manages accounts and planner storage.
- Supabase's free plan can pause after low activity; its leaked-password check requires an eligible paid plan. An upgrade and any email provider costs require REACH approval.
- Render automatic deployment has previously failed despite being enabled. The documented manual deploy procedure is the fallback after tests pass.
- Do not distribute the alternate Render integration-test URL.
- Account data is not a coach dashboard or medical record. The app does not generate academic submissions or monitor wellbeing emergencies.

## If a client has trouble
Ask them to open Settings → System status and copy the diagnostic summary. It excludes names, emails and assignment text. Do not ask for passwords or private assessment files. If the web app opens but accounts fail, a REACH administrator should check Supabase project status and authentication/email settings. If the problem is with app hosting, check the existing Render service dashboard.

## Technical references
See README.md, SECURITY.md, PRODUCTION_HANDOVER.md and RELEASE_CHECKLIST.md. Keep a copy of the tested release and the platform access details in REACH's authorised business password manager (not in email or the public GitHub repository).
