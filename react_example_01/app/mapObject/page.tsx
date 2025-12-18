'use client'
import { useState } from 'react';

export default function ContactApp() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");

    // 초기 데이터 (객체 배열)
    const [users, setUsers] = useState([
        { id: 1, name: "김민수", phone: "010-1234-5678" },
        { id: 2, name: "이영희", phone: "010-9876-5432" }
    ]);

    const handleAdd = () => {
        if (!name || !phone) return;

        // 새 객체 만들기
        const newUser = {
            id: Date.now(), // 현재 시간을 ID로 쓰면 겹치지 않아 편리합니다.
            name: name,
            phone: phone
        };

        setUsers([...users, newUser]); // 기존 배열에 새 객체 추가
        setName(""); // 입력창 비우기
        setPhone("");
    };

    const handleDelete = (id: number) => {
        // 💡 Filter를 사용해 클릭한 ID가 아닌 것들만 남깁니다.
        setUsers(users.filter(user => user.id !== id));
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>📱 팀 연락처</h2>
            <div style={{ marginBottom: "20px" }}>
                <input
                    placeholder="이름"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    placeholder="전화번호"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
                <button onClick={handleAdd}>등록</button>
            </div>

            <table border={1} style={{ width: "100%", textAlign: "left", borderCollapse: "collapse" }}>
                <thead>
                    <tr>
                        <th>이름</th>
                        <th>전화번호</th>
                        <th>관리</th>
                    </tr>
                </thead>
                <tbody>
                    {/* 💡 여기에 map을 사용하여 <tr> 태그를 반복 생성해 보세요! */}
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.phone}</td>
                            <td>
                                <button onClick={() => handleDelete(user.id)}>삭제</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}