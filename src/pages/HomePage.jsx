import React from "react";
import HeaderHomePage from "../components/HeaderHomePage";
import SearchElement from "../components/SearchElement";
import NoteList from "../components/NoteList";
import FooterHomePage from "../components/FooterHomePage";

export default function HomePage() {
  return (
    <div>
      <HeaderHomePage />
      <SearchElement />
      <NoteList />
      <FooterHomePage />
    </div>
  );
}
