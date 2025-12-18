'use client';
import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false); // 보이기 상태
  const [fontSize, setFontSize] = useState(16);     // 글자 크기
  const isFirstRender = useRef(true);

  // 미션 1: 토글 기능 (메시지 보이기/숨기기)
  const toggle = () => {
    setIsVisible(prev => !prev);
  };

  // 미션 2: 글자 크기 증가 기능
  const increaseFontSize = () => {
    setFontSize(prev => prev + 2);
  };

  // 미션 3: fontSize가 30을 넘으면 알림창 (useEffect 활용)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (fontSize > 30) {
      alert("글자가 너무 커요!");
      setFontSize(16); // 다시 초기 크기로 되돌리기 (선택 사항)
    }
  }, [fontSize]); // fontSize가 바뀔 때만 감시!

  return (
    <div style={{ padding: "20px" }}>
      {/* 조건부 렌더링: isVisible이 true일 때만 <p>태그가 나타남 */}
      {isVisible && (
        <p style={{ fontSize: `${fontSize}px`, color: "blue" }}>
          비밀 메시지입니다! 🤫
        </p>
      )}

      <div style={{ display: "flex", gap: "10px" }}>
        {/* 버튼 텍스트도 상태에 따라 반대로 표시 */}
        <button onClick={toggle}>
          {isVisible ? "메시지 숨기기" : "메시지 보기"}
        </button>

        {/* 글자 크기 증가 버튼 */}
        <button onClick={increaseFontSize}>
          글자 크기 키우기 (+)
        </button>
      </div>

      <p style={{ marginTop: "10px", color: "gray" }}>
        현재 글자 크기: {fontSize}px
      </p>
    </div>
  );
}