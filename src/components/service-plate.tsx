import Image from "next/image";
import Link from "next/link";
import { shopTime, type Service } from "@/config/services";
import { imageBySrc, serviceImage } from "@/lib/gallery";
import s from "./service-plate.module.css";

/**
 * One service as a slanted plate linking to its page. On hover (or focus) a
 * layer wipes across on the slant: the service's `plateImage` if it has one,
 * otherwise its lead photo, plain navy where it has neither yet. Drop a photo
 * into the folder and the plate picks it up on the next build.
 */
export function ServicePlate({ service, sizes }: { service: Service; sizes: string }) {
  const plate = service.plateImage ? imageBySrc(service.plateImage.src) : null;
  const image = plate ? { ...plate, position: service.plateImage?.position } : serviceImage(service);

  return (
    <Link href={`/services/${service.slug}`} className={`plate ${s.service}`}>
      <span className={s.reveal} aria-hidden>
        {image && (
          <Image
            src={image.src}
            alt=""
            fill
            sizes={sizes}
            placeholder={image.blurDataURL ? "blur" : "empty"}
            blurDataURL={image.blurDataURL}
            className={s.revealImage}
            style={{ objectPosition: image.position }}
          />
        )}
      </span>
      <span className={s.name}>{service.name}</span>
      <span className={s.line}>{service.tagline}</span>
      <span className={s.time}>Usually {shopTime(service).toLowerCase()}</span>
    </Link>
  );
}
