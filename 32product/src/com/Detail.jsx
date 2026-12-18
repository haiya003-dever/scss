import data from "../data";
import { useParams } from "react-router-dom";

function Detail() {
  const { id } = useParams();

  const item = data.find((pro) => {
    console.log(pro);
    return pro.id == id;
  });

  return (
    <>
      <div className="wrap">
        <img src={item.img}></img>
        <div className="txt">
          <h3>{item.name}</h3>
          <p>{item.price}원</p>
          <p>{item.desc}</p>
        </div>
      </div>
    </>
  );
}

export default Detail;
