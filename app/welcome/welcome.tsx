
import { Button } from "primereact/button";
import { Galleria } from 'primereact/galleria';
import { useNavigate } from "react-router";
import imgSeattle from './gallery/Seattle.JPG';
import imgColumbus from './gallery/Columbus.JPG';
import imgNeedle from './gallery/TheNeedle.JPEG';

export function Welcome() {
  const navigate = useNavigate();

  const galleryItems = [
    { itemImageSrc: imgColumbus, thumbnailImageSrc: imgColumbus, alt: 'Columbus' },
    { itemImageSrc: imgSeattle, thumbnailImageSrc: imgSeattle, alt: 'Seattle' },
    { itemImageSrc: imgNeedle, thumbnailImageSrc: imgNeedle, alt: 'The Needle' },
  ];

  const itemTemplate = (item: any) => {
    return (
      <img src={item.itemImageSrc} alt={item.alt} className="w-full h-auto md:h-auto object-cover rounded-md shadow-sm" />
    );
  };

  return (
    <>
      <section id="welcome" className="flex flex-row flex-1 md:flex-row md:items-center gap-6">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold">Jared Sauve</h1>
          <h2 style={{color: 'var(--text-color-secondary)'}} className="text-xl md:text-2xl text-indigo-600 dark:text-indigo-300 mt-2">Full-Stack Software Engineer</h2>
          <p className="mt-4 max-w-2xl">Building secure, scalable web apps with .NET and Rust. I focus on robust architecture, automation, and observable systems.</p>
          <div className="mt-6 flex gap-4">
            <Button label="View Projects" icon="pi pi-briefcase" onClick={() => navigate('/projects')} />
            <a href="/Jared_Sauve_Resume.pdf" download aria-label="Download Jared Sauve Resume" className="inline-block">
              <Button label="Download Resume" icon="pi pi-download" className="p-button-secondary" />
            </a>
          </div>
        </div>

        <Galleria className="flex-1" showThumbnails={false} value={galleryItems} circular autoPlay transitionInterval={4000} item={itemTemplate} />
      </section>
    </>
  );
}
