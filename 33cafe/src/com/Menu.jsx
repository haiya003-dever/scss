import { Link } from "react-router-dom";
function Menu({ item }) {
  return (
    <div className="menu">
      <li>
        <Link to={`/detail/${item.id}`}>
          <img src={item.img} />
          <p>{item.name}</p>
          <p>{item.price}</p>
        </Link>
      </li>
    </div>
  );
}
export default Menu;
