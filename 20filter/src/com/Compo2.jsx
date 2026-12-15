function Compo2() {
  const students = [
    { name: "html", num: 25 },
    { name: "react", num: 30 },
    { name: "jQuery", num: 20 },
    { name: "javascript", num: 35 },
  ];

  const item = students.filter((student) => {
    console.log(student);
    return student.num >= 30;
  });

  return (
    <>
      {item.map((one) => {
        return <p>{one.name}</p>;
      })}
    </>
  );
}

export default Compo2;
