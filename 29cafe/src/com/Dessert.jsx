function Dessert({ item }) {
  const result = item.filter((dessert) => {
    return dessert.category == "디저트";
  });
  return (
    <>
      <div className="wrap">
        {result.map((dessert) => {
          return (
            <div className="menu">
              <img src={dessert.img} />
              <p>{dessert.name}</p>
              <p>{dessert.price}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}
export default Dessert;
