import data from "../data";
import { useParams } from "react-router-dom";

function Detail() {
  const { id } = useParams();
  const item = data.find((pro) => {
    console.log(id);
    return pro.id == id;
  });
  return (
    <>
      <div className="wrap">
        <img src={item.img}></img>
        <div className="txt">
          <div className="txt2">
            <h3>{item.name}</h3>
            <p>{item.price}원</p>
          </div>
          <p>{item.desc}</p>
        </div>
      </div>
    </>
  );
}
export default Detail;
