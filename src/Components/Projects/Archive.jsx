const archiveData = [
  {
    year: "2022",
    title: "Harvard Business School Design System",
    madeAt: "Upstatement",
    builtWith: ["Storybook", "React", "TypeScript"],
    link: "#",
  },
  {
    year: "2022",
    title: "Threadable",
    madeAt: "Upstatement",
    builtWith: ["React Native", "Ruby on Rails", "Firebase"],
    link: "#",
  },
  {
    year: "2021",
    title: "Koala Health",
    madeAt: "Upstatement",
    builtWith: ["Next.js", "TypeScript", "Redux", "Stripe"],
    link: "#",
  },
  {
    year: "2020",
    title: "The 19th News",
    madeAt: "Upstatement",
    builtWith: ["WordPress", "PHP", "JS"],
    link: "#",
  },
];

export default function Archive() {
  return (
    <section className="text-[var(--light-col)] px-6 md:px-20 py-24">
      <h1 className="text-4xl md:text-6xl font-bold text-[var(--text-lighter)]">
        Archive
      </h1>
      <p className="mt-4 text-[var(--light-col)] font-mono text-sm">
        A big list of things I’ve worked on
      </p>

      <div className="mt-16 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-left text-sm font-mono text-[var(--light-col)] border-b border-slate-700">
              <th className="py-3 pr-4">Year</th>
              <th className="py-3 pr-4">Title</th>
              <th className="py-3 pr-4 hidden md:table-cell">
                Made at
              </th>
              <th className="py-3 pr-4 hidden lg:table-cell">
                Built with
              </th>
              <th className="py-3 text-right">Link</th>
            </tr>
          </thead>

          <tbody>
            {archiveData.map((item, idx) => (
              <tr
                key={idx}
                className="border-b border-slate-800 hover:bg-[var(--common-dark-bg)]/20 transition"
              >
                <td className="py-4 pr-4 font-mono text-[var(--light-col)] text-sm">
                  {item.year}
                </td>

                <td className="py-4 pr-4 text-[var(--light-col)] font-semibold">
                  {item.title}
                </td>

                <td className="py-4 pr-4 hidden md:table-cell">
                  {item.madeAt}
                </td>

                <td className="py-4 pr-4 hidden lg:table-cell">
                  <ul className="flex flex-wrap gap-2">
                    {item.builtWith.map((tech, i) => (
                      <li
                        key={i}
                        className="text-xs font-mono bg-[var(--common-dark-bg)] text-[var(--light-col)] px-2 py-1 rounded"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </td>

                <td className="py-4 text-right">
                  <a
                    href={item.link}
                    className="text-[var(--light-col)] hover:text-[var(--light-col)] transition"
                    aria-label="External link"
                  >
                    ↗
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
