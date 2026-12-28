import type { ReactNode, RefObject } from 'react';
import {
  getEmailLinkProps,
  portfolioLinks,
  featuredProjects,
  experienceEntries,
} from './portfolio/portfolio.data';

type PortraitCvViewerProps = {
  cvUrl: string;
  active: boolean;
  windowRef: RefObject<HTMLElement | null>;
  mobileBackButton?: ReactNode;
};

export default function PortraitCvViewer({
  cvUrl,
  active,
  windowRef,
  mobileBackButton,
}: PortraitCvViewerProps) {
  return (
    <section
      ref={windowRef}
      tabIndex={-1}
      className="portrait-cv-window"
      aria-label="Angelo Palpalatoc CV viewer"
      aria-hidden={!active}
      inert={!active}
    >
      <header className="portrait-cv-toolbar">
        <div className="portrait-cv-left">
          {mobileBackButton}
          <div className="portrait-cv-file">
            <span className="portrait-cv-dot" aria-hidden="true" />
            <span className="portrait-cv-filename">Angelo-Palpalatoc-CV.pdf</span>
            <span className="portrait-cv-filename-short" aria-hidden="true">
              CV
            </span>
          </div>
        </div>
        <div className="portrait-cv-actions">
          <a
            className="portrait-cv-icon-action"
            href={cvUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Open CV PDF in a new tab"
            title="Open PDF in a new tab"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" focusable="false">
              <path d="M6.5 3.5H3.5V12.5H12.5V9.5M9.5 3.5H12.5V6.5M12.5 3.5L7.5 8.5" />
            </svg>
          </a>
          <a
            className="portrait-cv-icon-action portrait-cv-download-icon"
            href={cvUrl}
            download="Angelo-Palpalatoc-CV.pdf"
            aria-label="Download Angelo Palpalatoc CV PDF"
            title="Download CV PDF"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" focusable="false">
              <path d="M8 2.5V10.5M4.8 7.5L8 10.7L11.2 7.5M3 13H13" />
            </svg>
          </a>
        </div>
      </header>

      <div className="portrait-cv-scroll" tabIndex={active ? 0 : -1} aria-label="CV document">
        <article className="portrait-cv-sheet">
          <header className="cv-doc-header">
            <h1>ANGELO C. PALPALATOC</h1>
            <div className="cv-doc-meta">Santa Maria, Bulacan, Philippines</div>
            <div className="cv-doc-meta">
              <a {...getEmailLinkProps()}>{portfolioLinks.emailAddress}</a>
              <span> | </span>
              <a
                href="https://www.linkedin.com/in/angelo-palpalatoc-66baa8329/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn Profile
              </a>
              <span> | </span>
              <a href="https://github.com/Angelo-Palpalatoc" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <span> | </span>
              <a href="https://angelo-palpalatoc.vercel.app/" target="_blank" rel="noreferrer">
                Portfolio
              </a>
            </div>
          </header>

          <section className="cv-doc-section">
            <h2>Summary</h2>
            <p>
              Full-stack software engineer with one year of remote experience building real-time
              chat and insurance claims tools for a US team. I build React and TypeScript
              interfaces, integrate Python and FastAPI services, and test document workflows from
              upload to review.
            </p>
          </section>

          <section className="cv-doc-section">
            <h2>Education</h2>
            <div className="cv-doc-entry">
              <div className="cv-doc-row">
                <span className="cv-doc-org">POLYTECHNIC UNIVERSITY OF THE PHILIPPINES</span>
                <span className="cv-doc-date">Santa Maria, Bulacan</span>
              </div>
              <div className="cv-doc-row">
                <span className="cv-doc-role">Bachelor of Science in Computer Engineering</span>
                <span className="cv-doc-date">2021 – 2025</span>
              </div>
              <ul>
                <li>Cum Laude</li>
                <li>Champion at Arduino Crafting (Robotics) | 2025</li>
                <li>1st Place at Arduino Crafting (Robotics) | 2024</li>
              </ul>
            </div>
          </section>

          <section className="cv-doc-section">
            <h2>Experience</h2>
            <div className="cv-doc-entry">
              <div className="cv-doc-row">
                <span className="cv-doc-org">ALLY PUBLIC ADJUSTING</span>
                <span className="cv-doc-date">
                  {
                    experienceEntries.find((entry) => entry.company.startsWith('Ally Public'))
                      ?.dates
                  }
                </span>
              </div>
              <div className="cv-doc-role">Software Engineering (Freelance)</div>
              <ul>
                <li>
                  Owned and shipped responsive React &amp; TypeScript frontend views (10+ workspace
                  pages, 19 custom data hooks, and Jotai global state) for a real-time chat and
                  insurance claims document workspace.
                </li>
                <li>
                  Built end-to-end user workflows including multi-claim switching, multi-channel
                  file &amp; ZIP archive uploads, 30-day soft-delete recovery, per-claim Action
                  Plans, and an editable Letter Builder auto-filled from extracted claim data.
                </li>
                <li>
                  Contributed across FastAPI Portal API routes, SQLAlchemy PostgreSQL models, and
                  async data helpers while optimizing reusable components and asset handling for
                  fast load times.
                </li>
                <li>
                  Utilized AI-assisted programming tools alongside disciplined self-reviews and
                  testing before commits to accelerate delivery while maintaining code quality.
                </li>
              </ul>
            </div>

            <div className="cv-doc-entry">
              <div className="cv-doc-row">
                <span className="cv-doc-org">HOOLI SOFTWARE</span>
                <span className="cv-doc-date">August – October 2024</span>
              </div>
              <div className="cv-doc-role">Software Engineer Intern (US-Based)</div>
              <ul>
                <li>
                  Developed a responsive web application using React and TypeScript and transformed
                  Figma UI/UX designs into functional, visually consistent interfaces across
                  devices.
                </li>
                <li>
                  Collaborated in an agile team environment, using Git for version control and
                  participating in sprint planning and code reviews.
                </li>
              </ul>
            </div>

            <div className="cv-doc-entry">
              <div className="cv-doc-row">
                <span className="cv-doc-org">HOOLI SOFTWARE</span>
                <span className="cv-doc-date">August – September 2023</span>
              </div>
              <div className="cv-doc-role">Software Engineer Intern (US-Based)</div>
              <ul>
                <li>
                  Completed a 1-month intensive training program, building foundational skills in
                  the company’s tech stack (React, TypeScript, HTML, CSS), and resolved minor to
                  moderate design implementation issues.
                </li>
                <li>
                  Collaborated with senior developers, receiving guidance and feedback to improve
                  coding practices and project workflow.
                </li>
              </ul>
            </div>
          </section>

          <section className="cv-doc-section">
            <h2>Selected projects</h2>
            {featuredProjects.slice(0, 3).map((project) => (
              <div className="cv-doc-entry" key={project.id}>
                <div className="cv-doc-row">
                  <span className="cv-doc-org">{project.name}</span>
                  <span className="cv-doc-date">2026</span>
                </div>
                <p>{project.summary}</p>
              </div>
            ))}
          </section>

          <section className="cv-doc-section">
            <h2>Skills &amp; Certifications</h2>
            <div className="cv-doc-skills">
              <div className="cv-doc-skills-label">Technical:</div>
              <div className="cv-doc-skills-body">
                <p>
                  <strong>Languages:</strong> HTML5, CSS3, JavaScript (ES6+), TypeScript, Python,
                  Kotlin
                </p>
                <p>
                  <strong>Frontend:</strong> React, Redux, Jotai, Tailwind CSS, Compose
                  Multiplatform
                </p>
                <p>
                  <strong>Backend:</strong> FastAPI, REST API design, Server-Sent Events
                </p>
                <p>
                  <strong>Data:</strong> PostgreSQL, Relational data modeling
                </p>
                <p>
                  <strong>AI / Documents:</strong> AI document-extraction integration, Streaming
                  chat, ML Kit OCR
                </p>
                <p>
                  <strong>Tools:</strong> Git, GitHub, Bitbucket, NPM, Vite, Vitest, Docker, Figma,
                  Jira
                </p>
                <p>
                  <strong>Performance:</strong> Code splitting, Lazy loading, Asset and page-load
                  optimization
                </p>
              </div>

              <div className="cv-doc-skills-label">Soft Skills:</div>
              <div className="cv-doc-skills-body">
                Communication &amp; Collaboration, Problem-Solving &amp; Analytical Thinking,
                Creativity, Systematic Thinking, Time Management, Resourcefulness, Attention to
                Detail, Adaptability &amp; Continuous Learning
              </div>

              <div className="cv-doc-skills-label">Certifications:</div>
              <div className="cv-doc-skills-body">
                Passed ISC2 Cybersecurity, Civil Service Eligible
              </div>
            </div>
          </section>

          <section className="cv-doc-section">
            <h2>Character Reference</h2>
            <p>Available upon request.</p>
          </section>
        </article>
      </div>
    </section>
  );
}
