import { useState } from "react";
function Num2() {
  const [num, setNum] = useState(0);
  let add = () => {
    setNum(num + 1);
  };

  return (
    <>
      <p>숫자 :{num}</p>
      <button onClick={add}>클릭</button>
    </>
  );
}
export default Num2;
