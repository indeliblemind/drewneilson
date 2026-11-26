---
# Full original manuscript plus exact edits confirmed by Drew on launch day.
title: "DailyNumbers"
kind: "project"
summary: "I was the first employee Booyah Advertising hired after the department head, which meant we were making up a lot of our procedures as we went. One of those procedures was reporting."
introduction: ""
draft: false
competencies: ["operations", "process-improvement", "communication"]
connections: [{"to": "five-oclock", "relation": "related", "note": "Questioning recurring work: automation versus removing hours."}, {"to": "booyah-1", "relation": "part-of"}]
accomplishments: [{"id": "reporting-time", "text": "Before long, what had taken two hours was down to about five minutes.", "competencies": ["operations", "process-improvement", "communication"], "default": true}]
---

I was the first employee Booyah Advertising hired after the department head, which meant we were making up a lot of our procedures as we went. One of those procedures was reporting.

Every week, I pulled performance data from Google, Yahoo, Microsoft, Ask Jeeves (back when he was still a little butler), and several other advertising platforms. Then I collected the website traffic logs, stripped out everything we didn’t need, combined the numbers, and assembled a PDF showing clients how their campaigns were performing. It took about two hours and I didn’t particularly enjoy doing it once, much less every week. And if I wanted to look at performance mid-week, I had to do it again.

I started keeping a list of everything I hated about the process, intending to hand it to our developers. Eventually I realized I wasn’t going to get their time. The problem was too small to be a priority and too complicated to be a quick favor.

I started with pivot tables. I discovered that if I selected an entire worksheet as the data source, I could paste new information into it without having to redefine the range every time. Then I figured out that I could use VLOOKUP to pull the results from the pivot table into a permanent set of calculations.

Suddenly, I could replace the data without rebuilding the report.

I kept adding to it, eventually introducing macros for the really tedious parts. Before long, what had taken two hours was down to about five minutes.

Once I had the calculations working, I turned my attention to the client reporting. I built an interface that produced something close to the PDFs we’d been assembling by hand. It wasn’t exactly the same, and since clients would be seeing it, I needed my boss’s approval. That was the first time anyone else knew what I’d been working on. I was afraid he’d take it away. Instead, he approved it and probably started the rumor mill.

Word got around that I had some fancy reporting tool, and people started asking if they could use it. I’d built DailyNumbers for myself, but now I needed to make it work for people who didn’t know what was going on inside.

I created a template, protected the calculations, and trained my coworkers to use it. Before long, everyone had a DailyNumbers workbook for each of their clients. As our reporting needs expanded, I kept developing the template, eventually adding SEO reporting alongside the advertising data.

Then I got a call from Banjo Billy’s and put in my two weeks’ notice. Booyah was growing, and between my departure and the increasing number of clients, they’d decided to hire a new group of employees.

On my last day, I packed up my things. On my way out, I glanced into a conference room where the new hires were sitting.

They were being trained on DailyNumbers.
