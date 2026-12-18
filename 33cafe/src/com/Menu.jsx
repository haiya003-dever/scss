import { Link } from "react-router-dom";
function Menu({ item }) {
  return (
    <li className="menu">
      <div>
        <Link to={`/detail/${item.id}`}>
          <img src={item.img} />
          <p>{item.name}</p>
          <p>{item.price}</p>
        </Link>
      </div>
    </li>
  );
}
export default Menu;
