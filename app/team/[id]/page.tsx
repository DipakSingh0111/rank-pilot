import React from "react";
import { notFound } from "next/navigation";
import PageBanner from "../../components/common/PageBanner";
import TeamMemberDetails from "../../components/TeamMemberDetails";
import { site } from "@/data";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function TeamMemberPage({ params }: PageProps) {
  const resolvedParams = await params;
  const { teamSection } = site.teamPage;
  const member = teamSection.members.find((m: any) => m.id === resolvedParams.id);

  if (!member) {
    notFound();
  }

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Our Team", href: "/team" },
    { label: member.name, href: `/team/${member.id}` }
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
