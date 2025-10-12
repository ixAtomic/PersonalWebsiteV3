import { useParams, useNavigate } from 'react-router';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import { projectInfo } from '~/shared/projectinfo';

export default function ProjectPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projectInfo.find((p) => p.id === id);

  if (!project) {
    return (
      <main className="p-mt-6 p-p-4">
        <h2>Project not found</h2>
        <Button label="Back" onClick={() => navigate('/projects')} />
      </main>
    );
  }

  return (
    <main className="p-mt-6 p-p-4">
      <h1 className="p-mb-2">{project.title}</h1>
      <p className="p-mb-3 text-sm text-muted">{project.date}</p>
      <p className="p-mb-4">{project.desc}</p>
      <div className="p-d-flex p-flex-wrap p-gap-2 p-mb-4">
        {project.tech.map((t) => <Tag key={t} value={t} />)}
      </div>
      {project.github && <Button label="Open Project" icon="pi pi-external-link" onClick={() => window.open(project.github, '_blank')} />}
      <div className="p-mt-4">
        <Button label="Back to Projects" onClick={() => navigate('/projects')} />
      </div>
    </main>
  );
}
