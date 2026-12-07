# AWS CLF-C02 Course — Build & Study Progress

> **Purpose of this file:** single source of truth and developer handoff. If the AI
> assistant loses context (token limit, new session), or a new developer takes over,
> read this file first and resume from **Next action**. Keep the same conventions,
> file layout and verification style so the project feels like one continuous build.
>
> **Current state (2026-11-23):** The course is complete. All 10 lesson modules,
> 40 flashcards, the printable cheat sheet and the 65-question timed mock exam are
> built and verified. The glossary has 299 terms.
> No external libraries or CDNs; everything must keep working from `file://`.
>
> This file is temporary project scaffolding, not course content. Delete it before
> publishing the course if you do not want the build notes to ship.

---

## 1. Project identity

| Item | Value |
|---|---|
| Project | Interactive AWS certification course (HTML, offline-capable) |
| Target exam | **AWS Certified Cloud Practitioner — CLF-C02** |
| Exam guide verified | v1.3, published **29 October 2026** (AWS docs) |
| Exam facts | 65 questions (50 scored + 15 unscored) · 90 minutes · pass **700/1000** · multiple choice + multiple response · no penalty for guessing |
| Domains | Cloud Concepts **24%** · Security & Compliance **30%** · Cloud Technology & Services **34%** · Billing, Pricing & Support **12%** |
| Location | `C:\Users\HP\AWS-CLF-C02-Course` |
| Language | Simple English |
| Audience | Beginner; needs plain explanations, analogies, glossary, exam traps |

## 2. Locked decisions (from user Q&A)

- Certification: **Cloud Practitioner CLF-C02** (not SAA).
- Delivery: **multi-page HTML site**, with **collapsible nav groups** (`AWS-01`, `AWS-02`, ...).
- Each group has a group nav link that expands to its lesson sections + quiz.
- Language: **Simple English**.
- Extras: practice quizzes per module, full 65-question mock exam, searchable glossary,
  flashcards, progress tracker, printable cheat sheet, free-tier hands-on labs.
- AWS-01 was already studied by the user, but we still include a **compact refresher**
  because it is 24% of the exam.

## 3. File tree & status

Legend: `[x]` built and verified · `[~]` partial/placeholder · `[ ]` not started.

```
AWS-CLF-C02-Course/
├── PROGRESS.md                     [x] this file (single source of truth / handoff)
├── index.html                      [x] dashboard
├── glossary.html                   [x] searchable glossary (all modules, 299 terms)
├── flashcards.html                 [x] 40 click-to-flip cards
├── cheatsheet.html                 [x] printable review sheet
├── mock-exam.html                  [x] 65-question timed exam (90 min)
├── assets/
│   ├── style.css                   [x] design system
│   └── app.js                      [x] nav, progress, quiz, glossary, flashcards, exam
└── modules/
    ├── aws-01/
    │   ├── index.html              [x] Cloud Computing Fundamentals
    │   └── quiz.html               [x] 15 questions
    ├── aws-02/
    │   ├── index.html              [x] Amazon EC2
    │   └── quiz.html               [x] 15 questions
    ├── aws-03/
    │   ├── index.html              [x] Virtual Private Cloud (VPC)
    │   └── quiz.html               [x] 15 questions
    ├── aws-04/
    │   ├── index.html              [x] Elastic Load Balancing & Auto Scaling
    │   └── quiz.html               [x] 15 questions
    ├── aws-05/
    │   ├── index.html              [x] Amazon S3 & Storage
    │   └── quiz.html               [x] 15 questions
    ├── aws-06/
    │   ├── index.html              [x] Database Fundamentals
    │   └── quiz.html               [x] 15 questions
    ├── aws-07/
    │   ├── index.html              [x] Security & Compliance
    │   └── quiz.html               [x] 15 questions
    ├── aws-08/
    │   ├── index.html              [x] Cloud Technology & Services
    │   └── quiz.html               [x] 15 questions
    ├── aws-09/
    │   ├── index.html              [x] Billing, Pricing & Support
    │   └── quiz.html               [x] 15 questions
    ├── aws-10/
    │   ├── index.html              [x] Further AWS Services
    │   └── quiz.html               [x] 15 questions
```

## 4. Navigation model

Sidebar groups (collapsible):

| Group | Title | Domain weight | Status |
|---|---|---|---|
| AWS-01 | Cloud Computing Fundamentals | Domain 1 · 24% | **ready** |
| AWS-02 | Amazon EC2 | Domain 3 · 34% | **ready** |
| AWS-03 | Virtual Private Cloud (VPC) | Domain 3 · 34% | **ready** |
| AWS-04 | Elastic Load Balancing & Auto Scaling | Domain 3 · 34% | **ready** |
| AWS-05 | Amazon S3 & Storage | Domain 3 · 34% | **ready** |
| AWS-06 | Database Fundamentals | Domain 3 · 34% | **ready** |
| AWS-07 | Security & Compliance | Domain 2 · 30% | **ready** |
| AWS-08 | Cloud Technology & Services | Domain 1 + 3 | **ready** |
| AWS-09 | Billing, Pricing & Support | Domain 4 · 12% | **ready** |
| AWS-10 | Further AWS Services | Cross-domain | **ready** |

Resources: Glossary · Flashcards · Cheat Sheet · Mock Exam — all **ready**.

## 5. Design conventions (keep consistent)

- Every page skeleton:
  ```html
  <body data-root="../../" data-page="aws-01" data-type="lesson">
    <aside class="sidebar" id="sidebar"></aside>
    <div class="overlay" id="overlay"></div>
    <main class="main"><div class="content"> ... </div></main>
    <script src="../../assets/app.js"></script>
  </body>
  ```
  Root pages use `data-root=""` and `assets/app.js`.
- `data-page` values: `home`, `aws-01`, `aws-01-quiz`, `glossary`, `flashcards`,
  `cheatsheet`, `mock-exam`.
- `data-type`: `lesson`, `quiz`, `page`.
- Navigation is generated by `app.js` from the `COURSE` data object (single place to edit).
- Glossary links: `<a class="term" href="../../glossary.html#term-id" data-def="short definition">Term</a>`.
- Quiz data lives in the quiz page:
  ```js
  window.QUIZ_DATA = {
    id: "aws-01",
    title: "AWS-01 Quiz",
    pass: 70,
    questions: [
      { q: "...", options: ["...", "..."], answer: [0], explain: "..." }
    ]
  };
  ```
  `answer` is an array; two or more indexes = multiple response.
- Progress key in localStorage: `awsCourseProgress` (object).
- Theme key: `awsCourseTheme` (`light` / `dark`).
- No external libraries, fonts, or CDNs. Must work offline from `file://`.

## 6. Build log

| Date | Session | Work done |
|---|---|---|
| 2026-11-22 | 1 | Created folders, `PROGRESS.md`, shared `style.css` + `app.js`, dashboard, AWS-01 lesson + quiz, initial glossary (37 terms). Verified with Chrome headless: sidebar nav, scroll spy, quiz scoring (15/15 = 100%), glossary search + letter filter, lesson completion, dashboard progress and quiz-score display. Added `?theme=light|dark` override for screenshots. |
| 2026-11-23 | 2 | Built **AWS-02 Amazon EC2**: 5-section lesson (`ec2-basics`, `instance-types`, `purchasing`, `ebs`, `exam-tips`) with an EC2 architecture SVG, 22 glossary tooltips, exam traps, recap checklist and free-tier lab; built a 15-question quiz (2 multiple-response, pass 70%). Registered AWS-02 as `ready` in `COURSE` with hrefs/anchors. Added 30 EC2 terms to the glossary (37 → **67**) and updated the static badge, letter nav (B, K, U) and footer. Fixed a real horizontal-overflow bug from glossary tooltips: tooltips now generate only on hover/focus and flip left near the right edge. Verified with Chrome CDP: quiz 15/15 = 100%, saved `{"aws-02":true,"aws-02-quiz":{"best":100,"last":100,"total":15}}`; glossary 67 items, search "snapshot" = 2, letter K = 1; dashboard 1 of 2 (fresh profile); no horizontal overflow at 1440px or 504px; tooltip flip and mobile layout screenshots checked. |
| 2026-11-23 | 3 | Built **AWS-03 Virtual Private Cloud (VPC)**: 5-section lesson (`vpc-basics`, `subnets-gateways`, `security-groups-nacls`, `connectivity`, `exam-tips`) with a two-AZ VPC SVG, 30 glossary tooltips, exam traps, recap checklist and free-tier lab; built a 15-question quiz (2 multiple-response, pass 70%). Registered AWS-03 as `ready` in `COURSE` with hrefs/anchors. Added 30 VPC terms to the glossary (67 → **97**) and updated the static badge, letter nav (G, N) and footer. Verified with Chrome CDP: quiz 15/15 = 100%, saved `{"aws-03":true,"aws-03-quiz":{"best":100,"last":100,"total":15}}`; glossary 97 items, search "subnet" = 13, letter N = 3; dashboard 1 of 3 (fresh profile); no horizontal overflow at 1440px or 504px; lesson, diagram, quiz, glossary and mobile screenshots checked. |
| 2026-11-23 | 4 | Built **AWS-04 Elastic Load Balancing & Auto Scaling**: 4-section lesson (`elastic-load-balancing`, `auto-scaling-groups`, `high-availability`, `exam-tips`) with an ALB + ASG two-AZ SVG, 20 glossary tooltips, exam traps, recap checklist and free-tier lab; built a 15-question quiz (2 multiple-response, pass 70%). Registered AWS-04 as `ready` in `COURSE` with hrefs/anchors. Added 26 ELB/ASG/DR terms to the glossary (97 → **123**) and updated the static badge and footer. Added alphabetical sorting to `initGlossary()` so appended terms display in A–Z order. Static verification: all local links and anchors resolve, no duplicate IDs, all quiz answer indexes valid. |
| 2026-11-23 | 5 | Built **AWS-05 Amazon S3 & Storage**: 5-section lesson (`s3-basics`, `storage-classes`, `security-encryption`, `other-storage`, `exam-tips`) with a block/file/object storage SVG, 20 glossary tooltips, exam traps, recap checklist and free-tier lab; built a 15-question quiz (2 multiple-response, pass 70%). Registered AWS-05 as `ready` in `COURSE` with hrefs/anchors. Added 29 S3/storage/encryption terms to the glossary (123 → **152**) and updated the static badge and footer. Static verification passed: 12 HTML files checked, all links/anchors resolve, no duplicate IDs, quiz structure valid. |
| 2026-11-23 | 6 | Built **AWS-06 Database Fundamentals**: 5-section lesson (`database-basics`, `rds-aurora`, `dynamodb`, `other-databases`, `exam-tips`) with a database-selection SVG, glossary tooltips, exam traps, recap checklist and free-tier lab; built a 15-question quiz (2 multiple-response, pass 70%). Registered AWS-06 as `ready` in `COURSE` with hrefs/anchors. Added 28 database terms to the glossary (152 → **180**) and updated the static badge and footer. Static verification passed: 14 HTML files checked, all links/anchors resolve, no duplicate IDs, quiz structure valid. |
| 2026-11-23 | 7 | Built **AWS-07 Security & Compliance**: 5-section lesson (`shared-responsibility`, `iam`, `security-services`, `compliance`, `exam-tips`) with a shared-responsibility SVG, glossary tooltips, exam traps, recap checklist and free-tier lab; built a 15-question quiz (2 multiple-response, pass 70%). Registered AWS-07 as `ready` in `COURSE` with hrefs/anchors. Added 33 IAM/security/compliance terms to the glossary (180 → **213**) and updated the static badge and footer. Static verification passed: 16 HTML files checked, all links/anchors resolve, no duplicate IDs, quiz structure valid. |
| 2026-11-23 | 8 | Built **AWS-08 Cloud Technology & Services**: 5-section lesson (`compute-serverless`, `networking-cdn`, `management-monitoring`, `ai-ml-analytics`, `exam-tips`) with a serverless + analytics SVG, glossary tooltips, exam traps, recap checklist and free-tier lab; built a 15-question quiz (2 multiple-response, pass 70%). Registered AWS-08 as `ready` in `COURSE` with hrefs/anchors. Added 34 serverless, networking, management, AI/ML and analytics terms to the glossary (213 → **247**) and updated the static badge and footer. Static verification passed: 18 HTML files checked, all links/anchors resolve, no duplicate IDs, quiz structure valid. |
| 2026-11-23 | 9 | Built **AWS-09 Billing, Pricing & Support**: 5-section lesson (`pricing-models`, `cost-tools`, `organizations-billing`, `support-plans`, `exam-tips`) with a support-plan ladder SVG, glossary tooltips, exam traps, recap checklist and free-tier lab; built a 15-question quiz (2 multiple-response, pass 70%). Registered AWS-09 as `ready` in `COURSE` with hrefs/anchors. Added 23 pricing, cost, Organizations and support terms to the glossary (247 → **270**) and updated the static badge and footer. Static verification passed: 20 HTML files checked, all links/anchors resolve, no duplicate IDs, quiz structure valid. |
| 2026-11-23 | 10 | Built **AWS-10 Further AWS Services**: 5-section lesson (`migration-transfer`, `developer-tools`, `end-user-iot`, `sustainability`, `exam-tips`) with a migration-path SVG, glossary tooltips, exam traps, recap checklist and free-tier lab; built a 15-question quiz (2 multiple-response, pass 70%). Registered AWS-10 as `ready` in `COURSE` with hrefs/anchors. Added 29 migration, developer, end-user, IoT and sustainability terms to the glossary (270 → **299**) and updated the static badge and footer. Static verification passed: 22 HTML files checked, all links/anchors resolve, no duplicate IDs, quiz structure valid. All 10 lesson modules are now complete. |
| 2026-11-23 | 11 | Built the three study tools. **Flashcards**: 40 high-yield cards generated from glossary terms with click/Enter flip. **Cheat sheet**: printable 13-table review page covering domains, infrastructure, compute, storage, databases, networking, security, management, AI/ML, migration, pricing/support and exam traps. **Mock exam**: 65 questions (15 Cloud Concepts, 20 Security, 22 Technology, 8 Billing), 90-minute timer, 70% pass, auto-submit, explanations and score persistence. Registered all three as `ready` in `COURSE`. Static verification passed: 25 HTML files, 299 terms, all links/anchors resolve, no duplicate IDs, quiz structures valid. Chrome CDP QA passed: 40 flashcards flip by click and keyboard; 13 cheat-sheet tables + print button; 65 mock questions with 90:00 timer, 65/65 answered, result and localStorage save; timer auto-submits at 0:00; print media hides the sidebar; no horizontal overflow on desktop or 504px mobile. |
| 2026-11-23 | 12 | Full QA sweep across all **25 HTML pages** at 1440×950 and 504×932. Every page has a title, sidebar and `h1`; no console errors; zero horizontal overflow on every page in both modes. Dashboard shows 10 groups, 0 "soon" cards and 3 tool links. Glossary shows 299 terms and 22 letter filters. Re-ran static verifier: 25 files, 299 terms, all links/anchors resolve, no duplicate IDs, all quiz structures valid. **Project complete.** |

## 7. Glossary index (terms currently in glossary.html)

**AWS-01 set (37):** Availability Zone, AWS Cloud Adoption Framework (CAF), CapEx,
Cloud computing, Community cloud, Data center, Edge location, Elasticity, FaaS,
Fault tolerance, High availability, Hybrid cloud, IaaS, Latency, Local Zone,
Multi-cloud, OpEx, Outposts, PaaS, Private cloud, Public cloud, Region, SaaS,
Scalability, Serverless, SLA, TCO, Vertical scaling, Horizontal scaling,
Well-Architected Framework, Wavelength, Sustainability, Operational excellence,
Reliability, Performance efficiency, Cost optimization, Security pillar.

**AWS-02 set (30):** Amazon EC2, AMI, Block storage, BYOL, Capacity Reservation,
Dedicated Host, EBS, EFS, Elastic IP, File storage, Free Tier, FSx, Hibernation,
Instance, Instance metadata, Instance store, Instance type, Key pair, Object storage,
On-Demand Instance, Placement group, Reserved Instance, Right-sizing, Savings Plans,
Security group, Session Manager, Snapshot, Spot Instance, Tenancy, User data.

**AWS-03 set (30):** VPC, Default VPC, Subnet, Public subnet, Private subnet, CIDR block,
Route table, Internet gateway, NAT gateway, NAT instance, Egress-only internet gateway,
VPC endpoint, Gateway endpoint, Interface endpoint, PrivateLink, Bastion host,
Network ACL, Stateful, Stateless, Ephemeral ports, VPC peering, Transit Gateway,
Site-to-Site VPN, Direct Connect, Customer gateway, Virtual private gateway,
Client VPN, VPC sharing, Elastic network interface, VPC flow logs.

**AWS-04 set (26):** Active-active, Application Load Balancer, Auto Scaling group,
Blue/green deployment, Cooldown, Cross-zone load balancing, Decoupling, Disaster
recovery, Elastic Load Balancing, Gateway Load Balancer, Health check, Launch template,
Lifecycle hook, Listener, Multi-AZ, Network Load Balancer, Pilot light, RPO, RTO,
Scaling policy, SSL offloading, Sticky session, Target group, Target tracking,
Warm pool, Warm standby.

**AWS-05 set (29):** Amazon S3, Bucket, Object, Object key, Multipart upload, Durability,
Versioning, S3 Standard, S3 Intelligent-Tiering, S3 Standard-IA, S3 One Zone-IA,
S3 Glacier Instant Retrieval, S3 Glacier Flexible Retrieval, S3 Glacier Deep Archive,
Lifecycle policy, Replication, Bucket policy, Block Public Access, Presigned URL,
SSE-S3, SSE-KMS, SSE-C, Client-side encryption, Object Lock, MFA Delete, AWS Snowball,
AWS Storage Gateway, AWS DataSync, AWS Backup.

**AWS-06 set (28):** Relational database, NoSQL, OLTP, OLAP, Amazon RDS, Amazon Aurora,
RDS Multi-AZ, Read replica, Automated backup, DB snapshot, Aurora Serverless,
Amazon DynamoDB, Partition key, DAX, DynamoDB global tables, DynamoDB Streams,
Amazon Redshift, Amazon ElastiCache, Amazon DocumentDB, Amazon Neptune,
Amazon Keyspaces, Amazon QLDB, Amazon Timestream, Amazon OpenSearch, AWS DMS,
Schema Conversion Tool, Data warehouse, In-memory cache.

**AWS-07 set (33):** Shared responsibility model, AWS IAM, IAM user, IAM group, IAM role,
IAM policy, Least privilege, Root user, MFA, AWS STS, IAM Identity Center,
Permission boundary, AWS CloudTrail, Amazon CloudWatch, Amazon GuardDuty,
Amazon Inspector, Amazon Macie, AWS Security Hub, AWS Shield, AWS WAF, AWS KMS,
AWS Secrets Manager, AWS Certificate Manager, Amazon Cognito, AWS Artifact, AWS Config,
AWS Trusted Advisor, IAM Access Analyzer, AWS Organizations, SCP, Compliance, DDoS,
Vulnerability.

**AWS-08 set (34):** AWS Lambda, Amazon ECS, Amazon EKS, AWS Fargate, Amazon ECR,
AWS Elastic Beanstalk, Amazon API Gateway, AWS Step Functions, Amazon EventBridge,
Amazon SQS, Amazon SNS, Amazon Route 53, Amazon CloudFront, AWS Global Accelerator,
AWS Systems Manager, AWS CloudFormation, AWS X-Ray, AWS Health Dashboard,
AWS Control Tower, Amazon SageMaker, Amazon Bedrock, Amazon Rekognition, Amazon Polly,
Amazon Transcribe, Amazon Comprehend, Amazon Lex, Amazon Athena, AWS Glue, Amazon EMR,
Amazon Kinesis, Amazon QuickSight, AWS Lake Formation, Data lake, ETL.

**AWS-09 set (23):** Pay-as-you-go, AWS Cost Explorer, AWS Budgets, Cost and Usage
Report, Cost allocation tags, AWS Pricing Calculator, AWS Compute Optimizer,
Cost Anomaly Detection, Organizational unit, Consolidated billing, Management account,
Member account, AWS Support plan, Basic support, Developer support, Business support,
Enterprise On-Ramp support, Enterprise support, Technical Account Manager,
Support Concierge, Service quota, Volume discounts, Data transfer.

**AWS-10 set (29):** AWS Migration Hub, AWS Application Migration Service,
AWS Transfer Family, Rehost, Replatform, Refactor, Retire, AWS CodeCommit,
AWS CodeBuild, AWS CodeDeploy, AWS CodePipeline, AWS CodeArtifact, AWS Cloud9,
AWS Amplify, AWS AppSync, Amazon WorkSpaces, Amazon AppStream 2.0, Amazon Connect,
Amazon Pinpoint, Amazon SES, AWS IoT Core, AWS IoT Greengrass, AWS IoT Analytics,
AWS IoT Device Defender, Amazon Managed Blockchain, Amazon GameLift,
Customer Carbon Footprint Tool, Sustainability pillar, AWS Graviton.

Total: **299 terms**. Add new terms as each module is written; update this list, the
static badge in `glossary.html`, and the letter nav if a new first letter appears.
Glossary IDs must match `href="../../glossary.html#term-id"` links in lessons.

Dashboard features already live: overall progress, per-group progress, "continue where
you left off", quiz-score list, and a "Quiz N%" badge on completed group cards.

## 8. Quiz bank status

| Quiz | Questions | Pass mark | Status |
|---|---|---|---|
| AWS-01 | 15 | 70% | built |
| AWS-02 | 15 (2 multi-response) | 70% | built |
| AWS-03 | 15 (2 multi-response) | 70% | built |
| AWS-04 | 15 (2 multi-response) | 70% | built |
| AWS-05 | 15 (2 multi-response) | 70% | built |
| AWS-06 | 15 (2 multi-response) | 70% | built |
| AWS-07 | 15 (2 multi-response) | 70% | built |
| AWS-08 | 15 (2 multi-response) | 70% | built |
| AWS-09 | 15 (2 multi-response) | 70% | built |
| AWS-10 | 15 (2 multi-response) | 70% | built |
| Mock exam | 65 (7 multi-response) | 70% | built |

## 9. Next action

No required build work remains. The course is complete and verified.

Optional polish before publishing:
1. Take final screenshots of the dashboard, one lesson, the glossary, flashcards,
   the cheat sheet and the mock exam for the project preview.
2. Run a spell-check pass over lesson prose and quiz explanations.
3. If you add questions, keep the mock exam at 65 questions and the module quizzes at
   15 questions with 2 multiple-response questions.
4. Delete this `PROGRESS.md` before publishing if you do not want build notes to ship.

If anything is edited later, rerun:
- `node --check assets/app.js`
- `node "C:\Users\HP\AppData\Local\Temp\opencode\verify-course.js"`
- the Chrome CDP QA sweep (desktop 1440px + mobile 504px, no overflow, no console errors).

## 10. How to resume after context loss

1. Read this file top to bottom, especially the current-state line and **Next action**.
2. Read the `const COURSE = ...` block in `assets/app.js` to see the live nav/status.
3. Check section 3 (file tree) and section 9 (next action).
4. Continue from **Next action**; update sections 3, 6, 7, 8, 9 after each session.
5. Keep the same approach described in section 11.

## 11. Handoff contract (read before editing)

### Goal and non-negotiables
- Help a beginner pass **AWS Certified Cloud Practitioner CLF-C02**.
- Multi-page HTML, **offline from `file://`**, no external libraries, fonts or CDNs.
- Simple English; every lesson needs plain explanations, exam traps, a recap, a
  free-tier lab and a 15-question quiz.
- Single sources of truth: `COURSE` in `assets/app.js` for navigation; `glossary.html`
  for terms; `PROGRESS.md` for status. Do not duplicate nav in HTML pages.
- Keep existing IDs, routes and localStorage keys stable. Add new pages/terms; do not
  rename old ones.

### Adding the next module (repeatable recipe)
1. Copy the `modules/aws-02/index.html` skeleton and `quiz.html` as templates.
2. Use the exact `data-page` value from `COURSE` (for example `aws-03`,
   `aws-03-quiz`) and the same 5 section IDs registered in `COURSE`.
3. Build the lesson: definition, tables, one SVG diagram, glossary tooltips,
   exam traps, recap checklist and a free-tier lab.
4. Build 15 quiz questions in `window.QUIZ_DATA`; use 2 multiple-response questions.
5. In `COURSE`, add `href` + `anchor` to every item and set `status: "ready"`.
6. Add glossary terms, update the static badge, letter nav and PROGRESS section 7.
7. Update PROGRESS sections 3, 4, 6, 8 and 9.

### Verification checklist (do not skip)
- `node --check assets/app.js`
- Resolve every `glossary.html#id` link and every `COURSE` anchor with a script.
- Chrome headless CDP with a **fresh profile**:
  - lesson title, 5 sections, sidebar active link, mark-complete localStorage;
  - quiz all correct = 100%, 15 correct / 0 wrong, saved best score;
  - glossary total, search result count, one letter filter;
  - dashboard lesson count and quiz-score text;
  - no horizontal overflow at **1440px** and **504px**; tooltip flip near right edge.
- Screenshot desktop, mobile, quiz result and any new diagram; inspect them visually.
- Chrome: `C:\Program Files\Google\Chrome\Application\chrome.exe`.
- Temp CDP scripts live in `C:\Users\HP\AppData\Local\Temp\opencode` and are **not**
  part of the project. Reuse `aws02-test.js` / `verify-aws02-fix.js` as patterns.
- Kill test Chrome with:
  `Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like "*chrome-aws0*" } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }`

### Known gotchas
- **Tooltip overflow fix:** `.term::after` must keep `content: none` by default and
  `content: attr(data-def)` only on hover/focus; `initTermTooltips()` adds `.tip-left`
  near the right edge. Reverting this brings back horizontal page overflow.
- Chrome headless has a minimum window width of about 500px. Use **504px** for mobile.
- Smooth scrolling is enabled. Wait **~2.5s** before asserting scroll-spy state; 900ms
  can still show the previous section.
- PowerShell may render `·` as `��`; the files are UTF-8 and correct.
- localStorage is per browser profile. A fresh test profile starts at 0 progress.
- Quiz `id`, `data-page`, nav `page` and the `COURSE` entry must all match.
- Keep code comments out unless the user asks; match the existing style.

### Current verified state (2026-11-23)
- All 10 lesson modules: lessons + 15-question quizzes built and verified.
- Flashcards: **40** click/keyboard flip cards.
- Cheat sheet: **13** printable review tables.
- Mock exam: **65** questions, **90-minute** timer, 70% pass, auto-submit, score saved.
- Glossary: **299** terms, searchable, A–Z filter, exam notes, alphabetically sorted on load.
- Dashboard: 10 groups, 0 "soon" cards, overall progress, quiz scores, tool links.
- Full sweep: **25 HTML pages**, zero horizontal overflow at 1440px and 504px,
  no console errors, all local links/anchors resolve, no duplicate IDs.
- Project is complete; `PROGRESS.md` is the only temporary scaffolding file.
