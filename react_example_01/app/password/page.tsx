'use client'

import { useState, useRef } from 'react';

export default function Home() {
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const secondInputRef = useRef<HTMLInputElement>(null);

  // 💡 [개선] 상태 대신 변수로 즉시 계산 (더 빠르고 간결함)
  const isLengthOk = password.length >= 5;
  const isMatch = password === password2 && password2 !== "";

  // 💡 [기능 추가] 5글자가 되면 다음 칸으로 자동 이동
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPassword(val);
    if (val.length === 5) {
      secondInputRef.current?.focus(); // 옵셔널 체이닝 활용!
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>비밀번호 설정</h1>
      
      {/* 첫 번째 입력창 */}
      <input 
        type="password" 
        placeholder='비밀번호 (5자 이상)' 
        style={{ border: "1px solid #ccc", display: "block", marginBottom: "5px" }} 
        value={password} 
        onChange={handlePasswordChange}
      />
      {/* 사용자가 입력을 시작했을 때만 메시지 노출 */}
      {password.length > 0 && (
        <p style={{ color: isLengthOk ? "blue" : "red", fontSize: "14px" }}>
          {isLengthOk ? "✅ 사용 가능한 길이입니다." : "❌ 5자 이상 입력해주세요."}
        </p>
      )}

      {/* 두 번째 입력창 */}
      <input 
        ref={secondInputRef} // useRef 연결
        type="password" 
        placeholder='비밀번호 확인' 
        style={{ border: "1px solid #ccc", display: "block", marginBottom: "5px", marginTop: "20px" }} 
        value={password2} 
        onChange={(e) => setPassword2(e.target.value)}
      />
      {password2.length > 0 && (
        <p style={{ color: isMatch ? "blue" : "red", fontSize: "14px" }}>
          {isMatch ? "✅ 비밀번호가 일치합니다." : "❌ 비밀번호가 다릅니다."}
        </p>
      )}

      {/* 최종 버튼 활성화 예시 */}
      <button disabled={!isLengthOk || !isMatch} style={{ marginTop: "20px" }}>
        회원가입 완료
      </button>
    </div>
  );
}