// import data from "../data";
import { Link } from "react-router-dom";

function Bottom({ items }) {
  const result = items.filter((item) => {
    return item.category == "하의";
  });
  return (
    <>
      <h3>하의</h3>
      <ul className="wrap">
        {result.map((item) => {
          return (
            <li>
              <Link to={`/detail/${item.id}`}>
                <img src={item.img} />
                <div className="txt">
                  <p>{item.title}</p>
                  <p>{item.price}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
export default Bottom;
