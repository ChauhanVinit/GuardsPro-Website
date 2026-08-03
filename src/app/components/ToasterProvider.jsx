"use client";

import { Toaster } from "react-hot-toast";

export default function ToasterProvider() {
  return (
    <Toaster
      position="top-right"
      containerStyle={{
        top: 24,
        right: 24,
      }}
      gutter={12}
      toastOptions={{
        className: "!bg-transparent !shadow-none !p-0",
      }}
    />
  );
}
