import { useState } from "react";
import Name from "./com/Name";
import "./App.css";

function App() {
  const [like, setLike] = useState(true);
  const [login, setLogin] = useState(true);
  return (
    <>
      <h1>좋아요 기능</h1>
      <p>좋아요를 {like ? "눌렀습니다" : "누르세요"}</p>
      <button
        className={like ? "like" : "dislike"}
        onClick={() => {
          setLike(!like);
        }}
      >
        좋아요 {like ? "취소" : ""}
      </button>
      <h2>{login ? "환영합니다" : " 로그인이 필요합니다"}</h2>
      <button
        onClick={() => {
          setLogin(!login);
        }}
      >
        {login ? "로그아웃" : "로그인"}
      </button>
      <Name />
    </>
  );
}

export default App;
