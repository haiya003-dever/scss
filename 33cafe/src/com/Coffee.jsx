import data from "../data";
import { Link } from "react-router-dom";
function Coffee() {
  const result = data.filter((coffee) => {
    return coffee.category == "커피";
  });
  return (
    <>
      <div className="wrap">
        <ul className="coffee">
          {result.map((coffee) => {
            return (
              <li>
                <Link to={`/detail/${coffee.id}`}>
                  <div className="menu">
                    <img src={coffee.img} />
                    <div className="txt3">
                      <p>{coffee.name}</p>
                      <p>{coffee.price}원</p>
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
export default Coffee;
