import { useState } from "react";
import "./App.css";
// 리액트에서 HTML의 덩어리들을 Component라고 부른다.
// 컴포넌트의 이름은 첫자를 대문자로 쓴다.
function App() {
  // 자바스크립트 영역 (return 전까지)
  // 일반면수 : 자동 업데이트 불가
  // State :  컴포넌트가 자동으로 재랜더링됨
  let post = "수원 우동 맛집(역전우동)";
  // [변수이름, Setter()] = useState(초기값) | 일종의 구조분해 할당
  const [titles, setTitles] = useState([
    "남자코트추천",
    "수원우동맛집",
    "React 독학",
  ]);
  const [createDates, setCreateDates] = useState([
    "2025-05-11",
    "2025-05-12",
    "2025-05-13",
  ]);
  const [likes, setLikes] = useState([0, 0, 0])
  

  return (
    // HTML의 class -> React에선 classname으로 사용
    // 리액트는 리턴문에 반드시 자식 HTML 덩어리를 포함하는 부모 태그를 갖는다
    <>
      <div className="black-bg">React + Vite로 만드는 블로그</div>
      {/* 선언된 변수는 중괄호로 볼러온다.*/}
      {/* 인라인 스타일 : 객체타입, CamelCase 사용 */}
      {/* <h4 style={{color:"red", fontSize:"20px"}}>{post}</h4> */}
      <div>
        <div className="list">
          <h4>
            {titles[0]} <span>👍</span> {likes[0]}
          </h4>
          <p>작성일 : {createDates[0]}</p>
        </div>
        <div className="list">
          <h4>
            {titles[1]} <span>👍</span> {likes[1]}
          </h4>
          <p>작성일 : {createDates[1]}</p>
        </div>
        <div className="list">
          <h4>
            {titles[2]} <span>👍</span> {likes[2]}
          </h4>
          <p>작성일 : {createDates[2]}</p>
        </div>
      </div>
    </>
  );
}

export default App;
