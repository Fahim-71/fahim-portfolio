import { Code2, Database, Layers, Layout, Server, Wrench } from 'lucide-react';
import { SKILL_GROUPS, SkillGroup } from '../data/resumeData';

function SkillIcon({ name }: { name: SkillGroup['iconName'] }) {
  const cls = 'w-4 h-4 text-[#71717A] dark:text-[#A1A1AA]';
  switch (name) {
    case 'code':
      return <Code2 className={cls} strokeWidth={1.6} />;
    case 'layout':
      return <Layout className={cls} strokeWidth={1.6} />;
    case 'server':
      return <Server className={cls} strokeWidth={1.6} />;
    case 'database':
      return <Database className={cls} strokeWidth={1.6} />;
    case 'wrench':
      return <Wrench className={cls} strokeWidth={1.6} />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.6} />;
  }
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <p className="text-[13px] font-normal text-[#71717A] dark:text-[#A1A1AA]">
        Skills
      </p>
      <h2 className="mt-2 text-3xl sm:text-[2.6rem] font-normal tracking-[-0.03em] leading-[1.12] text-[#111111] dark:text-white">
        Six areas, core stack.
      </h2>

      {/* Bento card grid matching Screenshot 4 */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.id}
            className={`rounded-2xl bg-[#F5F5F6] dark:bg-[#141417] border border-black/[0.03] dark:border-white/[0.06] p-6 flex flex-col justify-between ${
              group.wide ? 'lg:col-span-2' : ''
            }`}
          >
            <div>
              <div className="mb-3" aria-hidden="true">
                <SkillIcon name={group.iconName} />
              </div>
              <h3 className="text-[12.5px] font-normal text-[#71717A] dark:text-[#A1A1AA]">
                {group.category}
              </h3>
            </div>

            <ul
              className={`mt-4 ${
                group.wide
                  ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2'
                  : 'space-y-2'
              }`}
            >
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="text-[14px] font-normal text-[#111111] dark:text-zinc-100 leading-snug"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
