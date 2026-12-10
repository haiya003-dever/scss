import { useState } from "react";
function Sub() {
  const [name, setName] = useState("리액트");
  return (
    <>
      <p>안녕하세요. {name ? "리액트" : "mbc"}입니다</p>
      <button
        onClick={() => {
          setName(!name);
        }}
      >
        클릭
      </button>
    </>
  );
}
export default Sub;
