import { Link } from "react-router-dom";
function Coffee({ item }) {
  const result = item.filter((coffee) => {
    return coffee.category == "커피";
  });
  return (
    <>
      <div className="wrap">
        {result.map((coffee) => {
          return (
            <div className="menu">
              <img src={coffee.img} />
              <p>{coffee.name}</p>
              <p>{coffee.price}</p>
              <Link to={`/detail/${coffee.id}`} className="btn">
                상세보기
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
}
export default Coffee;
