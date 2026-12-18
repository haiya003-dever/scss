import data from "../data";
import { Link } from "react-router-dom";
function Logo() {
  return (
    <>
      <div className="wrap">
        <ul className="menuList">
          {data.map((logo) => {
            return (
              <li>
                <Link to={`/detail/${logo.id}`} key={logo.id}>
                  <div className="menu">
                    <img src={logo.img} />
                    <div className="txt3">
                      <p>{logo.name}</p>
                      <p>{logo.price}원</p>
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
export default Logo;
