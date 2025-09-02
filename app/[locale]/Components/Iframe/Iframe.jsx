import React from "react";

export default function Iframe() {
  return (
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.8344014928657!2d46.75888777519813!3d24.801123377968104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2efe8353dd9179%3A0x46ee7c589680e313!2sAl%20Cheikh%20Hasan%20Ibn%20Hussein%20Ibn%20Ali%2C%20Riyadh%20Saudi%20Arabia!5e0!3m2!1sen!2seg!4v1728545676334!5m2!1sen!2seg"
      className="w-full h-[305px]"
      style={{ borderRadius: "8px" }}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  );
}
