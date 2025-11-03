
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
      <img
        src={item.itemImageSrc}
        alt={item.alt}
        className="h-64 w-full object-cover md:h-96"
      />
    );
  };

  return (
    <section
      id="welcome"
      className="flex flex-col-reverse items-center gap-10 text-center md:flex-row md:items-stretch md:gap-12 md:text-left"
    >
      <div className="flex flex-1 flex-col items-center md:items-start">
        <h1 className="text-4xl font-bold sm:text-5xl">Jared Sauve</h1>
        <h2
          style={{ color: 'var(--text-color-secondary)' }}
          className="mt-2 text-lg text-indigo-600 dark:text-indigo-300 sm:text-xl md:text-2xl"
        >
          Full-Stack Software Engineer
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed sm:text-lg">
          Building secure, scalable web apps with .NET and Rust. I focus on robust architecture, automation, and observable
          systems.
        </p>
        <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:justify-center md:justify-start">
          <Button
            label="View Projects"
            icon="pi pi-briefcase"
            className="w-full sm:w-auto"
            onClick={() => navigate('/projects')}
          />
          <a
            href="/Jared_Sauve_Resume.pdf"
            download
            aria-label="Download Jared Sauve Resume"
            className="w-full sm:w-auto"
          >
            <Button label="Download Resume" icon="pi pi-download" className="w-full p-button-secondary sm:w-auto" />
          </a>
        </div>
      </div>

      <div className="flex w-full max-w-xl flex-1 overflow-hidden rounded-2xl shadow-lg md:max-w-none">
        <Galleria
          className="w-full"
          showThumbnails={false}
          showIndicators
          value={galleryItems}
          circular
          autoPlay
          transitionInterval={4000}
          item={itemTemplate}
        />
      </div>
    </section>
  );
}
