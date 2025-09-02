// SocialLinks.jsx
import React from "react";

const SocialLinksDark = ({ styles, data }) => {
  return (
    <div className={` ${styles}`}>
      {data.facebook && (
        <a href={data.facebook} target="_blank">
          <img src="/Preheader/socials/facebookDark.svg" alt={"facebook"} />
        </a>
      )}
      {data.x && (
        <a href={data.x} target="_blank">
          <img src="/Preheader/socials/xDark.svg" alt={"x"} />
        </a>
      )}
      {data.instagram && (
        <a href={data.instagram} target="_blank">
          <img src="/Preheader/socials/instaDark.svg" alt={"instagram"} />
        </a>
      )}
      {data.linkedin && (
        <a href={data.linkedin} target="_blank">
          <img src="/Preheader/socials/linkedindark.svg" alt={"instagram"} />
        </a>
      )}
      {data.whatsapp && (
        <a href={`https://wa.me/${data.whatsapp}`} target="_blank">
          <img src="/Preheader/socials/whatsappDark.svg" alt={"whatsapp"} />
        </a>
      )}
    </div>
  );
};

export default SocialLinksDark;
