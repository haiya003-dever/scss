import data from "../data";
import info from "../info";
import { useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruck } from "@fortawesome/free-regular-svg-icons";
import { Button } from "react-bootstrap";
import { Dropdown, DropdownButton } from "react-bootstrap";
import { useState } from "react";

// console.log(info);
function Detail() {
  const [color, setColor] = useState("색상선택");
  const [size, setSize] = useState("사이즈선택");
  const [qty, setQty] = useState(1);
  const [dis, setDis] = useState(false);

  const { id } = useParams();
  const item = data.find((item) => {
    return item.id == id;
  });
  const price = item.sale; //가격
  // const total = Number(price) * qty; //총 금액
  const total = Number(price.replaceAll(",", "").replace("원", "")) * qty;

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
                title="색상 선택"
                className="dropdown2"
                onSelect={(value) => {
                  setColor(value);
                  setDis(true);
                  setQty(1);
                }}
              >
                <Dropdown.Item className="btn" eventKey="마젠타">
                  마젠타
                </Dropdown.Item>
                <Dropdown.Item className="btn" eventKey="블랙">
                  블랙
                </Dropdown.Item>
                <Dropdown.Item className="btn" eventKey="화이트">
                  화이트
                </Dropdown.Item>
              </DropdownButton>
            ) : item.id == "11" || item.id == "12" ? (
              <DropdownButton
                id="dropdown-size"
                variant="secondary"
                size="sm"
                title="색상 선택"
                className="dropdown2"
                onSelect={(value) => {
                  setColor(value);
                  setDis(true);
                  setQty(1);
                }}
              >
                <Dropdown.Item className="btn" eventKey="블루">
                  블루
                </Dropdown.Item>
                <Dropdown.Item className="btn" eventKey="그레이">
                  그레이
                </Dropdown.Item>
                <Dropdown.Item className="btn" eventKey="블랙">
                  블랙
                </Dropdown.Item>
              </DropdownButton>
            ) : (
              <DropdownButton
                id="dropdown-size"
                variant="secondary"
                size="sm"
                title="색상 선택"
                className="dropdown2"
                onSelect={(value) => {
                  setColor(value);
                  setDis(true);
                  setQty(1);
                }}
              >
                <Dropdown.Item className="btn" eventKey="블랙">
                  블랙
                </Dropdown.Item>
                <Dropdown.Item className="btn" eventKey="화이트">
                  화이트
                </Dropdown.Item>
                <Dropdown.Item className="btn" eventKey="그레이">
                  그레이
                </Dropdown.Item>
              </DropdownButton>
            )}
            <DropdownButton
              id="dropdown-size"
              variant="secondary"
              size="sm"
              title="사이즈 선택"
              className="dropdown"
              onSelect={(value) => {
                setSize(value);
                setDis(true);
                setQty(1);
              }}
            >
              <Dropdown.Item className="btn" eventKey="S">
                S
              </Dropdown.Item>
              <Dropdown.Item className="btn" eventKey="M">
                M
              </Dropdown.Item>
              <Dropdown.Item className="btn" eventKey="L">
                L
              </Dropdown.Item>
            </DropdownButton>
          </div>
          <div className={dis ? "wrap2 on" : "wrap2"}>
            <div className="price1">
              <div className="option1">
                <p>
                  {color} / {size}
                </p>
              </div>
              <div className="number">
                <button
                  onClick={() => {
                    setQty(Math.max(1, qty - 1));
                  }}
                >
                  -
                </button>
                <span> {qty} </span>
                <button
                  onClick={() => {
                    setQty(qty + 1);
                  }}
                >
                  +
                </button>
                <br />
                <strong> {price}</strong>
              </div>
              <div className="total">
                <span>총 {qty} 개</span>
                <br />
                <strong>
                  총 가격 <span>{total.toLocaleString()}</span>원{" "}
                </strong>
              </div>

              <button
                className="reset"
                onClick={() => {
                  setQty(0);
                  setColor("색상선택");
                  setSize("사이즈선택");
                  setDis(false);
                }}
              >
                X
              </button>
              <div className="buy">
                <Button
                  variant="outline-success"
                  className="buy_btn"
                  onClick={() => {
                    alert("로그인이 필요한 서비스입니다");
                  }}
                >
                  구매하기
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Detail;
