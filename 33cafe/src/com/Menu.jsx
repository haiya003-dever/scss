import { Link } from "react-router-dom";
function Menu({ item }) {
  return (
    <div className="menu">
      <img src={item.img} />
      <p>{item.name}</p>
      <p>{item.price}</p>
      <Link to={`/detail/${item.id}`} className="btn">
        상세보기
      </Link>
    </div>
  );
}
export default Menu;
