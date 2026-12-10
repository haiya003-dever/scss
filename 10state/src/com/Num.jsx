import { useState } from "react";
function Num() {
  const [num, setNum] = useState(0);
  const add = () => {
    setNum(num + 1);
  };
  return (
    <>
      <p>숫자 : {num}</p>
      <button onClick={add}>클릭</button>
    </>
  );
}
export default Num;
