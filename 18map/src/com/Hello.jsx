function Hello({ subject }) {
  return (
    <>
      {subject.map((data, i) => {
        return <h2>안녕{data}</h2>;
      })}
    </>
  );
}
export default Hello;
