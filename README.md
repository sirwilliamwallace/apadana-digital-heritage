# Parseh | Digital Heritage

### Rediscovering the Achaemenid Empire through technology.
<p align="center">
  <img src="./derafsh-e-shahbaz.png" 
       alt="Derafsh-e Shahbaz — Achaemenid imperial standard reconstruction" 
       width="650">
</p>

<h1 align="center">PARSEH | پارسه</h1>

<h3 align="center">Digital Heritage</h3>

<p align="center">
  <em>Rediscovering the Achaemenid Empire through technology.</em>
</p>

---

Parseh is an independent digital heritage platform dedicated to the history, architecture, material culture and civilisation of Achaemenid Persia (c. 550–330 BCE).

Built on a custom WordPress architecture, Parseh combines historical research, museum collections and interactive digital experiences within a responsive, accessible web platform.

**[Explore the live museum](https://sirwilliamwallace.github.io/apadana-digital-heritage/)**

![Version](https://img.shields.io/badge/version-1.0-gold)
![WordPress](https://img.shields.io/badge/CMS-WordPress-21759B)
![PHP](https://img.shields.io/badge/backend-PHP-777BB4)
![Docker](https://img.shields.io/badge/infrastructure-Docker-2496ED)
![Deployment](https://img.shields.io/badge/deployment-GitHub%20Pages-181717)

---

## Museum Experiences

| Experience | Description |
|---|---|
| Imperial Archive | Historical records, rulers, cities and monuments |
| Imperial Treasury | Searchable collection of 30 museum artefacts |
| Imperial Atlas | Interactive geography and historical chronology |
| Architecture of Empire | Architectural studies, interactive hotspots and rotatable models |
| Behind Palace Walls | Six immersive exhibitions exploring Achaemenid civilisation |
| Voices of the Empire | Primary historical sources and an interactive Old Persian sign explorer |

## Technical Architecture

Parseh separates its editorial environment from its public presentation layer.

```mermaid
flowchart TD
    A[Docker Environment] --> B[WordPress CMS]
    B --> C[APADANA Custom Theme]
    B --> D[Imperial Archive Plugin]
    E[Museum Open Access API] --> D
    C --> F[Static Generation]
    D --> F
    F --> G[Quality Assurance]
    G --> H[GitHub Pages]
```

### Technology Stack

| Layer | Technologies |
|---|---|
| Content management | WordPress |
| Backend | PHP, SQL |
| Frontend | HTML5, CSS3, JavaScript, SVG |
| Infrastructure | Docker, Linux, Apache |
| Data integration | Museum Open Access API, JSON |
| Deployment | Simply Static, Git, GitHub Pages |
| Quality assurance | Automated regression tests, browser testing, manual review |

## Engineering Features

- Custom APADANA WordPress theme.
- Independent Imperial Archive content-management plugin.
- Five custom WordPress post types.
- Automated museum metadata retrieval and image ingestion.
- Client-side global search and collection filtering.
- Interactive geographical and chronological visualisations.
- Rotatable architectural study models.
- Responsive layouts and keyboard navigation.
- Locally hosted assets and static-compatible functionality.
- Search engine metadata, XML sitemap and custom error pages.

## Project Metrics

| Metric | Result |
|---|---:|
| Static HTML documents | 78 |
| Museum artefacts | 30 |
| Immersive exhibitions | 6 |
| Historical exhibition chapters | 24 |
| Architectural studies | 4 |
| Interactive architectural hotspots | 16 |
| Atlas locations | 7 |
| Old Persian encoded characters | 50 |

## Quality Assurance

The release candidate underwent an independent technical audit covering functionality, security, accessibility, performance and deployment readiness.

| Verification | Result |
|---|---:|
| Independent browser checks | 231/231 passed |
| HTTP route tests | 161/161 passed |
| Static resource references checked | 3,757 |
| PHP syntax checks | 25/25 passed |
| Museum object public-domain checks | 30/30 passed |
| Broken internal references | 0 |

Accessibility features include keyboard navigation, reduced-motion support, responsive reflow and JavaScript-free alternatives.

Formal accessibility certification and professional archaeological peer review are not claimed.

## Deployment and Security

The public website is served as static content through GitHub Pages.

The WordPress administration environment, database, credentials and private editorial infrastructure remain separate from the public deployment.

This architecture reduces the public attack surface while eliminating recurring server-hosting costs.

This repository contains the public static deployment. The WordPress development environment and its source components are maintained separately.

## Historical Sources

The museum draws on established cultural and academic resources, including:

- Metropolitan Museum of Art
- Encyclopaedia Iranica
- UNESCO World Heritage Centre
- University of Chicago
- Cuneiform Digital Library Initiative

Individual historical records provide relevant references and image attributions.

## Intellectual Property

Museum photographs, documentary materials and third-party assets remain subject to their respective licences and attribution requirements.

Artistic impressions are identified within the museum.

## Developer

**Amirhossein Shekooh**

BSc Cybersecurity — First Class Honours  
York St John University  
Computer Science Undergraduate Final Project Prize, 2026

Interests: cybersecurity, software development, digital infrastructure, data engineering and digital heritage.

[GitHub](https://github.com/sirwilliamwallace)

---

*Preserving the past through the technology of the present.*
