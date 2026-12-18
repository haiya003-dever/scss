import data from "../data";
import { Link } from "react-router-dom";
function Dessert() {
  const result = data.filter((dessert) => {
    return dessert.category == "디저트";
  });
  return (
    <>
      <div className="wrap">
        <ul className="dessert">
          {result.map((dessert) => {
            return (
              <li>
                <Link to={`/detail/${dessert.id}`}>
                  <div className="menu">
                    <img src={dessert.img} />
                    <div className="txt3">
                      <p>{dessert.name}</p>
                      <p>{dessert.price}원</p>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
export default Dessert;
