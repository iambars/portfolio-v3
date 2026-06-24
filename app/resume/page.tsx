export default function ResumePage() {
  return (
    <main className="mx-auto max-w-3xl bg-white px-6 py-6 text-sm text-gray-900 print:px-0 print:py-0 print:text-sm">
      {/* Header */}
      <header className="text-center">
        <h1 className="text-3xl font-bold">John Bars Quipia</h1>

        <div className="mt-1 flex flex-wrap justify-center gap-x-2 text-gray-600">
          <span>Makati City</span>
          <span>|</span>
          <span>0998 597 2935</span>
          <span>|</span>
          <a href="mailto:johnbars.dev@gmail.com">johnbars.dev@gmail.com</a>
          <span>|</span>
          <a
            href="https://github.com/iambars"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/iambars
          </a>
        </div>
      </header>

      <hr className="my-2 border-gray-200" />

      {/* Summary */}
      <section className="mb-4">
        <h2 className="mb-1 text-base font-semibold">Professional Summary</h2>

        <p className="leading-relaxed text-gray-700">
          Frontend Developer with experience building responsive web
          applications using React, Next.js, and TypeScript. Focused on creating
          clean, scalable, and user-centered solutions across the stack.
        </p>
      </section>

      {/* Skills */}
      <section className="mb-4">
        <h2 className="mb-1 text-base font-semibold">Technical Skills</h2>

        <div className="space-y-1 text-gray-700">
          <p>
            <b>Frontend:</b> React, Next.js, TypeScript, JavaScript, Tailwind
            CSS
          </p>

          <p>
            <b>Backend:</b> Node.js, Mongoose, Prisma, PostgreSQL, REST APIs
          </p>

          <p>
            <b>State Management:</b> Zustand, Redux Toolkit Query
          </p>

          <p>
            <b>Tools:</b> Git, GitHub, Postman, VS Code
          </p>
        </div>
      </section>

      {/* Experience */}
      <section className="mb-4">
        <h2 className="mb-1 text-base font-semibold">Work Experience</h2>

        <div className="space-y-4">
          <div>
            <p className="font-medium">
              Associate Software Engineer — Accenture Philippines
            </p>

            <p className="text-gray-600">
              Mandaluyong City | Jul 2024 – Oct 2025
            </p>

            <ul className="ml-4 list-disc text-gray-700">
              <li>
                Provided technical support for Microsoft 365 applications,
                resolving user issues and ensuring service continuity.
              </li>

              <li>
                Investigated and documented technical incidents, delivering
                clear resolution steps for recurring issues.
              </li>

              <li>
                Completed Workday Core Integrations training covering data
                transformation, business processes, and integration design.
              </li>
            </ul>
          </div>

          <div>
            <p className="font-medium">
              Sales Executive — VPD Business Solutions Inc.
            </p>

            <p className="text-gray-600">Quezon City | Feb 2024 – May 2024</p>

            <ul className="ml-4 list-disc text-gray-700">
              <li>
                Demonstrated SaaS platform features to prospective clients and
                gathered product feedback.
              </li>

              <li>
                Conducted usability testing and collaborated with the
                development team to improve product experience.
              </li>

              <li>
                Handled client documentation, contract processing, and
                administrative support for sales operations.
              </li>
            </ul>
          </div>

          <div>
            <p className="font-medium">
              Depot Engineer — Prime @ Technology Specialist Inc.
            </p>

            <p className="text-gray-600">
              Mandaluyong City | Feb 2020 – Apr 2022
            </p>

            <ul className="ml-4 list-disc text-gray-700">
              <li>
                Diagnosed and resolved hardware and software issues for
                Automated Teller Machines (ATMs).
              </li>

              <li>
                Performed troubleshooting, maintenance, and technical
                documentation.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="mb-4">
        <h2 className="mb-1 text-base font-semibold">Projects</h2>

        <div className="space-y-2">
          <div>
            <p className="font-medium">
              WorkPulse –
              <a
                className="ml-2 underline"
                href="https://workpulse-iambars.vercel.app"
              >
                workpulse-iambars.vercel.app
              </a>
            </p>

            <ul className="ml-4 list-disc space-y-0 text-gray-700">
              <li>
                Built an attendance and workforce management platform with
                authentication and shift scheduling.
              </li>

              <li>Implemented Google OAuth and credential-based login.</li>

              <li>
                Automated attendance tracking, work-hour computation, and
                overtime calculation.
              </li>
            </ul>
          </div>

          <div>
            <p className="font-medium">
              DevFlow –
              <a
                className="ml-2 underline"
                href="https://devflow-bars.vercel.app"
              >
                devflow-bars.vercel.app
              </a>
            </p>

            <ul className="ml-4 list-disc text-gray-700">
              <li>
                Built a full-stack Q&A platform using Next.js, React, Tailwind
                CSS, Zustand, RTK Query, and Mongoose.
              </li>

              <li>
                Implemented authentication, API integration, and form
                validation.
              </li>

              <li>
                Managed client and server state using Zustand and Redux Toolkit
                Query.
              </li>
            </ul>
          </div>

          <div>
            <p className="font-medium">
              Portfolio Website –
              <a className="ml-2 underline" href="https://iambars.vercel.app">
                iambars.vercel.app
              </a>
            </p>

            <p className="text-gray-700">
              Built a responsive personal portfolio using React, Next.js, and
              Tailwind CSS focused on accessibility, performance, and reusable
              components.
            </p>
          </div>
        </div>
      </section>

      {/* Education */}
      <section>
        <h2 className="mb-1 text-base font-semibold">Education</h2>

        <p className="font-medium">
          Bachelor of Science in Electrical Engineering — Bicol University
        </p>

        <p className="text-gray-700">
          Legazpi City | 2014–2019 | DOST-SEI Scholar
        </p>
      </section>
    </main>
  );
}
