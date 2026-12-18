import { Link } from "react-router-dom";
function Logo({ item }) {
  return (
    <>
      <div className="wrap">
        {item.map((logo) => {
          return (
            <div className="menu">
              <img src={logo.img} />
              <p>{logo.name}</p>
              <p>{logo.price}</p>
              <Link to={`/detail/${logo.id}`} className="btn">
                상세보기
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
}
export default Logo;
