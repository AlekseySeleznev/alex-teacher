# Privacy, data storage and child-appropriate design for a grade 2 class points system

Context for the reader: a Thai grade 2 ESL teacher (3 classes x 33 seven-year-olds, seat numbers 1-33) runs buildless HTML/JS apps from one laptop on a projector. Data sits in browser localStorage; the code is on a public GitHub Pages site. Research date: 2026-11-30. **This is not legal advice.** Most legal points below come from law-firm summaries and unofficial translations, so the uncertainty is flagged throughout.

---

## A1. What does Thailand's PDPA require for children's data, and does it cover a teacher's own points tool?

### Takeaway
The PDPA (fully in force since 1 June 2022) treats anyone under 20 as a minor. Where **consent** is the lawful basis, a child aged 10 or under needs consent from the holder of parental responsibility. Consent is only one of several bases, though, and education or public-task processing can rely on others. I found no PDPC or Ministry of Education guidance aimed specifically at schools or edtech. A teacher keeping seat-number points on a school laptop is most plausibly acting for the school as data controller. The lowest-risk design keeps data minimal (seat numbers only, no names or photos), keeps it local and leaves out sensitive categories.

### Cited Findings
- Commencement: the provisions on collection, use, disclosure and data-subject rights took effect on **1 June 2022**. The PDPC office provisions took effect on 28 May 2019. — [Linklaters, Data Protected: Thailand (updated June 2026)](https://www.linklaters.com/en/insights/data-protected/data-protected---thailand)
- Minors: **age 10 or under**, consent must come from the legal guardian. **Ages 10-20**, both the minor and the guardian must consent, unless the minor may do the act alone under the Civil and Commercial Code. — [Linklaters](https://www.linklaters.com/en/insights/data-protected/data-protected---thailand); [Tilleke & Gibbins, PDPA consent and notification guidelines](https://www.tilleke.com/insights/thailand-issues-guidelines-on-pdpa-consent-and-notification-requirements)
- The Section 20 text refers to the "holder of parental responsibility" (not "guardian"). Commentary says Section 20 also covers withdrawing consent, notices, exercising data-subject rights and complaints for minors. — [Unofficial English translation, Section 20, pdpathailand.com](https://pdpathailand.com/pdpa/content_eng/article20_eng.php); search-result summary of commentary, primary not verified
- Lawful bases other than consent: contract, vital interests, public-interest task, legitimate interests, legal obligation, and historical/statistical research. — [Linklaters](https://www.linklaters.com/en/insights/data-protected/data-protected---thailand)
- A law-firm summary says consent is needed "unless the processing activity can rely on other lawful bases, such as when the personal information is for educational, research purposes". — search summary of Tilleke & Gibbins ([Tilleke, lawful basis and sensitive data](https://www.tilleke.com/insights/thailand-operationalising-pdpa-lawful-basis-sensitive-personal-data-and-data-processing-safeguards/)); exact wording not verified on the page
- Sensitive data (stricter rules): race, ethnic origin, political opinions, religious or philosophical beliefs, sexual orientation, criminal records, **health, disability**, trade union membership, genetic and biometric data. — [Linklaters](https://www.linklaters.com/en/insights/data-protected/data-protected---thailand)
- The PDPA applies to personal data in any form, both manual and electronic records. — [Linklaters](https://www.linklaters.com/en/insights/data-protected/data-protected---thailand)
- Penalties: administrative fines up to THB 5 million; criminal fines up to THB 1 million and/or up to 1 year in prison; punitive damages up to 2x actual damages. As of 1 Aug 2025 the PDPC had reported 6 cases and 9 orders, with fines totalling over THB 21.5 million. — [Linklaters](https://www.linklaters.com/en/insights/data-protected/data-protected---thailand)
- Schools: a 2026 Thai academic study says the PDPA is a general law and that schools struggle because they lack trained DPOs. It also notes that schools hold large volumes of general and sensitive student data. **No school-specific PDPC guideline was found.** — [Mahayana/TCI journal article (2026)](https://so09.tci-thaijo.org/index.php/nsc/article/download/7946/5313/48940); [MFU journal 2026](https://mfuir.mfu.ac.th/jspui/bitstream/123456789/1803/1/2026-v09-no2-p.149-180.pdf)
- PDPC guidance activity in 2026: a public hearing on draft practical guidelines on 1-2 April 2026, and draft DPO guidance presented on 7 July 2026. The PDPC has already issued consent and notice guidelines. — [Tilleke & Gibbins, public consultation](https://www.tilleke.com/insights/thailand-opens-public-consultation-on-new-pdpa-guidelines/12/); [Tilleke, DPO draft guidance](https://www.tilleke.com/insights/thailands-new-draft-guidance-on-data-protection-officers/4/)
- Example of a Thai school's own PDPA notice (shows schools publish privacy notices to parents). — [TCIS PDPA page](https://old.tcis.ac.th/pdpa)

### Inferences
- A teacher using a classroom tool on the job is most likely processing data **on behalf of the school**, so the school is the controller. A personal-use exemption is unlikely to apply to professional teaching activity. (Linklaters does not discuss the Section 4 exemptions, so this is inference.)
- Points for in-class participation are arguably part of the school's educational function (public-task or legitimate-interest basis). That would mean the app need not rely on parental consent, but the school's privacy notice to parents should cover it. The teacher should check with school administration.
- Design choices that reduce PDPA exposure:
  - identify students by **seat number only** and keep the name-to-number mapping on paper or in a school system, not in the app;
  - record no health, disability, religion, behaviour incidents or photos;
  - store data only locally;
  - set a retention period (for example, wipe at the end of the school year);
  - provide easy export and delete.
- Seat numbers combined with the class name are still **personal data** (indirectly identifiable) for anyone with the class list. Pseudonymisation lowers risk but does not remove PDPA applicability. (This is a standard data-protection principle; no Thai-specific source was found in this session.)
- A **public display** of individual rankings by seat number in front of classmates means classmates can identify each other. That is a disclosure, and also a wellbeing concern (see A3).

### Gaps
- The official Thai Royal Gazette text and the exact Section 4 exemptions (e.g., personal/household activity) were not verified in this session. The Baker McKenzie handbook page returned HTTP 403.
- No Thai Ministry of Education (OBEC) circular on edtech or student-data handling was found. Searches in Thai were not run.
- It is unclear whether recording classroom "behaviour" points could count as sensitive data. Probably not, unless it includes health or disability, but no source addressed this.

---

## A2. What do international norms (GDPR, UK Children's Code, COPPA/FERPA) add for a teacher's local tool?

### Takeaway
None of these laws directly governs a Thai teacher's offline tool. They are still useful benchmarks. The UK Children's Code explicitly excludes schools themselves but covers edtech providers, and its standards bar data use that harms wellbeing and nudges that exploit children. US COPPA lets schools, not individual teachers, consent on parents' behalf, and only for educational purposes. Common thread: minimise data, no secondary/commercial use, the school decides.

### Cited Findings
- UK ICO: schools are not "information society services", so the Children's Code does not apply to schools themselves. Edtech services used in or by schools can be in scope. Guidance updated in 2023. — [ICO Children's code guidance and resources](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/); [IAPP: ICO updates Children's Code guidance on edtech](https://iapp.org/news/a/ico-updates-childrens-code-guidance-on-edtech)
- ICO "Edtech examined" (June 2026): audits of UK primary and secondary edtech found many providers could not show their processing was lawful or authorised by schools. The ICO is discussing a possible dedicated edtech code. — [ICO statement, June 2026](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/06/ico-statement-on-edtech-examined-report/); [Key findings PDF](https://ico.org.uk/media2/13yfm55z/edtech-examined-key-findings-from-our-audits.pdf); [Schools Week](https://schoolsweek.co.uk/ed-tech-companies-used-pupil-data-without-telling-schools-ico/)
- Children's Code Standard 5 (detrimental use of data): don't use children's data in ways shown to harm their wellbeing. — [ICO code standards](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/code-standards/)
- Standard 13 (nudge techniques): no nudges that push children toward weaker privacy; pro-wellbeing nudges (e.g., breaks) are encouraged. Press coverage of the draft named **likes and streaks as reward loops** of concern. Whether that wording survived into the final code was not confirmed. — [ICO Standard 13](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/13-nudge-techniques/); [IAPP on the draft](https://iapp.org/news/a/ico-bans-use-of-nudge-techniques-in-new-draft-guidelines/)
- ICO 2023 game-design guidance: build in breaks and checkpoints that help children disengage, and avoid nudges toward poor privacy choices. — [ICO news, Feb 2023](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2023/02/new-guidance-to-industry-issued-for-game-developers-on-protecting-children)
- US COPPA: operators may rely on **school** authorisation in place of parental consent, but only for the educational context, with no other commercial use. FTC best practice favours the school or district deciding over individual teachers. A 2025 Federal Register notice says the FTC did **not** codify a school-authorisation exception. — [Taft Law on FTC COPPA guidance](https://www.taftlaw.com/news-events/law-bulletins/simplifying-classroom-consent-the-ftcs-guidance-on-coppa-in-schools/); [Federal Register 2025-05904](https://public-inspection.federalregister.gov/2025-05904.pdf)
- FERPA: gives parents rights over "education records" and requires written consent before sharing PII unless an exception applies. — [FTC student privacy and ed tech workshop materials](https://www.ftc.gov/system/files/documents/public_events/1255643/student_privacy_and_ed_tech_all.pdf)

### Inferences
- Because a local, offline, self-written tool has no vendor and no third-party flows, most of the edtech problems regulators find (lawfulness of vendor processing, secondary commercial use, tracking) **do not arise**. The main residual risks are:
  - wellbeing harm from public comparison;
  - accidental disclosure, such as committing data to the public repo or leaving a projected leaderboard on screen;
  - data loss.
- The FERPA "sole possession" exclusion would usually exempt US teachers' private memory-aid notes. That carries no weight in Thailand and was not verified here.

### Gaps
- GDPR Article 8 (age of digital consent 13-16) applies to information society services offered directly to children on a consent basis. It is not relevant to a teacher-operated tool, and was not re-verified this session.
- The final text of the Children's Code Standard 13 on streaks and reward loops was not confirmed.
- The FERPA "sole possession records" definition (34 CFR 99.3) was not fetched.

---

## A3. What are the main criticisms of ClassDojo-style behaviour points and public displays?

### Takeaway
Critics argue that point systems like ClassDojo turn classroom behaviour into data ("datafication"), normalise surveillance and create a performative culture. They also say these systems place responsibility for behaviour on the individual child. Public display of individual points is a recurring concern. Data concerns centre on consent, retention, change of ownership and monetisation. A local tool avoids the vendor problems but not the pedagogical ones.

### Cited Findings
- Manolev, Sullivan & Slee (2019), "The datafication of discipline: ClassDojo, surveillance and a performative classroom culture", *Learning, Media and Technology* 44(1): 36-51. ClassDojo "intensifies and normalises" surveillance and creates a culture of performativity. Its psychological framing places responsibility entirely on the student and ignores structural factors. — [Taylor & Francis DOI 10.1080/17439884.2018.1558237](https://informahealthcare.com/doi/full/10.1080/17439884.2018.1558237); [author PDF via Newswise](https://www.newswise.com/pdf_docs/154813933556964_ClassDojo%20surveillance%20and%20a%20performative%20classroom%20culture.pdf)
- UniSA press coverage quoted Manolev: the app conditions students to accept "being watched". The authors cite reduced risk-taking, creativity and trust, and increased anxiety, as effects of high surveillance. — [Phys.org / UniSA, Jan 2019](https://phys.org/news/2019-01-surveillance-schools-beneath-friendly-exterior.pdf)
- Follow-up: Manolev, Sullivan & Tippett, AARE 2024 paper on ClassDojo as an "architecture of pervasive disciplinary surveillance". UniSA 2025 release "Experts call for rethink on school technology". — [AARE blog](https://www.aare.edu.au/blog/?p=3712); [UniSA 2025](https://unisa.edu.au/media-centre/Releases/2025/classrooms-under-surveillance)
- Williamson & Rutherford (LSE blog, 4 Jan 2017), "ClassDojo poses data protection concerns for parents". Concerns raised:
  - schools not getting informed parental consent;
  - sensitive behavioural data;
  - data passing to a new owner if the company is sold;
  - teachers turned into data collectors, and children coming to see themselves through their points;
  - monetisation via premium features. — [LSE Parenting for a Digital Future blog](https://blogs.lse.ac.uk/parenting4digitalfuture/2017/01/04/classdojo-poses-data-protection-concerns-for-parents); [LSE Research Online](https://researchonline.lse.ac.uk/id/eprint/76141)
- Natasha Singer, *New York Times*, 17 Nov 2014. Reported that ClassDojo did not seek explicit parental consent for teachers to log detailed conduct data, and raised fairness and privacy issues. ClassDojo published "What the New York Times got wrong" and announced it would keep student behaviour records for only one year. (The "deep-data" phrasing in the brief was not confirmed; the original article was not fetched.) — [EdSurge, 18 Nov 2014](https://edsurge.com/news/2014-11-18-class-dojo-decides-to-dump-old-data); [Marketplace, 19 Nov 2014](https://marketplace.org/2014/11/19/classdojo-learns-lesson-protecting-student-data); [Slashdot summary of NYT](https://yro.slashdot.org/story/14/11/18/2120256/nyt-privacy-concerns-for-classdojo-other-tracking-apps-for-schoolchildren)
- Digital Futures Commission (Livingstone, Pothong and others, 2022-23): Google Classroom and ClassDojo had problems with data governance and compliance in UK schools. — [LSE: Problems with data governance in UK schools](https://researchonline.lse.ac.uk/id/eprint/119736); [LSE: digital classrooms flout data protection law](https://researchonline.lse.ac.uk/id/eprint/119525)
- A *Conversation*-type piece questions whether ClassDojo makes classrooms "overly competitive". — [inkl / The Conversation](https://www.inkl.com/news/classdojo-do-we-really-need-an-app-that-could-make-classrooms-overly-competitive)

### Inferences
- Design implications for this project:
  - Award points for **learning actions** (speaking, answering, pair dialogue), not for "behaviour". Never deduct points.
  - Emphasise the **class-collective** goal (shared city/boss) over individual rankings.
  - Never project a ranked leaderboard of seat numbers.
  - Show individual progress privately or briefly, for example one child's sticker page when they are called up, or a non-ranked grid where every number has visible progress.
  - Keep a short retention period.
- The criticism of "psychologising" behaviour suggests that a class-wide shared goal fits the critique better than individual competition.

### Gaps
- No empirical studies were found in this session that compare public vs private point display outcomes for 7-year-olds specifically. The critiques are mostly theoretical or qualitative.

---

## A4. How reliable is localStorage, and what backup patterns fit a buildless offline web app?

### Takeaway
Browsers rarely evict data on their own, but localStorage is "best-effort" storage. Data is lost silently if the user clears site data, uses a private window, switches browser or profile, or opens the app from a different origin. The `file://` origin is the biggest trap: modern Firefox and Safari give each file its own origin, and Chrome has made file URLs unique too. Data saved when opening `index.html` by double-click is therefore **not** the same as data saved on `localhost` or on the GitHub Pages site. The robust pattern:
- one fixed origin;
- an explicit "Download backup (.json)" button using `<a download>`, which works in every browser;
- "Restore from file" using `<input type=file>`;
- `navigator.storage.persist()`;
- optionally Chrome's File System Access API as an enhancement.

### Cited Findings
- Best-effort data persists while the origin is under quota, the device has space, and the user doesn't delete it. Under storage pressure the browser can clear it **without warning**. Persistent buckets (via `navigator.storage.persist()`) are cleared last and the user is notified. MDN says eviction is "very rarely" done in practice. Quotas apply per origin. Chromium allows up to 60% of disk. — [MDN: Storage quotas and eviction criteria](https://developer.mozilla.org/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)
- `file://` origins:
  - Firefox has given each file URL a unique origin since v92, so pages don't share localStorage (pref `privacy.file_unique_origin`).
  - WebKit/Safari has made all file URLs unique origins since Safari 11.1.
  - Blink/Chrome had an "Intent to ship: treat file:// URLs as having unique origin".
  - The HTML spec leaves localStorage behaviour for file:// undefined. — [Mozilla bug 1600512 / SUMO thread](https://support.mozilla.org/ca/questions/1349979); [Chromium blink-dev intent](https://groups.google.com/a/chromium.org/g/blink-dev/c/--KjSROtcMQ); [W3C bug 11419](https://www.w3.org/Bugs/Public/show_bug.cgi?id=11419); [WHATWG Web storage](https://html.spec.whatwg.org/dev/webstorage.html)
  - Caveat: these sources are partly old and conflict on Chrome's current exact behaviour; test in the teacher's actual browser.
- Third-party storage partitioning is a separate Chrome change. It affects only iframes/third-party contexts, not a top-level app. — [Privacy Sandbox: Storage partitioning](https://privacysandbox.google.com/cookies/storage-partitioning)
- File System Access API (`showSaveFilePicker`) is supported in Chrome/Edge (86+) but **not** in Firefox or Safari as of the latest caniuse data (Safari 26.x and 27 not supported). web.dev (updated mid/late 2026) recommends feature detection with a fallback to `<a download>`, which works everywhere. — [caniuse: showSaveFilePicker](https://caniuse.com/mdn-api_window_showsavefilepicker); [web.dev: How to save a file](https://web.dev/articles/files/save-a-file)

### Inferences
Practical recommendations, drawn from the sources above and the project's own CLAUDE.md rules:
1. **Pick one origin for real use.** The repo's memory notes say a python http.server/launch.json setup already exists. Data on `http://localhost:8000` is separate from data under `file://` and separate from `https://<user>.github.io`. Opening the app via double-click (which CLAUDE.md requires to keep working) will show *empty* progress if the class has been using localhost or Pages. Consider showing the origin and "last saved" date on screen.
2. **Export/import JSON.**
   - Add a "Save backup" button that downloads `points-<class>-<date>.json` (Blob plus `<a download>`) and a "Load backup" button using `<input type=file>` plus FileReader.
   - Show a gentle reminder when the last export is more than 7 days old.
   - Include a schema version in the file.
3. **Call `navigator.storage.persist()`** once at startup. It is harmless if denied.
4. **Optional Chrome enhancement:** use `showSaveFilePicker` to write to one chosen file (e.g. on a USB stick or in a Drive-synced folder), with feature detection.
5. IndexedDB has the same origin and eviction rules as localStorage, so it is not a backup. It only helps with larger or structured data. Keeping existing localStorage keys is required by CLAUDE.md anyway.
6. **Avoid private/incognito windows**, which discard storage on close, and avoid "clear browsing data on exit" settings. (Not sourced in this session, but standard browser behaviour.)
7. **Keep student data out of git.**
   - Never write student data into repo files. Exports go to Downloads, not the repo folder, or the repo `.gitignore` covers patterns like `*.backup.json`, `student-data/`, `_sources/`.
   - Before pushing, run `git status` / a pre-commit check that blocks `*.json` files outside known app data folders.
   - Because a push to `main` publishes the site, consider a pre-commit hook that greps for export-file signatures.

### Gaps
- Not verified this session: current (late 2026) Chrome behaviour for localStorage across two `file://` pages in the same folder; Safari's ITP 7-day cap on script-writable storage for sites not visited (it mainly affects cross-site/third-party contexts, and an installed home-screen web app is exempt). Recommendation: test directly.
- Exact localStorage per-origin limit (~5 MB in most browsers) was not re-verified from MDN in this session.

---

## B1. What does research say about UI design for 6-8-year-olds (icons, text, sound, progress, numbers)?

### Takeaway
6-8-year-olds differ sharply from older children. They need large targets, concrete/skeuomorphic metaphors and minimal reading, which matters doubly for Thai L1 children with low Latin literacy. Number sense research says most second graders have just shifted to a linear understanding of 0-100. Bars and countable objects are therefore understandable, but **countable discrete objects** (stars, bricks, stickers) plus a simple filling container are safer than abstract percentages or "15/50" text.

### Cited Findings
- NN/g's UX for Children research (ages 3-12, 4th edition, testing in the US and China): children only two years apart behave differently on the same task. Advanced interaction techniques become possible around age 9, adult-like at about 11. Use large, noticeable buttons for young children's motor skills. — [NN/g: Children's UX physical development](https://www.nngroup.com/articles/children-ux-physical-development/)
- NN/g: cognitive change between 3 and 12 is dramatic, so design for the target stage. Skeuomorphic elements (familiar objects) helped kids learn and play. — [NN/g: Kids' cognition](https://www.nngroup.com/articles/kids-cognition/)
- NN/g: in testing, paired sessions worked best for ages 6-8. Kids tire, so sessions were kept to 60 minutes. — [NN/g: Usability testing with minors](https://www.nngroup.com/articles/usability-testing-minors/); [NN/g Young Users topic](https://www.nngroup.com/topic/young-users/)
- The commonly cited NN/g age bands 3-5 / 6-8 / 9-12 appear in secondary sources; not confirmed on NN/g pages this session. — [UX Collective](https://uxdesign.cc/children-first-802bd12fe28c)
- Number lines: on 0-100 lines, kindergartners' estimates tend to be logarithmic. Most children shift to linear estimates by **second grade**, and by then they hold both representations and use them in different contexts. — [Booth & Siegler 2006 (PDF)](https://www.cs.cmu.edu/~jlbooth/booth-sieg06.pdf)
- Understanding of equal intervals and proportion increases with age (grades 2, 4, 6) and correlates with linear estimation. — [NSF PAR paper](https://par.nsf.gov/servlets/purl/10583652)
- Children usually learn fractions as part-whole ("one slice of a pie") before seeing them as a position on a line. — [ExploreLearning: Solving the fraction problem](https://explorelearning.com/user_area/content_media/raw/SolvingtheFractionProblem.pdf)
- Practitioner guidance for very young children: put **numbers on the progress map or chart** so they can practise counting. — [BYU ISTAP: Rewards for behavior](https://education.byu.edu/istap/content/student_learning/rewards_for_behavior)

### Inferences
- For a projector shared by 33 children:
  - Show progress as **discrete, countable things that fill a container or a picture** (bricks building a house, leaves on a tree, segments of a boss's health bar), with the number shown as a digit (Arabic numerals are familiar to Thai children). Avoid "%" and avoid fractions as text.
  - A segmented bar with 10-20 visible segments is better than a smooth bar with 50 units.
  - Milestones every 5 or 10 build on base-10 counting, which suits grade 2 maths and the "15 points = 1 upgrade" scheme already in use.
- Text: use icons plus very short English words (the UI is in English per project rule), always paired with a picture. Read labels aloud with the British voice module the repo already has (`shared/british-voice.js`). Don't make reading a requirement.
- Seat numbers as avatars: large numeral plus a consistent colour or animal per number helps children find "their" tile without reading. (This is inference; no study on number avatars was found.)
- Sound: short, distinct and positive sounds for point gain. Avoid negative or buzzer sounds for children who did not get points. The teacher needs a mute toggle. No source was found specific to sound, so this is practitioner convention.
- Celebrations: brief (1-3 s) for every point; a bigger celebration only at milestones, so lesson time isn't eaten up. (Inference consistent with the ICO's emphasis on breaks and natural stopping points.)

### Gaps
- No primary access this session to Hourcade, *Child-Computer Interaction* (2nd ed., 2022/2023) for specific claims. Not cited.
- No study found directly testing whether 7-year-olds understand progress bars vs counts vs "x of y". The link to number-line research is an inference.
- No research found specific to shared-projector, whole-class UIs (most children's UX studies are one child to one device).

---

## B2. Which game patterns suit whole-class shared-screen play, and what are the risks (streaks, random rewards, dark patterns)?

### Takeaway
Collective goals (class boss health bar, building a shared city, filling a jar) fit the interdependent group contingencies that classroom-management research supports. The risky patterns are the same ones flagged in children's apps:
- loss-framed **streaks**;
- **random/loot-box-like rewards**;
- **parasocial pressure** from characters;
- **lures** such as leaderboards and daily rewards;
- fabricated time pressure.

Radesky et al. found these in about 80% of apps used by 3-5-year-olds. Europe is tightening rules on paid random items, but free in-class "mystery" rewards are not covered by those rules.

### Cited Findings
- Radesky et al. 2022, *JAMA Network Open* (DOI 10.1001/jamanetworkopen.2022.17641): 160 children aged 3-5; 133 apps coded.
  - 95% of children had at least one gameplay-prolonging feature; 80% had purchase pressure.
  - Only 19.6% of apps had no manipulative features; the mean was 3.0 per app; free apps had more than paid ones.
  - Categories:
    - **parasocial relationship pressure**, e.g. a character asks "Do you want to give up?";
    - **time pressure** (fake countdowns);
    - **navigation constraints** (auto-advance, no stop option);
    - **lures**: stickers, trophies, **leaderboards, daily rewards**, flashing buttons at decision points;
    - ad-related designs.
  - Lower-education households had higher scores. PBS KIDS apps had none (apart from autoplay).
  - Limitation: convenience sample, top apps only. — [PMC9206186](https://pmc.ncbi.nlm.nih.gov/articles/PMC9206186/); [Michigan Medicine summary](https://michiganmedicine.org/health-lab/design-tricks-commonly-used-monetize-young-childrens-app-use)
- Streaks: Duolingo itself says the streak deliberately uses **loss aversion**. Reported A/B results: lowering the bar raised 7-day streak retention by over 40%; streak freezes made users 4% more likely to return a week later. These are secondary write-ups, not verified against Duolingo data. **No research on children and streaks was found.** Critics describe streak anxiety. — [Duolingo blog](https://blog.duolingo.com/how-duolingo-streak-builds-habit); [Smashing Magazine, Feb 2026](https://smashingmagazine.com/2026/02/designing-streak-system-ux-psychology/); [Mobbin study of 859 streak designs](https://mobbin.com/blog/streaks-are-about-losing-a-study-of-859-streak-designs)
- ICO draft Children's Code named streaks and likes as reward loops of concern (final wording not confirmed). — [IAPP](https://iapp.org/news/a/ico-bans-use-of-nudge-techniques-in-new-draft-guidelines/)
- Loot boxes / random rewards:
  - **PEGI** (Europe): from June 2026, new games containing paid random items (loot boxes, card packs, gacha, keys) default to at least **PEGI 16**. Sources conflict on whether existing games are being re-rated. — [VGC](https://www.videogameschronicle.com/news/all-games-with-loot-boxes-in-them-will-be-rated-minimum-pegi-16-starting-this-summer); [Osborne Clarke](https://www.osborneclarke.com/insights/games-loot-boxes-get-16-plus-age-rating-europe-under-pegi-overhaul); [Better Internet for Kids PDF, June 2026](https://better-internet-for-kids.europa.eu/sites/default/files/2026-06/PEGI%2025th%20June.pdf)
  - **Belgium** classed paid loot boxes as gambling in 2018. — [GamesRadar](https://gamesradar.com/belgium-deems-loot-boxes-dangerous-to-children-and-society-threatens-publishers-with-prison-and-fines); [Verdict](https://www.verdict.co.uk/belgium-loot-box-ban/)
  - **Netherlands**: sources conflict on whether there is a ban; it is moving toward one and pushing for EU-wide action. — [PC Gamer](https://pcgamer.com/the-netherlands-moves-toward-an-outright-loot-box-ban); [Gambling News](https://www.gamblingnews.com/news/dutch-minister-pushes-for-eu-wide-loot-box-ban-to-shield-consumers/)
  - **UK**: no ban; industry self-regulation; a 2025 paper found none of the top 100 grossing iPhone games sought parental consent before minors bought loot boxes. — search summary; see [Stanford TTLF WP 110 (Xiao)](https://law.stanford.edu/wp-content/uploads/2023/12/TTLF-WP-110-Xiao.pdf)
  - **Brazil** reportedly banned sales of games with loot boxes to under-18s (single secondary source). — [CMS](https://cms.law/en/gbr/legal-updates/direction-of-travel-for-loot-boxes-in-the-eu)
  - **EU** lawmakers are considering further restrictions (Digital Fairness Act); status unconfirmed. — [The Next Web](https://thenextweb.com/news/europe-video-game-loot-box-age-restrictions)

### Inferences
- **Good fits** for a shared projector with 33 seven-year-olds:
  - **Class boss health bar.** Every correct answer chips off a segment, so the collective goal is visible to all, there is no loser, and it maps to a segmented bar (B1).
  - **Building a shared world** (Eco-City, already in use). Persistent, cumulative, no loss.
  - **Collectible stickers or pets per seat number.** Each child sees their own number collecting things. Make it *non-ranked*: show all 33 tiles in seat order, never sorted by score.
  - **Avatars by number.** Number plus fixed colour or animal, chosen once.
- **Avoid, or redesign:**
  - Loss-framed streaks ("don't lose your 5-day streak!"). If continuity is wanted, use non-breaking "weeks practised" counts, or class-level streaks with no penalty display.
  - Ranked leaderboards of individuals (a "lure" in Radesky's terms, and the ClassDojo critique).
  - Characters that guilt or pressure ("Don't leave me!").
  - Countdown pressure on children.
  - Point deductions.
- **Random rewards:** free in-class "mystery box" reveals are legally different from paid loot boxes; no money is involved. Ethically, predictable earned rewards are safer. If randomness is used for fun, make it cosmetic only, with every outcome positive (e.g. which animal appears) and no "rare/legendary" rarity tiers that create envy. This is inference from the loot-box ethics literature; no source directly on non-monetary classroom randomness was found.

### Gaps
- No peer-reviewed study was found on streaks or loss aversion in children under 10.
- 5Rights Foundation reports on "Disrupted Childhood" / persuasive design were not fetched this session.
- The Silverman & Barasch (2023, *J. Consumer Research*) broken-streak finding was cited only secondhand.

---

## B3. How long does a class-wide goal stay motivating for 7-year-olds, and are seasons/resets useful?

### Takeaway
No study gives a precise duration. Behavioural group-contingency guidance says to **start with daily, quickly reachable goals** and thin to weekly once behaviour has been stable for about a week. Practitioners use intermediate milestones ("two fill lines" on a jar). For 7-year-olds a full goal of 1-2 weeks with small visible wins inside each lesson is consistent with this guidance. The existing Eco-City plan ("full city ≈ 2 weeks, 15 pts = 1 upgrade") falls within that range.

### Cited Findings
- Interdependent group contingency: all members must meet the standard for the group to earn a shared reward. This is the "marble jar" model. — [Georgia DOE PBIS: Establishing a group contingency program](https://www.gadoe.org:443/Curriculum-Instruction-and-Assessment/Special-Education-Services/Documents/PBIS/2016-17/PBIS%20in%20the%20Classroom%202/2.3B_Establishing%20a%20Group%20Contingency%20Program.pdf); [APBS 2023 group contingencies](https://apbs.org/wp-content/uploads/2023/04/H03-Group-Contingencies-APBS-2023.pdf)
- Schedule: "Initially, the group contingency should be applied every day." Once behaviour has stabilised for about a week, rewards can move to weekly. — [KU Special Connections: Positive reinforcement](https://specialconnections.ku.edu/behavior_plans/classroom_and_group_support/teacher_tools/positive_reinforcement)
- Practitioner pattern: two fill lines on the jar, a small reward at the first line and a bigger one when it is full. One example uses a fixed target such as 100 marbles. — [Teach Starter: Marble jar reward system](https://teachstarter.com/gb/blog/marble-jar-reward-system-classroom-gb)
- For very young children, put numbers on the progress chart to support counting. — [BYU ISTAP](https://education.byu.edu/istap/content/student_learning/rewards_for_behavior)

### Inferences
- Structure suggestion for Eco-City-type goals:
  - **Within each lesson:** at least one visible upgrade (15 pts) so every lesson ends on a win.
  - **Weekly:** a mid-milestone (e.g. a new district).
  - **Season:** 2 weeks or one textbook unit, then a celebration ("city complete!") and a **reset into a new theme**. Archive the old city as a picture rather than deleting it, so children's work isn't "lost".
  - Aligning seasons with *Family and Friends 2* units gives a natural rhythm.
- With 3 classes on one laptop, keep each class's progress separate and avoid cross-class leaderboards. Inter-class competition would bring the public-comparison problems of A3 to the group level.
- Resets: announce them positively ("new world") and keep collected items (individual stickers) across seasons, so a reset never feels like loss. (This is inference from the loss-aversion literature in B2.)

### Gaps
- No empirical research found on the optimal duration of a class-wide goal for 6-8-year-olds (days vs weeks); evidence is practitioner and behavioural-guidance level.
- No evidence found on "seasons/resets" in classroom gamification for this age. The pattern borrows from commercial games, and its effect on young children is untested in the sources found.
