# Innovator 5.0 Hub

An independent, English-first website proposal for sustainable and people-centric AI and robotics research stays. It reuses HEART’s white, black and Material Red design, with its own files and assets. It does not change the HEART website or the competitor project.

The homepage introduces the offer and participant outcomes. `student-guide.html` provides detailed preparation, programme and practical information, with a printable version and a local budget worksheet.

## Open the website

Open `index.html` in Chrome or another current browser. No installation, build step, internet connection or server is needed for the page’s navigation, pathway selection and inquiry draft. External academic links and opening an email app require the corresponding services.

For an optional local preview, run `python -m http.server 8766 --directory innovator-5-hub` from the parent HEART site folder, then visit `http://localhost:8766`.

## Update the content

- `index.html`: homepage text, programme boundaries (`#programme-boundaries`), pathway durations, research journeys, outcomes, FAQ and contact details. The boundaries section explains Innovator 5.0’s commitments without making claims about another programme’s practices.
- `student-guide.html`: eligibility, pathway comparison, research journey, curriculum, mentoring, publication, design competitions, graduate-study connections, costs and inquiry process. Keep shared facts aligned with the homepage. There is no build or generated copy to synchronise.
- `assets/hub.css`: this site’s layout, typography, responsive rules and Material Red accents.
- `assets/heart-base.css`: a snapshot of HEART’s shared visual foundation. It is local to this folder, so later HEART changes will not silently alter this site.
- `assets/hub.js`: mobile navigation, keyboard-accessible research-journey tabs, pathway preselection, local inquiry drafts, guide printing and the budget worksheet. The contact email also appears here; keep it aligned with the HTML when changing it.
- `assets/images/`: local photographs and research illustrations copied from HEART. The photographs show the existing research community, not an established cohort of this proposed programme. Confirm institutional affiliation, image permissions and programme details before public launch.

## Content commitments

- Focused Research Stay: **2–3 months**. Research Residency: **over 3 months**.
- Science, Engineering, Design and Responsibility are the four core domains; human–AI co-creation and leadership are cross-cutting capabilities.
- Research uses existing evidence, authorised resources, modelling, analysis and simulation. New data collection, participant recruitment, dataset construction and labelling assignments are outside the programme.
- Participant recognition centres on **articles in leading conferences and journals**, **participation in suitable design competitions**, and **academic connections with professors at Japanese universities to explore a master's degree**. Publication acceptance, competition awards, supervision and university admission are independently decided.
- There is **no programme fee**. Participants cover travel and living costs. No stipend, scholarship, housing allocation or competition/publication expenses are promised.
- This is a programme proposal. The weekly mentoring model, seven workshop themes and illustrative 8-week/6-month research journeys describe the proposed experience. Confirm the individual supervisor, workload, resources, dates and outputs in the learning agreement.
- No accredited certificate, institutional approval, fixed intake or available position is claimed. Recognition is through the research, design and academic outcomes above.

## Inquiry form

The form prepares a local, editable email draft. It has no backend, analytics, cookies, persistent storage or automatic transmission. The visitor explicitly chooses whether to open an email app and send the message. Do not add an upload service or database without revisiting this behaviour and the page’s privacy text.

Guide links can preselect a pathway using `index.html?pathway=short#join` or `index.html?pathway=residency#join`. The budget worksheet uses the visitor's own yen estimates; empty cost categories remain explicitly unbudgeted. It does not load a price feed or send financial information anywhere. The print button opens the browser's print dialogue, with guide navigation removed and FAQ answers expanded for printing.

## Student information and references

The revised information structure was informed by the public MIRI and EmFuTech programme pages, reviewed on 22 November 2026:

- https://www.mirai-innovation-lab.com/miri/
- https://www.mirai-innovation-lab.com/emfutech/

Their content, alumni, fees, testimonials, facilities and institutional relationships are not presented as Innovator 5.0's. The new hub uses its own positioning and programme proposal. Its student guide links to official Study in Japan resources for living-cost, accommodation and graduate-study background, rather than inventing Tokyo prices or immigration entitlements.

## Publications and student success-story templates

Both sections are in `index.html`, linked from the navigation on the homepage and student guide. The publication templates are independent of the existing section explaining the publication process.

### Add a publication

Find `id="publications"`. Each `article` with class `publication-entry` is one paper. Replace the bracketed title, authors, year, venue and contribution text. Set `data-publication-url=""` to the DOI, publisher URL or a relative PDF path, for example `data-publication-url="https://doi.org/your-doi"`. A working **Read publication** link appears once a URL is supplied. With an empty URL, the card shows **Publication link to add** instead of a broken or pretend link. Duplicate a complete article to add another paper.

### Add a student story

Find `id="success-stories"`. Four editable cards demonstrate a mixture of videos and photos. They contain bracketed content, not real testimonials. For each card:

1. Replace the project/theme, exact student quotation, name, country and outcome. Keep the quotation marks around the student's own words.
2. For a photograph, keep `data-media-kind="image"`, set `data-media-src="assets/images/student-photo.jpg"` and replace `data-media-alt` with an accurate image description.
3. For a video, keep `data-media-kind="video"` and set `data-media-src="assets/videos/student-video.mp4"`. An optional `data-media-poster="assets/images/student-video-poster.jpg"` supplies its cover image. Optional English captions can be supplied with `data-media-captions="assets/captions/student-video.vtt"`.
4. Duplicate a complete article for another story. The `story-featured` class makes a card wider on large screens; remove it for a regular card.

Use direct image/video files (for example JPG, PNG, MP4 or WebM); a YouTube/Vimeo watch-page URL is not a direct video file. Keep local assets inside this project so the folder remains portable. Videos use native browser controls, play inline without autoplay, and pause another story's video when started. Empty media fields leave the visible template; no fake play buttons or broken images are created.

Once real content is ready, remove the corresponding `showcase-template-note` paragraph from the section. Add only student quotes and media you have permission to present, and identify an outcome accurately. No existing researcher photograph, research demonstration or competitor testimonial has been presented as a student's success story.

## Framework

Enrique Coronado, *Innovator 5.0: Integrating Design Thinking and Responsible Innovation into AI and Robotics Research Environments for Industry 5.0 and Society 5.0*. DOI: https://doi.org/10.3390/educsci16111886

The four-stage Full Diamond description on this page is an adaptation for research stays without new data collection.
