import { useState } from "react";
function Sub2() {
  const [name, setName] = useState("리액트");
  const change = () => {
    setName(!name);
  };
  return (
    <>
      <p>안녕하세요 {name ? "리액트" : "mbc"}입니다</p>
      <button onClick={change}>클릭</button>
    </>
  );
}
export default Sub2;
