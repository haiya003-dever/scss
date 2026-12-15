import { useState } from "react";
import Menu from "./com/Menu";
import "./App.css";
import data from "./data";
// console.log(data);
function App() {
  // const products = [
  //   { id: 1, name: "아메리카노", price: 3500, category: "커피" },
  //   { id: 2, name: "카페라떼", price: 5500, category: "커피" },
  //   { id: 3, name: "초코케이크", price: 2500, category: "디저트" },
  //   { id: 4, name: "치즈케이크", price: 3500, category: "디저트" },
  // ];

  const [list, setList] = useState("전체");
  const [search, setSearch] = useState("");

  let items = [];
  if (list == "전체") {
    items = data;
  } else {
    items = data.filter((pro) => {
      return pro.category == list;
    });
  }
  const result = items.filter((item) => {
    return item.name.includes(search);
  });
  return (
    <div>
      <h2>카페메뉴</h2>
      <div className="btn">
        <button
          onClick={() => {
            setList("전체");
          }}
        >
          전체
        </button>
        <button
          onClick={() => {
            setList("커피");
          }}
        >
          커피
        </button>
        <button
          onClick={() => {
            setList("디저트");
          }}
        >
          디저트
        </button>
      </div>
      <input
        value={search}
        placeholder="메뉴를 입력하세요"
        onChange={(e) => {
          return setSearch(e.target.value);
        }}
      ></input>
      <div className="wrap">
        {result.map((item) => {
          return <Menu item={item} />;
        })}
      </div>
    </div>
  );
}

export default App;
