import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { TodoInput, TodoItem, TodoFilters } from './components/TodoComponents';
import { useTodo } from './hooks/useTodo';
import './index.css';

/**
 * Task Master 2.0 - 메인 애플리케이션 컴포넌트
 * 시니어 수준의 아키텍처 (커스텀 훅 기반 비즈니스 로직 분리)를 지향합니다.
 */
function App() {
  const { 
    todos, 
    activeCount, 
    allTodosCount, 
    filter, 
    setFilter, 
    addTodo, 
    toggleTodo, 
    updateTodo, 
    deleteTodo 
  } = useTodo();

  // 테마 상태 관리 (다크/라이트)
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme === 'dark' : true; // 기본값 다크
  });

  // 테마 변경 시 HTML 어트리뷰트 업데이트
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <div className="app-container">
      {/* Header 영역 - 타이틀 및 테마 토글 */}
      <header>
        <h1>Task Master</h1>
        <button 
          className="theme-toggle" 
          onClick={() => setIsDark(!isDark)}
          aria-label="테마 전환"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      {/* 입력 영역 - 유효성 검사 내장 */}
      <TodoInput onAdd={addTodo} />

      {/* 필터 탭 - 상태 기반 가가멜 렌더링 */}
      <TodoFilters currentFilter={filter} onFilterChange={setFilter} />

      {/* 리스트 영역 - 애니메이션 적용 */}
      <ul className="todo-list">
        <AnimatePresence mode="popLayout">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onUpdate={updateTodo}
            />
          ))}
        </AnimatePresence>
        
        {/* Empty State */}
        {todos.length === 0 && (
          <div className="empty-state" style={{ textAlign: 'center', opacity: 0.5, padding: '40px 0' }}>
            {filter === 'completed' 
              ? '완료된 할 일이 없습니다.' 
              : filter === 'active' 
                ? '남은 할 일이 없습니다. 대단해요!' 
                : '할 일을 추가하여 시작해보세요!'}
          </div>
        )}
      </ul>

      {/* Footer - 통계 표시 */}
      {allTodosCount > 0 && (
        <footer className="footer-stats">
          <p>
            현재 <span className="highlight">{activeCount}</span>개의 할 일이 남아있습니다.
          </p>
        </footer>
      )}
    </div>
  );
}

export default App;
