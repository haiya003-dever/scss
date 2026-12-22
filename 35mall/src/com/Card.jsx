import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruck } from "@fortawesome/free-regular-svg-icons";
function Card({ data }) {
  return (
    <>
      {data.map((item) => {
        return (
          <li className="txt">
            <Link to={`/detail/${item.id}`}>
              <img src={item.img}></img>
              <h4>{item.title}</h4>
              <p>{item.content}</p>
              <p>{item.price}</p>
              <p>{item.sale}</p>
              <p>
                <FontAwesomeIcon icon={faTruck} /> {item.shipping}
              </p>
            </Link>
          </li>
        );
      })}
    </>
  );
}
export default Card;
