function Btn() {
  const names = ["html", "css", "react"];
  return (
    <>
      <div className="btn">
        {names.map((name) => (
          <button>{name}</button>
        ))}
      </div>
    </>
  );
}
export default Btn;
