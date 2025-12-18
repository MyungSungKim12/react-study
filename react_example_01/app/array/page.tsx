'use client'

import {useState, useEffect, useRef} from 'react';

export default function Home(){
    const [input, setInput] = useState("");
    const [todos, setTodos] = useState(["리액트 공부하기", '운동하기']);
    const handleAdd = () => {
        if(input === "") return;
        setTodos([...todos, input]);
        setInput("");
    }
    
    // 삭제 함수 예시
    const handleDelete = (targetIndex: number) => {
    // index가 targetIndex가 아닌 것들만 골라서 새 배열 만들기(filter)
    const newTodos = todos.filter((_, i) => i !== targetIndex);
    setTodos(newTodos);
    };

    return(
        <div>
            <h2>할일목록</h2>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder='새 일정 입력'/>
            <button onClick={handleAdd}>추가</button>
            <ul>
            {todos.map((item, index) => (
                <li key={index}>
                {index + 1}. {item} {/* 1. 사과, 2. 바나나... 형태로 출력 */}
                <button onClick={() => handleDelete(index)}>삭제</button>
                </li>
            ))}
            </ul>
        </div>
    )
}