"use client";
import { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

type Props = {
  children: React.ReactNode;
};

export default function AppShell({ children }: Props) {
  const [menuAberto, setMenuAberto] = useState<boolean>(false);

  return (
    <>
      <Sidebar open={menuAberto} onClose={() => setMenuAberto(false)} />
      <Navbar onOpen={() => setMenuAberto(true)} />
      {children}
    </>
  );
}
