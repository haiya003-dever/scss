import { useState } from "react";
function Name() {
  const [name, setName] = useState("");
  return (
    <>
      <h2>이름 입력하기</h2>
      <input
        placeholder="이름을 입력하세요"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
        }}
        onFocus={() => {
          setName("");
        }}
      ></input>
      <p>안녕하세요.{name}님</p>
    </>
  );
}
export default Name;
