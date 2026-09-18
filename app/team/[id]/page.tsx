import React from "react";
import { notFound } from "next/navigation";
import PageBanner from "../../components/common/PageBanner";
import TeamMemberDetails from "../../components/TeamMemberDetails";
import data from "../../../data/data.json";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function TeamMemberPage({ params }: PageProps) {
  const resolvedParams = await params;
  const { teamSection } = data.categories.RankPilot.sections.TeamPage.variants.RankPilotTeamPage1;
  const member = teamSection.members.find((m: any) => m.id === resolvedParams.id);

  if (!member) {
    notFound();
  }

  const breadcrumbs = [
    { label: "Home", url: "/" },
    { label: "Our Team", url: "/team" },
    { label: member.name, url: `/team/${member.id}` }
  ];

  return (
    <main className="min-h-screen bg-white">
      <PageBanner 
        title="Our Team"
        breadcrumbs={breadcrumbs}
      />
      <TeamMemberDetails member={member} />
    </main>
  );
}
