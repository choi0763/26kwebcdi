import React, { useState } from 'react';
import './App.css'; // 스타일링을 위한 파일 (아래 2번 참고)

function App() {
  // 1. 할 일 목록을 저장하는 상태 (State)
  const [todos, setTodos] = useState([
    { id: 1, text: '리액트 과제 끝내기' },
    { id: 2, text: '맛있는 저녁 먹기' }
  ]);

  // 2. 입력창의 텍스트를 저장하는 상태
  const [inputText, setInputText] = useState('');

  // 3. [기능 1] 할 일 등록 함수
  const handleAddTodo = (e) => {
    e.preventDefault(); // Form 제출 시 페이지 새로고침 방지
    if (inputText.trim() === '') return; // 빈 내용 입력 방지

    const newTodo = {
      id: Date.now(), // 고유한 ID 생성
      text: inputText
    };

    setTodos([...todos, newTodo]); // 기존 목록에 새 할 일 추가
    setInputText(''); // 입력창 초기화
  };

  // 4. [기능 2] 할 일 삭제 함수
  const handleDeleteTodo = (id) => {
    // 클릭한 항목의 id와 일치하지 않는 것들만 남겨서 새로운 배열을 만듦
    const filteredTodos = todos.filter(todo => todo.id !== id);
    setTodos(filteredTodos);
  };

  return (
    <div className="todo-container">
      <h1>My Todo List</h1>

      {/* 할 일 입력 Form */}
      <form onSubmit={handleAddTodo} className="todo-form">
        <input 
          type="text" 
          value={inputText} 
          onChange={(e) => setInputText(e.target.value)} 
          placeholder="할 일을 입력하세요..."
        />
        <button type="submit">등록</button>
      </form>

      {/* 할 일 목록 출력 */}
      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className="todo-item">
            <span>{todo.text}</span>
            <button 
              className="delete-btn" 
              onClick={() => handleDeleteTodo(todo.id)}
            >
              삭제
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;