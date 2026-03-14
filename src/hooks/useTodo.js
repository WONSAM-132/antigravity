import { useState, useEffect } from 'react';

/**
 * 할 일(Todo)의 비즈니스 로직을 담당하는 커스텀 훅입니다.
 * 상태 관리, LocalStorage 연동, CRUD 기능을 캡슐화합니다.
 */
export const useTodo = () => {
  // 초기 상태를 LocalStorage에서 불러옵니다. (Lazy Initializer 사용)
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem('advanced-todos');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('LocalStorage 파싱 에러:', error);
      return [];
    }
  });

  // 필터 상태 관리 ('all' | 'active' | 'completed')
  const [filter, setFilter] = useState('all');

  // todos가 변경될 때마다 LocalStorage를 업데이트합니다.
  useEffect(() => {
    localStorage.setItem('advanced-todos', JSON.stringify(todos));
  }, [todos]);

  /**
   * 새로운 할 일을 추가합니다.
   * @param {string} text - 할 일 내용
   */
  const addTodo = (text) => {
    if (!text.trim()) return;
    const newTodo = {
      id: crypto.randomUUID(), // 시니어 개발자는 유니크한 ID를 위해 crypto.randomUUID()를 선호합니다.
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  /**
   * 할 일의 완료 상태를 토글합니다.
   * @param {string} id - 토글할 할 일의 ID
   */
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  /**
   * 할 일의 내용을 수정합니다.
   * @param {string} id - 수정할 할 일의 ID
   * @param {string} newText - 새로운 내용
   */
  const updateTodo = (id, newText) => {
    if (!newText.trim()) return;
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      )
    );
  };

  /**
   * 할 일을 삭제합니다.
   * @param {string} id - 삭제할 할 일의 ID
   */
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // 필터링된 투두 리스트 계산 (Memoization을 고려할 수 있으나 현재 규모에선 직접 계산)
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  // 완료되지 않은 할 일 개수
  const activeCount = todos.filter((todo) => !todo.completed).length;

  return {
    todos: filteredTodos,
    allTodosCount: todos.length,
    activeCount,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
  };
};
