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
            className: 'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'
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
        <Card
            title={project.title}
            pt={options}
            subTitle={project.date}
            footer={footer}
            className="m-2 flex h-full flex-col gap-4 rounded-2xl shadow-sm"
        >
            <p className="text-sm leading-relaxed md:text-base">{project.desc}</p>
            <div className="flex flex-wrap gap-2">
                {project.tech.map((t: string) => (
                <Tag key={t} value={t} />
                ))}
            </div>
        </Card>
    );
}
