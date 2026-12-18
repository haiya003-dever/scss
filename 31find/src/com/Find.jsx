const students = [
  { name: "html", num: "25" },
  { name: "css", num: "30" },
  { name: "react", num: "35" },
  { name: "react", num: "40" },
];

function Find() {
  const result = students.filter((item) => {
    return item.name == "react";
  });
  console.log(result);
  return (
    <>
      <h2>filter로 하나만 반환하기</h2>
      <p>
        {/* {result[0].name}:{result[0].num} */}
        `${result.name}:${result.num}`
        {result.name}:{result.num}
      </p>
    </>
  );
}
export default Find;
