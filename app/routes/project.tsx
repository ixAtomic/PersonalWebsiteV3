import { useParams, useNavigate } from 'react-router';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import { projectInfo } from '~/shared/projectinfo';
import { Divider } from 'primereact/divider';
import DOMPurify from 'dompurify';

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
    <div className='flex flex-col flex-1 gap-8 mt-5'>
      <div className='flex flex-row justify-between'>
        <Button icon="pi pi-arrow-left" className="p-button-text p-mr-2" onClick={() => navigate('/projects')} />
        <h1 className="text-4xl md:text-5xl font-bold">{project.title}</h1>
        { project.github ? <Button icon="pi pi-github" onClick={() => window.open(project.github, '_blank')} /> : <div></div>}
      </div>
      
      <p className="p-mb-5 text-sm text-muted">Date: {project.date}</p>
      <div className='flex flex-col gap-5 flex-1'>
        {
          project.paragraphs.map((p, i) => (
            <div key={i} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(p) }} />
          ))
        }
      </div>
      <div className="p-d-flex flex-1 p-flex-wrap gap-3 p-mb-4">
        {project.tech.map((t) => <Tag className='mr-3' key={t} value={t} />)}
      </div>
    </div>
  );
}
