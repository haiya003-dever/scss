import { useState } from "react";
function Sub() {
  const [login, setLogin] = useState(false);
  const [name, setName] = useState("");
  const logout = () => {
    setLogin(false);
    setName("");
  };
  const hLogin = () => {
    if (name == "") {
      alert("아이디를 입력하세요");
    } else {
      setLogin(true);
    }
  };
  return (
    <>
      <h2>로그인 실습</h2>
      {login ? (
        <div>
          <span>안녕하세요. {name}님 환영합니다</span>
          <button onClick={logout}>로그아웃</button>
        </div>
      ) : (
        <div>
          <input
            placeholder="아이디를 입력하세요"
            onChange={(e) => {
              setName(e.target.value);
            }}
            value={name}
          ></input>
          <button onClick={hLogin}>로그인</button>
        </div>
      )}
    </>
  );
}
export default Sub;
