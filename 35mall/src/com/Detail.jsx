import data from "../data";
import info from "../info";
import { useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruck } from "@fortawesome/free-regular-svg-icons";

import { Dropdown, DropdownButton } from "react-bootstrap";

console.log(info);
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
          <p>{info.membership}</p>
          <p className="benefit">{info.benefit}</p>

          <div className="delivery">
            배송비 <FontAwesomeIcon icon={faTruck} /> {item.shipping}
            <div className="shipping">{info.ship3}</div>
          </div>

          <p>{item.content}</p>
          <div className="option">
            {item.id == "10" || item.id == "3" || item.id == "15" ? (
              <DropdownButton
                id="dropdown-size"
                variant="secondary"
                size="sm"
                title="옵션 선택"
                className="dropdown2"
              >
                <Dropdown.Item className="btn">마젠타</Dropdown.Item>
                <Dropdown.Item className="btn">블랙</Dropdown.Item>
                <Dropdown.Item className="btn">화이트</Dropdown.Item>
              </DropdownButton>
            ) : item.id == "11" || item.id == "12" ? (
              <DropdownButton
                id="dropdown-size"
                variant="secondary"
                size="sm"
                title="옵션 선택"
                className="dropdown2"
              >
                <Dropdown.Item className="btn">블루</Dropdown.Item>
                <Dropdown.Item className="btn">그레이</Dropdown.Item>
                <Dropdown.Item className="btn">블랙</Dropdown.Item>
              </DropdownButton>
            ) : (
              <DropdownButton
                id="dropdown-size"
                variant="secondary"
                size="sm"
                title="옵션 선택"
                className="dropdown2"
              >
                <Dropdown.Item className="btn">블랙</Dropdown.Item>
                <Dropdown.Item className="btn">화이트</Dropdown.Item>
                <Dropdown.Item className="btn">그레이</Dropdown.Item>
              </DropdownButton>
            )}
            <DropdownButton
              id="dropdown-size"
              variant="secondary"
              size="sm"
              title="옵션 선택"
              className="dropdown"
            >
              <Dropdown.Item className="btn">S</Dropdown.Item>
              <Dropdown.Item className="btn">M</Dropdown.Item>
              <Dropdown.Item className="btn">L</Dropdown.Item>
            </DropdownButton>
          </div>
        </div>
      </div>
    </>
  );
}

export default Detail;
