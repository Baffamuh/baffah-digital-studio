import { Section, SectionHeading } from "@/components/site/section";

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string | null;
};

export function Team({ members }: { members: TeamMember[] }) {
  if (!members.length) return null;
  return (
    <Section id="team">
      <SectionHeading eyebrow="Our team" title="The people behind the work" />
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <li key={member.id} className="rounded-xl border bg-card p-6">
            {member.image ? (
              <img
                src={member.image}
                alt={member.name}
                loading="lazy"
                className="mb-5 size-24 rounded-full object-cover"
              />
            ) : null}
            <h3 className="text-lg font-semibold break-words">{member.name}</h3>
            {member.role ? <p className="text-sm font-medium text-primary">{member.role}</p> : null}
            {member.bio ? (
              <p className="mt-3 text-sm leading-relaxed break-words text-muted-foreground">
                {member.bio}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
