import Image from "next/image";
import React from "react";

const ImageBanner = () => {
  const USER_IMG = "/images/user.png";

  return (
    <section className="w-full container-responsive-xl mx-auto !my-8 sm:!my-12 lg:!my-16">
      <div className="relative w-full min-h-[320px] h-[62vh] max-h-[760px] overflow-hidden rounded-lg bg-[var(--color-sky)] sm:min-h-[420px] lg:min-h-[780px]">
        <Image
          src={USER_IMG}
          fill
          alt="user_img"
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1880px"
          className="object-cover object-center"
        />
      </div>
    </section>
  );
};

export default ImageBanner;