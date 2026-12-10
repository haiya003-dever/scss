function Product2({ prop }) {
  return (
    <div className="item">
      <h3>상품명 : {prop.name}</h3>
      <p>가격 : {prop.price} </p>
      <p>상품설명 : {prop.detail}</p>
      <div>{prop.image}</div>
    </div>
  );
}
export default Product2;
