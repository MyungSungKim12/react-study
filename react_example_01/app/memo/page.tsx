'use client'

import { useState, useEffect, useRef } from 'react'

export default function Home() {
  const [memo, setMemo] = useState("");         // 입력값
  const [savedMemo, setSavedMemo] = useState(""); // 추가 버튼 눌렀을 때 저장될 값
  const [errorMsg, setErrorMsg] = useState("");   // 에러 메시지 상태
  const inputRef = useRef<HTMLInputElement>(null); // input 포커스용

  // 미션: 글자 수 감시
  useEffect(() => {
    if (memo.length > 10) {
      setErrorMsg("메모가 너무 깁니다!");
    } else {
      setErrorMsg(""); // 10자 이하로 줄어들면 메시지 삭제
    }
  }, [memo]);

  // 추가 버튼 클릭 시
  const handleAdd = () => {
    setSavedMemo(memo); // 현재 입력된 내용을 저장
    setMemo("");        // 입력창 비우기
    inputRef.current?.focus(); // 다시 입력하기 편하게 포커스!
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📝 메모장</h1>
      
      <input 
        ref={inputRef}
        type="text"
        style={{ border: "2px solid #ccc", padding: "8px" }}
        placeholder="메모를 입력하세요."
        value={memo} 
        onChange={(e) => setMemo(e.target.value)}
      />
      <button onClick={handleAdd} style={{ marginLeft: "10px" }}>추가</button>

      {/* 에러 메시지 출력 (조건부 렌더링) */}
      {errorMsg && <p style={{ color: "red", fontSize: "12px" }}>{errorMsg}</p>}

      <div style={{ marginTop: "20px", borderTop: "1px solid #eee"}}>
        <strong>저장된 메모:</strong>
        {/* 저장된 메모가 있을 때만 출력 */}
        {savedMemo && <p>✅ {savedMemo}</p>}
      </div>
    </div>
  )
}