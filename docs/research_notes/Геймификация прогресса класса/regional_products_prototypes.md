# Regional (non-US) classroom gamification products and teacher-built prototypes for class/student points

Scope note: research done 2026-11-30 with ~16 search/fetch calls. Coverage is uneven: Russia (Uchi.ru), China (班级优化大师 and "班级宠物" clones) and teacher-built prototypes are reasonably sourced; Thailand, Korea (Classting) and Japan returned little usable primary material. Items marked "UNVERIFIED" are background knowledge not confirmed by a source in this session and must not be stated as fact without checking.

## 1. How do these products and prototypes handle class vs individual vs group/team points, and is ranking public?

### Takeaway
Regional products lean heavily on *public ranking*: Uchi.ru ranks students inside the class and school and runs class-vs-class leagues; Chinese class-points apps (班级优化大师 and many "班级宠物" clones) offer student AND group leaderboards with daily/weekly/total views. Teacher-built prototypes mostly copy a simple "sorted leaderboard"; the only whole-class shared-goal designs found are teacher-run analogue/projector "boss battles" and marble jars.

### Cited Findings
**Russia — Учи.ру (Uchi.ru)**
- Parent reviews describe task points (called «яйца», "eggs") forming a ranking table inside the class and the school; platform has competitive tables at both school and class level. — [otzovik review 14028497](https://otzovik.com/review_14028497.html); [otzovik review 7783589](https://otzovik.com/review_7783589.html)
- Official class-level competition «Функциональная лига»: no application needed, a class just starts working regularly on the platform and its activity shows up in league statistics. — [School instruction PDF, Nizhnevartovsk school 12](https://shkola12nizhnevartovsk-r86.gosweb.gosuslugi.ru/netcat_files/userfiles/novosti/2023/Instruktsiya_Funktsionalnaya_liga.pdf)
- Uchi.ru's multiplayer math race «Формула 1+1» (ages 7–11, Habr, 14 Jul 2020): individual Elo rating for matchmaking, PLUS whole-class competition. Class points only count from the first 5 "Mix" races per day (anti-grinding cap). To make classes of 3 to 35 students comparable, they fixed a class maximum of 890,100 points so each win is worth (max / class size) — e.g. 198 points per win in a class of 30. — [Habr, Uchi.ru blog](https://habr.com/ru/companies/uchi_ru/articles/510886/)
- Same game: player names chosen from a dropdown (anonymity + moderation); friend races give no rewards to prevent match-fixing. — [Habr](https://habr.com/ru/companies/uchi_ru/articles/510886/)

**China — 班级优化大师 (Class Optimization Master; App Store developer listed as 广州市时锐电子有限公司, commonly associated with Seewo/希沃 but the search did not find an official Seewo page confirming this)**
- Teacher "点评" (evaluates/comments) on each student's in-class behaviour; built-in random picker, timer, grouping tools; auto-statistics of teacher evaluations; parents see notices and behaviour feedback in a parent app. — [App Store listing](https://apps.apple.com/us/app/%E7%8F%AD%E7%BA%A7%E4%BC%98%E5%8C%96%E5%A4%A7%E5%B8%88/id989685406)
- Teacher tutorial videos describe a pet mode: each student "adopts" a pet, points are added/subtracted for behaviour, and the pet's feeding progress shows the points; there is an honour board (荣誉榜) and evaluation log exportable to a spreadsheet. — [Douyin video](https://www.douyin.com/shipin/7632490061090605082); [Douyin video](https://www.douyin.com/shipin/7646246756606511158)
- A video describes a "Seewo version" of a class pet garden opened directly in the Seewo whiteboard (希沃白板) teaching mode with batch import of student names (unclear if official). — [Douyin video](https://www.douyin.com/shipin/7642907580771239972)
- Third-party "class pet" apps (e.g. 班级小红花, 班宠积分): leaderboard switchable between XP and badges, filterable by total/week/day/custom period, and split into student board and group board (group board empty if no groups were set). — [班级小红花 App Store](https://apps.apple.com/th/app/%E7%8F%AD%E7%BA%A7%E5%B0%8F%E7%BA%A2%E8%8A%B1-%E8%BD%BB%E6%9D%BE%E7%AE%A1%E7%90%86%E7%8F%AD%E7%BA%A7%E7%A7%AF%E5%88%86-%E6%9F%A5%E7%9C%8B%E7%A7%AF%E5%88%86%E6%8E%92%E8%A1%8C%E6%A6%9C/id6739304729?l=en-GB); [班宠积分 App Store](https://apps.apple.com/us/app/id6758281641)

**Japan**
- Tokushima prefecture education-centre practice report (middle primary grades): class collects points as a class (a "ニコニコマグネット" smile magnet per success; 10 magnets = one homework item removed), rules agreed in discussion with the children; individual actions (leading the greeting, reading aloud) also earn points. A physical, visible class collection rather than an app. — [Tokushima education centre PDF](https://manabinohiroba.tokushima-ec.ed.jp/file/322)

**Thailand**
- ClassDojo has a Thai-language site and markets itself as "100% free for teachers"; points are per-student avatar, given or taken for teacher-defined behaviours. — [ClassDojo Thai PBIS page](https://www.classdojo.com/th-th/campaign-pbis); [ClassDojo Thai press page](https://www.classdojo.com/th-th/press)
- Vonder (Thai edtech, founded 2019): its classroom product Vonder Go is a multiplayer quiz where students answer questions while a hero battles villains — explicitly designed for "team collectiveness" (shared-enemy model, Kahoot-like). — [Vonder Go App Store](https://apps.apple.com/kr/app/vonder-go/id1576721789); [Medium EdtechX interview](https://medium.com/edtechx360/editors-pick-vonder-da9f9598b747)

**Teacher-built / open-source**
- kulbhushanchand/classroom-gamification (GPL-3.0, 22 commits): Google Sheet with 5 sheets (Student Database, Lecture Record, Summary, Leaderboard Chart); fixed point values (+5 attendance, +15 surprise answer, +25 best idea, +10 lottery, −5 missed lecture, −10 not present when called); the chart is published and embedded in an index.html on GitHub Pages; public individual leaderboard ("The highest scorer wins!!"). No teams/badges. — [GitHub](https://github.com/kulbhushanchand/classroom-gamification)
- sebammon/scores: React PWA for participation in online classes, point meter + effort meter, saves to localStorage. — [GitHub](https://github.com/sebammon/scores)
- jfox16/student-points-tracker: React/TypeScript, no login, organised by class, persists between sessions. — [GitHub mirror](https://github.yxlr123.workers.dev/jfox16/student-points-tracker)
- Commercial-lite apps: On-Point (individual or group points, one-tap reset of everyone to 0); PointsRUs (negative points allowed, a stamp per point type); Class Credit (QR-code physical cards). — [On-Point](https://apps.apple.com/pk/app/on-point/id1390882353); [PointsRUs](https://apps.apple.com/jp/app/pointsrus/id1250660649); [Class Credit](https://apps.apple.com/us/app/class-credit/id1500185140?uo=4)
- Whole-class enemy project (Fractus Learning): class votes an enemy from ~7 options; enemy has e.g. 50 HP split into weekly checkpoints (10/10/10/20 over 4 weeks); during the week students earn *dice rolls* for participation, kindness, punctuality, tidiness (author advises NOT for grades); on Friday one random student rolls all earned dice and the sum is the attack; missed weeks carry over; final-week loss decided by a die (even = retry Monday, odd = new enemy). — [Fractus Learning](https://www.fractuslearning.com/playful-learning-classroom-game-project)
- School RPG site: students subtract their percent correct from the boss's health. — [Blackhawk RPG](https://sites.google.com/svalley.k12.in.us/blackhawk-rpg/the-battle)
- Indianapolis grade 4 class fought a dragon-like boss together using Classcraft (2018). — [Chalkbeat](https://in.chalkbeat.org/2018/3/22/21104589/how-an-indianapolis-teacher-is-making-fourth-grade-more-like-a-video-game)
- A teacher's product pitch: unit test run as a "Boss Raid" on the projector where the whole class fought together; the boss HP bar was updated manually (the pain point they wanted to automate). Promotional source. — [Product Hunt](https://www.producthunt.com/posts/1262240)

### Inferences
- Two patterns dominate: (a) individual + public leaderboard (Uchi.ru, Chinese pet apps, GitHub sheet), (b) whole-class shared enemy/jar with no individual ranking (Fractus dragon, marble jar, Tokushima magnets, Vonder Go). Almost nothing found combines a shared class goal with *private* individual progress — that is an open design space for the user's system.
- Uchi.ru's "class max ÷ class size" normalisation and daily cap are directly reusable ideas if the user ever compares the 3 classes (33/33/32 students) — normalise per student and cap daily earnings so one long lesson does not dominate.
- Fractus's "points buy dice, one random child rolls on Friday" is a cheap projector ritual that adds suspense and gives one child a visible role without ranking anyone.

### Gaps
- No official Seewo/希沃 documentation found; the link between 班级优化大师 and Seewo is commonly assumed but not confirmed here.
- Classting (클래스팅): Korean and English searches returned nothing on reward/badge features. UNVERIFIED background: Classting is primarily a class social network/communication and AI-learning platform; whether it currently has a points/badge system needs checking on classting.com.
- ЯКласс, Skysmart, Яндекс Учебник, МЭО, Дневник.ру: not researched within the call budget (no sourced findings).
- StartDee, Learn Corporation/Learn Education: no results returned.
- Japanese ClassDojo-like domestic apps: none found; only analogue practice.

## 2. What rewards and visual metaphors are used (pets, buildings, monsters, maps)?

### Takeaway
Pets that grow (and get sick when points go negative) dominate Chinese apps; monster avatars (ClassDojo), cars/garages (Uchi.ru race), hero-vs-villain (Vonder Go) and class-voted enemies with HP (teacher boss battles) are the other recurring metaphors. Rewards are mostly cosmetic (car paint, pet levels, badges) or class privileges (less homework, victory dance).

### Cited Findings
- Chinese class-pet tools: adding/subtracting points changes XP; at a threshold the pet levels up (growth archive shows 8 levels) and earns badges that can be spent as currency; a pet *gets sick* if a student's points go negative and *gets hungry* if no points for a long time. — [班级小红花 App Store](https://apps.apple.com/mk/app/%E7%8F%AD%E7%BA%A7%E5%B0%8F%E7%BA%A2%E8%8A%B1-%E8%BD%BB%E6%9D%BE%E7%AE%A1%E7%90%86%E7%8F%AD%E7%BA%A7%E7%A7%AF%E5%88%86-%E6%9F%A5%E7%9C%8B%E7%A7%AF%E5%88%86%E6%8E%92%E8%A1%8C%E6%A6%9C/id6739304729); [Douyin "班级宠物园" tutorial](https://www.douyin.com/shipin/7622467426038499362)
- 班级优化大师 parent app extends the pet game to the family (family members adopt pets, "praise me" points, batch adding). — [Douyin video](https://www.douyin.com/shipin/7632490061090605082)
- Uchi.ru «Формула 1+1»: XP for levelling (earned win or lose), coins to buy cars, achievements unlock paint jobs/effects visible to other players (a "showcase"); no ads or loot boxes; ~90-second races of 5 questions with streak bonus. — [Habr](https://habr.com/ru/companies/uchi_ru/articles/510886/)
- ClassDojo: each child gets an individual monster avatar; Dojo points can be "redeemed" for teacher-chosen prizes/privileges; separate "Dojo Islands" rewards. — [ClassDojo help: Classroom Rewards for Dojo Islands](https://help.classdojo.com/hc/en-us/articles/48066863473677-Classroom-Rewards-for-Dojo-Islands); [Tokushima PDF citing ClassDojo](https://manabinohiroba.tokushima-ec.ed.jp/file/322)
- Vonder Go: hero battles villains while students answer. — [App Store](https://apps.apple.com/kr/app/vonder-go/id1576721789)
- Teacher boss battles: class-chosen enemy (e.g. "Dangerous Dragon"); rewards are 30-second victory dance / 1-minute victory parade; optional story twists (befriend the enemy, a "flash flood" bringing new warriors for struggling classes, multi-enemy "epics"). — [Fractus Learning](https://www.fractuslearning.com/playful-learning-classroom-game-project)
- Tokushima: physical smile magnets; reward = one less homework item per 10 magnets. — [Tokushima PDF](https://manabinohiroba.tokushima-ec.ed.jp/file/322)

### Inferences
- "Pet gets sick at negative points" is a punitive public signal — risky for 7-year-olds and in a Thai "face" context; the user's Eco-City (growth only, never shrinking) avoids this.
- The Fractus "story twist" idea (rescue mechanic when the class is behind) is a good antidote to a shared goal stalling — fits a dragon/rubble metaphor.
- Cosmetic, visible-to-others unlocks (Uchi.ru car paint) are the main individual motivator in products; for a projector-only setting, an individual equivalent could be a small personal sticker/badge shown on a class roster screen, without ranking.

### Gaps
- No sourced example of a *map/journey* metaphor or a *city-building* class goal in regional products (the user's Eco-City appears unusual).

## 3. Data on effectiveness and reported pitfalls

### Takeaway
Hard evidence is thin. One study found digital ClassDojo points improved outcomes in grades 3–4 but not grades 1–2; reward systems widely lose novelty within weeks; whole-class jars can create peer pressure against one child; public in-class rankings in Uchi.ru drive children to pressure parents to pay.

### Cited Findings
- Study comparing ClassDojo digital points vs a non-digital token system in elementary classes: significant improvement in grades 3 and 4 only, no effect found in grades 1 and 2. — [CORE PDF](https://core.ac.uk/download/95558631.pdf)
- Another study: ClassDojo reduced disruptive behaviour and increased academic engagement in elementary classes. — [SAGE journal article](https://journals.sagepub.com/doi/10.1177/10534512231183360)
- University of Alberta thesis: ClassDojo raised ethical questions about data use, surveillance culture and behaviour-based pedagogy. — [UAlberta ERA](https://era.library.ualberta.ca/items/59cc6e40-92ae-4ab5-8e53-df03ecadc65f/download/aa5ca503-70cd-4373-8c47-729a89225665)
- Common Sense Education advises focusing on positive reinforcement and using public features carefully for student privacy and dignity. — [Common Sense Education](https://www.commonsense.org/education/website/classdojo)
- Uchi.ru parent review: children who see classmates overtaking them in the ranking start asking parents to pay for unlimited access (commercial pressure via social comparison). — [otzovik review 14028497](https://otzovik.com/review_14028497.html); other reviews complain of constant advertising and paid courses, while some praise the ranking as motivating. — [otzovik review 15386352](https://otzovik.com/review_15386352.html); [irecommend "платформа, навязанная системой образования"](https://irecommend.ru/content/platforma-navyazannaya-sistemoi-obrazovaniya)
- Uchi.ru's own Formula 1+1 test: ~95,000 players in a test limited to 10% of users; most active players logged 100+ hours; no learning-outcome data reported. — [Habr](https://habr.com/ru/companies/uchi_ru/articles/510886/)
- 班级优化大师 App Store: ~3.4/5 from ~23k ratings; reviewers complain about constant prompts nudging parents to pay; has in-app purchases. — [App Store](https://apps.apple.com/us/app/%E7%8F%AD%E7%BA%A7%E4%BC%98%E5%8C%96%E5%A4%A7%E5%B8%88/id989685406)
- Novelty decay: rewards that once felt special become routine; teachers keep running the system out of habit after it stops having impact. — [School Behaviour Secrets podcast](https://www.buzzsprout.com/1606363/episodes/18223775-when-rewards-stop-working-how-to-build-behaviour-that-lasts)
- A system that works one year may not work with another class. — [NSTA forum](https://my.nsta.org/forum/topic/Da!plus!3EaLdgDU_E)
- Whole-class jar pitfalls (teacher blog): divides the class; one child's misbehaviour costs everyone and breeds resentment toward that child; rewards kids who'd behave anyway; behaviour reverts when rewards are reduced. — [Lovely Commotion](https://lovelycommotion.com/beware-of-classroom-rewards/)
- Mitigations suggested: rotate rewards, let students choose rewards, let students nominate peers to add a marble. — [Education World](https://www.educationworld.com/teachers/why-incentive-systems-stop-working-and-what-replace-them); [Teach Starter](https://www.teachstarter.com/us/blog/marble-jar-reward-system-classroom-us)
- Fractus boss-battle author: a 2-week version may suit some classes better; monitor attendance, engagement and mood. — [Fractus Learning](https://www.fractuslearning.com/playful-learning-classroom-game-project)
- Common teacher pain point: manually updating the boss HP bar. — [Product Hunt](https://www.producthunt.com/posts/1262240)
- ECML review: ClassDojo's cartoon reward style suits young children (may feel childish to teens). — [ECML](https://ecml.at/en/Resources/ICT/InventoryID/158)

### Inferences
- The grade 1–2 null result suggests that for 7-year-olds, a *visible, immediate, shared* event (the city grows, the dragon loses HP right now) may matter more than accumulating abstract individual points.
- Design against novelty decay: finite arcs (2–4 week enemies/goals, as in Fractus and the user's "full city ≈ 2 weeks"), then a new goal; occasional twists.
- Design against "one child costs everyone": never subtract from the shared goal; only add (Eco-City already does this).

### Gaps
- No Russian-language academic research on рейтинги among младшие школьники was found in this session.
- No sourced Thai research on competition, face (หน้า/เกรงใจ) and group harmony in primary classrooms. UNVERIFIED background: Thai classroom culture is commonly described as valuing group harmony and avoiding public loss of face, which would argue for team/class goals over public individual rankings — needs a source before stating.
- No data on teacher time cost per lesson for any product.

## 4. How they store and back up data, and handle privacy

### Takeaway
Commercial regional products are cloud accounts tied to parents (with upsell pressure); teacher-built tools use either localStorage (no backup) or Google Sheets (cloud, chart published publicly). None of the found prototypes documents backup or privacy.

### Cited Findings
- 班级优化大师: cloud app with parent accounts and data export to spreadsheet (表格). — [Douyin video](https://www.douyin.com/shipin/7632490061090605082); [App Store](https://apps.apple.com/us/app/%E7%8F%AD%E7%BA%A7%E4%BC%98%E5%8C%96%E5%A4%A7%E5%B8%88/id989685406)
- Uchi.ru: school/platform login; anonymised in-game names via dropdown; parents get a personal stats screen. — [Habr](https://habr.com/ru/companies/uchi_ru/articles/510886/)
- ClassDojo claims FERPA and COPPA compliance and says it does not sell student data. — [ClassDojo App Store](https://apps.apple.com/ie/app/classdojo/id552602056)
- classroom-gamification: all data in a Google Sheet; the leaderboard chart is *published* and embedded on a public GitHub Pages page; no privacy discussion. — [GitHub](https://github.com/kulbhushanchand/classroom-gamification)
- sebammon/scores: localStorage only, keeps "the last changes". — [GitHub](https://github.com/sebammon/scores)
- On-Point: one-tap reset of all scores to 0 (risk of accidental loss noted as a feature). — [On-Point App Store](https://apps.apple.com/pk/app/on-point/id1390882353)

### Inferences
- For a single-laptop, buildless setup, localStorage plus a manual "Export/Import JSON" button is the pattern that matches the user's constraints; none of the prototypes found offers it, which is a known gap (browser data clearing = total loss).
- Publishing a leaderboard (as the Google Sheet prototype does) would conflict with the user's rule never to commit student data; keep student names local only.
- A destructive "reset all" should require confirmation and auto-backup first (On-Point shows the risk).

### Gaps
- Classcraft: UNVERIFIED background — reportedly acquired by HMH and the standalone Classcraft game discontinued around mid-2024; confirm before citing as discontinued.
- No sourced information on Thai PDPA implications for classroom apps.
- Brief European tools (Classtime, BookWidgets, Plickers, Mentimeter competition mode) not researched within budget.
