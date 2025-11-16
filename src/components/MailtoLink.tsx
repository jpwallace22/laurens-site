"use client"

import React, { PropsWithChildren, SyntheticEvent } from 'react';

interface MailtoProps extends PropsWithChildren {
  email: string;
  subject?: string;
  body?: string;
  className?: string;
}

export function MailtoLink({ email, subject = '', body = '', children = "Contact Me", className }: MailtoProps) {

  const handleClick = (e: SyntheticEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${email}?subject=${subject || ''}&body=${encodeURIComponent(body || '')}`;
  };

  return (
    <a
      href="#"
      target="_blank"
      rel="noopener"
      className={className || "inline-block py-3 mx-auto text-lg font-medium text-center text-emerald-600 bg-white rounded-md px-7 lg:px-10 lg:py-5 "}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
