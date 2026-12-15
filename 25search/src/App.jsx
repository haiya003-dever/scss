import { useState } from "react";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const students = [
    { id: 1, name: "홍길동", age: 20 },
    { id: 2, name: "mbc", age: 21 },
    { id: 3, name: "다한", age: 20 },
    { id: 4, name: "김시철", age: 20 },
    { id: 5, name: "가산", age: 20 },
  ];

  const result = students.filter((student) => {
    return student.name.includes(search);
  });
  console.log(result);
  return (
    <>
      <h2>학생 검색</h2>
      <input
        value={search}
        placeholder="이름을 입력하세요"
        onChange={(e) => {
          return setSearch(e.target.value);
        }}
      ></input>
      {result.map((student, i) => {
        return (
          <div>
            <p key={i}>
              {student.name} {student.age}
            </p>
          </div>
        );
      })}
    </>
  );
}

export default App;
