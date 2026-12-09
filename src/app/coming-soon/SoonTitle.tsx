"use client";

import { useEffect, useState } from "react";

// The page is static, so the name of what's coming is read from ?name= after load.
export default function SoonTitle() {
  const [name, setName] = useState("");
  useEffect(() => {
    const n = new URLSearchParams(location.search).get("name")?.trim().slice(0, 60) ?? "";
    setName(n);
  }, []);
  return <h1>{name ? `${name} is coming soon.` : "This page is coming soon."}</h1>;
}
