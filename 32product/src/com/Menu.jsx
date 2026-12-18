import data from "../data";
import { Link } from "react-router-dom";

function Menu() {
  return (
    <>
      <ul>
        {data.map((item) => {
          return (
            <>
              <div>
                <img src={item.img}></img>
                <div className="txt1">
                  <p> {item.name} </p>
                  <p> {item.price}</p>
                  <Link to={`/detail/${item.id}`} className="btn">
                    상세보기
                  </Link>
                </div>
              </div>
            </>
          );
        })}
      </ul>
    </>
  );
}
export default Menu;
