import React from "react";
import { useNavigate } from "react-router";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { Tag } from "primereact/tag";
import type { Project } from "~/shared/projectinfo";

export default function ProjectCard({ project }: { project: Project }) {
    const navigate = useNavigate();

  return (
    <Card title={project.title} subTitle={project.date} className="h-full m-3">
      <p className="mb-3 text-sm">{project.desc}</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {project.tech.map((t: string) => (
          <Tag key={t} value={t} />
        ))}
      </div>
      <div className="flex justify-end">
        {project.url ? (
          <Button label="Live" icon="pi pi-external-link" onClick={() => window.open(project.url, '_blank')} />
        ) : (
          <Button label="Details" icon="pi pi-search" onClick={() => navigate(`/project/${project.id}`)} />
        )}
      </div>
    </Card>
  );
}
