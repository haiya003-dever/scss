function Compo1() {
  const names = ["react", "javascript", "html"];
  const list = names.filter((name) => {
    return name == "react";
  });
  return (
    <>
      <p>{list}</p>
    </>
  );
}
export default Compo1;
