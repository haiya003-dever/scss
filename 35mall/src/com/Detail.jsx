import data from "../data";
import { useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruck } from "@fortawesome/free-regular-svg-icons";
function Detail() {
  const { id } = useParams();
  const item = data.find((item) => {
    return item.id == id;
  });
  return (
    <>
      <div className="detail">
        <img src={item.img} />
        <div className="txt">
          <h3>{item.title}</h3>
          <h4>{item.price}</h4>
          <h4>{item.sale}</h4>
          <p>
            <FontAwesomeIcon icon={faTruck} /> {item.shipping}
          </p>
          <p>{item.content}</p>
        </div>
      </div>
    </>
  );
}
export default Detail;
