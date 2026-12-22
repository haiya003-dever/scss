const data = [
  {
    id: 1,
    img: "/img/1.webp",
    title: "Born Slit Top",
    content: "감각적인 슬릿 디테일이 돋보이는 슬리브리스 탑",
    price: `74,800원`,
    category: "상의",
    type: "민소매",
  },
  {
    id: 2,
    img: "/img/2.webp",
    title: "Scarf Tie T-shirt",
    content: "스카프 타이 디테일이 돋보이는 세련된 티셔츠",
    price: `59,900원`,
    category: "상의",
    type: "티셔츠",
  },
  {
    id: 3,
    img: "/img/3.webp",
    title: "Fleece T-shirt",
    content: "포근한 플리스 소재와 배색 디자인이 돋보이는 캐주얼 티셔츠",
    price: `62,000원`,
    category: "상의",
    type: "티셔츠",
  },
  {
    id: 4,
    img: "/img/4.webp",
    title: "Wholegarment Button Hoodknit",
    content:
      "포근한 울 혼방 소재와 자연스러운 실루엣, 버튼 디테일이 매력적인 홀가먼트 후드 니트",
    price: `125,000원`,
    category: "상의",
    type: " 후드 니트",
  },
  {
    id: 5,
    img: "/img/5.webp",
    title: "울 텐셀 라운드넥 긴팔 티셔츠",
    content: "부드러운 울 혼방 소재와 깔끔한 라운드넥 디자인의 긴팔 티셔츠",
    price: `48,000원`,
    category: "상의",
    type: "긴팔 티셔츠",
  },
  {
    id: 6,
    img: "/img/6.webp",
    title: "Rabbit Tie Scarf Inner Top",
    content:
      "유니크한 래빗 타이 스카프 디테일로 사랑스럽고 세련된 분위기를 연출하는 이너 탑",
    price: `86,000원`,
    category: "상의",
    type: "블라우스",
  },
  {
    id: 7,
    img: "/img/7.webp",
    title: "Basic Slim Wool T-Shirt",
    content:
      "부드러운 울·텐셀 혼방 소재와 슬림한 실루엣이 돋보이는 베이직 티셔츠",
    price: `49,500원`,
    category: "상의",
    type: "티셔츠",
  },
  {
    id: 8,
    img: "/img/8.webp",
    title: "Curve scarf blouse",
    content:
      "은은한 스톤 그레이 컬러와 곡선형 스카프 디테일로 우아한 실루엣을 완성하는 블라우스",
    price: `147,000원`,
    category: "상의",
    type: "블라우스",
  },
  {
    id: 9,
    img: "/img/9.webp",
    title: "글램 벨벳 7부 티셔츠",
    content:
      "은은한 광택의 벨벳 소재와 감각적인 그레이 컬러가 어우러진 트렌디한 7부 티셔츠",
    price: `52,000원`,
    category: "상의",
    type: "티셔츠",
  },
  {
    id: 10,
    img: "/img/10.webp",
    title: "Pdc Uniform Hoodie Magenta",
    content:
      "비비드한 마젠타 컬러와 여유로운 오버핏으로 힙한 스트릿 무드를 연출하는 후드티",
    price: `69,000원`,
    category: "상의",
    type: "후드티",
  },
  {
    id: 11,
    img: "/img/11.webp",
    title: "Low Straight Jean",
    content:
      "깊이 있는 다크 블루 컬러와 세련된 로우라이즈 스트레이트 핏이 돋보이는 데님 팬츠",
    price: `98,000원`,
    category: "하의",
    type: "데님 팬츠 바지",
  },
  {
    id: 12,
    img: "/img/12.webp",
    title: "Boucle Fleece Rounding Pants",
    content:
      "포근한 부클 플리스 소재와 편안한 라운딩 실루엣이 돋보이는 캐주얼 트레이닝 팬츠",
    price: `56,000원`,
    category: "하의",
    type: "트레이닝 팬츠 바지",
  },
  {
    id: 13,
    img: "/img/13.webp",
    title: "커브드 밴딩 조거 팬츠",
    content:
      "멜란지 그레이 컬러와 감각적인 커브드 실루엣, 편안한 허리 밴딩이 특징인 조거 팬츠",
    price: `89,000원`,
    category: "하의",
    type: "팬츠 바지",
  },
  {
    id: 14,
    img: "/img/14.webp",
    title: "로셀 밍크기모 부츠컷 트레이닝 팬츠",
    content:
      "포근한 밍크 기모 안감과 다리 라인을 살려주는 부츠컷 실루엣이 매력적인 트레이닝 팬츠",
    price: `69,800원`,
    category: "하의",
    type: "트레이닝 팬츠 바지",
  },
  {
    id: 15,
    img: "/img/15.webp",
    title: "70s Corduroy Pants",
    content:
      "빈티지한 코듀로이 소재와 슬림한 부츠컷 라인으로 70년대 레트로 감성을 재해석한 팬츠",
    price: `89,000원`,
    category: "하의",
    type: "팬츠 바지",
  },
  {
    id: 16,
    img: "/img/16.webp",
    title: "Velvet Capri Trousers",
    content:
      "은은한 광택의 블랙 벨벳과 포근한 기모 안감으로 세련된 무드를 연출하는 카프리 팬츠",
    price: `108,000원`,
    category: "하의",
    type: "카프리 팬츠 바지",
  },
  {
    id: 17,
    img: "/img/17.webp",
    title: "Jacquard Flower Maxi Long Skirt",
    content:
      "섬세한 플라워 자카드 패턴과 우아한 맥시 기장, 슬릿 디테일이 돋보이는 블랙 롱스커트",
    price: `104,000원`,
    category: "하의",
    type: "스커트 치마",
  },
  {
    id: 18,
    img: "/img/18.webp",
    title: "Wool Midi Skirt",
    content:
      "포근한 울 혼방 소재와 차분한 차콜 컬러로 클래식한 분위기를 완성하는 미디 스커트",
    price: `108,000원`,
    category: "하의",
    type: "스커트 치마",
  },
  {
    id: 19,
    img: "/img/19.webp",
    title: "Lip Pencil Skirt",
    content:
      "정제된 펜슬 실루엣과 미니 립 포켓 디테일이 돋보이는 사계절 데일리 스커트",
    price: `113,000원`,
    category: "하의",
    type: "스커트 치마",
  },
  {
    id: 20,
    img: "/img/20.webp",
    title: "Grey Texture Skirt",
    content:
      "차분한 그레이 컬러와 입체적인 텍스처가 어우러져 단정하고 우아한 분위기를 연출하는 미디 스커트",
    price: `96,000원`,
    category: "하의",
    type: "스커트 치마",
  },
];
export default data;
