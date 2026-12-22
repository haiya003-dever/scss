// import data from "../data";
import { Link } from "react-router-dom";

function All({ items }) {
  return (
    <>
      {" "}
      <h3>전체상품</h3>
      <ul className="wrap">
        {items.map((item) => {
          return (
            <li className="item">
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
export default All;
