import Image from "next/image";

const photos = [
  ["gallery-1.png", "Newman with the Lipaworld team"],
  ["gallery-2.png", "Newman relaxing in a light-filled studio"],
  ["gallery-3.png", "Newman speaking at an event"],
  ["gallery-4.png", "Portrait of Newman in a neutral outfit"],
  ["gallery-5.png", "Newman's desk and design workspace"],
  ["gallery-6.png", "Newman at a basketball court"],
  ["gallery-7.png", "Portrait of Newman in a hoodie"],
  ["gallery-8.png", "A glasshouse visited by Newman"],
  ["gallery-9.png", "Newman with friends"],
  ["gallery-10.png", "Newman outdoors"],
  ["gallery-11.png", "A personal moment from Newman's life"],
] as const;

export function AboutPhotoTicker() {
  return <section className="f-gallery about-gallery-ticker" aria-label="A collection of moments from Newman's life">
    <div className="f-gallery-track">
      {[...photos, ...photos].map(([src, alt], index) => <figure className={`gallery-item size-${index % 6 + 1}`} key={`${src}-${index}`}>
        <Image src={`/images/about/${src}`} alt={index < photos.length ? alt : ""} aria-hidden={index >= photos.length} width={350} height={500} priority={index < 5} />
      </figure>)}
    </div>
  </section>;
}
