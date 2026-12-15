import { useState } from "react";
import Menu from "./com/Menu";
import "./App.css";
import data from "./data";
console.log(data);
function App() {
  // const products = [
  //   { id: 1, name: "아메리카노", price: 3500, category: "커피" },
  //   { id: 2, name: "카페라떼", price: 5500, category: "커피" },
  //   { id: 3, name: "초코케이크", price: 2500, category: "디저트" },
  //   { id: 4, name: "치즈케이크", price: 3500, category: "디저트" },
  // ];

  const [list, setList] = useState("전체");

  let items = [];
  if (list == "전체") {
    items = data;
  } else {
    items = data.filter((pro) => {
      return pro.category == list;
    });
  }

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
      <div className="wrap">
        {items.map((item) => {
          return <Menu item={item} />;
        })}
      </div>
    </div>
  );
}

export default App;
