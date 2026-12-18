import Image from "next/image";

export function ProfileImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <div className="profile-image-frame">
      <div aria-hidden="true" className="profile-image-glow" />
      <Image
        alt={alt}
        className="profile-image"
        fill
        priority
        sizes="(max-width: 820px) 78vw, 430px"
        src={src}
      />
      <span aria-hidden="true" className="profile-image-index">
        RR <span>·</span> 01
      </span>
    </div>
  );
}
