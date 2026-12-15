import { useState } from "react";
import Book from "./com/Book";

import Book2 from "./com/Book2";

function App() {
  const books = [
    { name: "리액트", num: 200 },
    { name: "자바스크립트", num: 300 },
    { name: "html", num: 100 },
  ];

  return (
    <>
      {books.map((book) => {
        return <Book2 book={book} />;
      })}
    </>
  );
}

export default App;
