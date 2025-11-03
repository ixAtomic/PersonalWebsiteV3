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
    <section className="space-y-6">
      <header className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold sm:text-4xl">Featured Projects</h1>
        <p className="mx-auto max-w-2xl text-sm text-gray-600 dark:text-gray-300 sm:text-base">
          Explore a curated collection of applications, automation, and tooling that highlight my experience building resilient
          products.
        </p>
      </header>

      <Carousel
        value={projectInfo}
        itemTemplate={itemTemplate}
        numVisible={3}
        numScroll={1}
        className="project-carousel"
        responsiveOptions={responsiveOptions}
        circular
        showIndicators
        pt={{
          content: { className: 'py-4' },
        }}
      />

      <Dialog
        header={selected?.title ?? 'Project'}
        visible={visible}
        className="w-full max-w-2xl"
        onHide={() => setVisible(false)}
        maximizable
        breakpoints={{ '960px': '75vw', '640px': '95vw' }}
      >
        {selected && (
          <div className="space-y-4">
            <p>{selected.desc}</p>
            <div className="flex flex-wrap gap-2">
              {selected.tech.map((t: string) => (
                <Button key={t} label={t} className="p-button-text" />
              ))}
            </div>
            {selected.url && (
              <Button label="Open" icon="pi pi-external-link" onClick={() => window.open(selected.url, '_blank')} />
            )}
          </div>
        )}
      </Dialog>
    </section>
  );
}
