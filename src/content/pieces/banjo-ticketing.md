---
# Verified launch copy; provenance in reference/launch-2026-11-26/AUDIT.md.
title: "Banjo Billy's Website & Ticketing System"
label: "Online Ticketing"
kind: "project"
summary: "In 2008, I was running the Denver operation of Banjo Billy's, a historical tour company that operated out of converted school buses. My boss, John Georgis, took reservations over the phone and wrote the names in a yellow steno pad."
introduction: ""
draft: false
competencies: ["operations", "process-improvement", "communication"]
accomplishments: [{"id": "published-work", "text": "Customers could choose a tour and date, see how many seats were available, and pay online.", "competencies": ["operations", "process-improvement", "communication"], "default": true}]
# Second-pass additions are provisional pending density and editorial review.
connections: [{"to": "freelance", "relation": "influence"}, {"to": "epic", "relation": "influence", "note": "Development of the operational reservation list"}, {"to": "smashit", "relation": "influence", "note": "Reservation software vendor evaluation and build-versus-buy judgment"}]
---

In 2008, I was running the Denver operation of Banjo Billy's, a historical tour company that operated out of converted school buses. My boss, John Georgis, took reservations over the phone and wrote the names in a yellow steno pad.

Customers didn't pay until they arrived, assuming they arrived at all. We needed to sell tickets in advance. We had a Flash website.

I knew about WordPress from my analytics work. It was open source, free, and supported plugins. Maybe there was one for ticketing. There wasn't. So I started combining existing plugins until I had something resembling a booking system. I showed John the proof of concept.

He liked it. Now I had to build it.

I had a database design mapped out, but I quickly realized it wouldn't fit neatly into WordPress's structure of posts, pages, and custom fields. I was trying to organize mine around tours, dates, reservations, and customers. I couldn't simply impose my design on its database without risking problems when WordPress updated. So I redesigned mine to fit theirs.

This involved quite a few late nights with *MySQL for Dummies*. I knew what I wanted the system to do. I was learning how to make it do that without breaking the software it depended on.

Eventually, it worked. Customers could choose a tour and date, see how many seats were available, and pay online. They received an automatic confirmation, and the system kept track of the reservations. It also emailed each guide a guest list before their tour. Nobody had to sit by a phone taking reservations or assemble the passenger lists by hand. Customers still printed out their tickets, but they didn’t need to.

Meanwhile, replacing the Flash website with WordPress meant search engines could actually find us. I could run online advertising and send people directly to a place where they could buy tickets.

I left Banjo Billy's in 2010, but the company kept using the system until it closed in 2019.

I know because I checked occasionally. And I could tell it was still my code. I'd left comments all over the HTML explaining what different sections did, mostly because I was a novice developer who kept losing track of his own work.

Years later I still have no idea what I was thinking.
