"use client";
import React from "react";
import Link from "next/link";

export const renderRichText = (text) => {
  if (typeof text !== "string") return text;

  const parts = [];

  const pattern = /(<a\s+href="[^"]*"[^>]*>.*?<\/a>)|(<[^<>]+>)/gi;
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    // Push text before match
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    if (match[1]) {
      // Handle <a> tag
      const linkMatch = /<a\s+href="([^"]*)"[^>]*>(.*?)<\/a>/i.exec(match[1]);

      if (linkMatch) {
        let href = linkMatch[1];
        const linkText = linkMatch[2];

        const isInternal = href.startsWith("/");
        const isEmail = href.startsWith("mailto:") || href.includes("@");

        // Fix email
        if (href.includes("@") && !href.startsWith("mailto:")) {
          href = `mailto:${href}`;
        }

        // External link fix
        if (!isInternal && !isEmail && !href.startsWith("http")) {
          href = `https://${href}`;
        }

        parts.push(
          isInternal ? (
            <Link key={lastIndex} href={href} className="text-blue-600 hover:underline">
              {linkText}
            </Link>
          ) : (
            <a
              key={lastIndex}
              href={href}
              className="text-blue-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {linkText}
            </a>
          )
        );
      }
    } 
    else if (match[2]) {
      // Handle <...> as bold
      const inner = match[2].slice(1, -1);

      parts.push(
        <strong key={lastIndex} className="font-bold text-primary">
          {inner}
        </strong>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  // Push remaining text
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
};