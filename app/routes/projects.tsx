import React, { useState } from 'react';
import ProjectCard from '~/components/ProjectCard';
import { Carousel } from 'primereact/carousel';
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { projectInfo } from '../shared/projectinfo';

export default function Projects() {
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);

  const itemTemplate = (p: any) => {
    return (
        <ProjectCard project={p} />
    );
  };

  const responsiveOptions = [
    { breakpoint: '1024px', numVisible: 3, numScroll: 1 },
    { breakpoint: '768px', numVisible: 2, numScroll: 1 },
    { breakpoint: '560px', numVisible: 1, numScroll: 1 }
  ];

  return (
    <>
        <Carousel value={projectInfo} itemTemplate={itemTemplate} numVisible={3} numScroll={1} className="p-shadow-2" responsiveOptions={responsiveOptions} circular />

        <Dialog header={selected?.title ?? 'Project'} visible={visible} style={{ width: '50vw' }} onHide={() => setVisible(false)} maximizable>
          {selected && (
            <div>
              <p className="p-mb-3">{selected.desc}</p>
              <div className="p-d-flex p-flex-wrap p-gap-2 p-mb-3">
                {selected.tech.map((t: string) => <Button key={t} label={t} className="p-button-text" />)}
              </div>
              {selected.url && <Button label="Open" icon="pi pi-external-link" onClick={() => window.open(selected.url, '_blank')} />}
            </div>
          )}
        </Dialog>
        <Carousel value={projectInfo} itemTemplate={itemTemplate} numVisible={3} numScroll={1} className="p-shadow-2" responsiveOptions={responsiveOptions} circular />
    </>
  );
}
