import React, { type HTMLAttributes } from "react";
import { useNavigate } from "react-router";
import { Card, type CardPassThroughOptions } from "primereact/card";
import { Button } from "primereact/button";
import { Tag } from "primereact/tag";
import type { Project } from "~/shared/projectinfo";
import { Divider } from "primereact/divider";
import { classNames } from "primereact/utils";

export default function ProjectCard({ project }: { project: Project }) {
    const navigate = useNavigate();

    const options: CardPassThroughOptions = {
        body: {
            style: { display: 'flex', flexDirection: 'column' }
        },
        content: {
            style: { flexGrow: 1 }
        },
        footer: {
            style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' }
        }
    }

    const footer = (
        <>
            {project.url ? (
                <Button label="Live" icon="pi pi-external-link" onClick={() => window.open(project.url, '_blank')} />
            ) : <Divider />}

            <div className="flex flex-1 justify-end">
                <Button label="Details" icon="pi pi-search" onClick={() => navigate(`/project/${project.id}`)} />
            </div>
        </>
    );

    return (
        <Card title={project.title} pt={options} subTitle={project.date} footer={footer} className="h-full m-3 flex">
            <p className="mb-3 text-sm">{project.desc}</p>
            <div className="flex flex-wrap gap-2 mb-3">
                {project.tech.map((t: string) => (
                <Tag key={t} value={t} />
                ))}
            </div>
        </Card>
    );
}
