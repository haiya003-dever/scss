import { useState } from "react";
import "./App.css";
import Product from "./com/Product";
import Product2 from "./com/Product2";

function App() {
  return (
    <div className="product">
      <h2>추천상품</h2>
      <div className="list">
        <Product
          name="칫솔"
          price="1500"
          detail="부드러운 칫솔모"
          image={<img src="img/1.jpg"></img>}
        />
        <Product
          name="치약"
          price="1200"
          detail="상쾌한 치약"
          image={<img src="img/2.jpg"></img>}
        />
        <Product
          name="컵"
          price="2000"
          detail="단단한 유리컵"
          image={<img src="img/3.jpg" />}
        />
        <Product
          name="치실"
          price="2500"
          detail="얇고 잘 끊어지지 않는 치실"
          image={<img src="img/4.jpg"></img>}
        />
      </div>
    </div>
    // <div className="product">
    //   <h2>추천상품</h2>
    //   <div className="list">
    //     <Product2
    //       name="칫솔"
    //       price="1500"
    //       detail="부드러운 칫솔모"
    //       image={"img/1.jpg"}
    //     />
    //     <Product2
    //       name="치약"
    //       price="1200"
    //       detail="상쾌한 치약"
    //       image={"img/2.jpg"}
    //     />
    //     <Product2
    //       name="컵"
    //       price="2000"
    //       detail="단단한 유리컵"
    //       image={"img/3.jpg"}
    //     />
    //     <Product2
    //       name="치실"
    //       price="2500"
    //       detail="얇고 잘 끊어지지 않는 치실"
    //       image={"img/4.jpg"}
    //     />
    //   </div>
    // </div>
  );
}

export default App;
