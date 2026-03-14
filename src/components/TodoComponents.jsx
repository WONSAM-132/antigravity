import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, CheckCircle2, Circle, Edit3, X, Check } from 'lucide-react';

/**
 * 입력을 담당하는 컴포넌트입니다.
 */
export const TodoInput = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setError(true);
      setTimeout(() => setError(false), 2000); // 2초 후 에러 메시지 제거
      return;
    }
    onAdd(text);
    setText('');
    setError(false);
  };

  return (
    <div className="input-container">
      <form className={`input-group ${error ? 'shake' : ''}`} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="오늘의 집중 과제는 무엇인가요?"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError(false);
          }}
        />
        <button type="submit" className="add-btn" aria-label="추가">
          <Plus size={24} />
        </button>
      </form>
      {error && <span className="error-msg">내용을 입력해주세요!</span>}
    </div>
  );
};

/**
 * 개별 할 일을 렌더링하고 관리하는 컴포넌트입니다.
 */
export const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const editInputRef = useRef(null);

  // 수정 모드 진입 시 입력창에 포커스
  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
    }
  }, [isEditing]);

  const handleUpdate = () => {
    if (editText.trim() && editText !== todo.text) {
      onUpdate(todo.id, editText);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleUpdate();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={`todo-item ${todo.completed ? 'completed' : ''} ${isEditing ? 'editing' : ''}`}
    >
      <div className="item-main">
        <button 
          className={`check-btn ${todo.completed ? 'checked' : ''}`} 
          onClick={() => onToggle(todo.id)}
          aria-label={todo.completed ? "완료됨" : "미완료"}
        >
          {todo.completed ? <CheckCircle2 size={22} color="var(--accent)" /> : <Circle size={22} />}
        </button>

        {isEditing ? (
          <input
            ref={editInputRef}
            className="edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleUpdate}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <span className="todo-text" onClick={() => onToggle(todo.id)}>
            {todo.text}
          </span>
        )}
      </div>

      <div className="item-actions">
        {!isEditing && (
          <button className="icon-btn edit-btn" onClick={() => setIsEditing(true)} aria-label="수정">
            <Edit3 size={18} />
          </button>
        )}
        <button className="icon-btn delete-btn" onClick={() => onDelete(todo.id)} aria-label="삭제">
          <Trash2 size={18} />
        </button>
      </div>
    </motion.li>
  );
};

/**
 * 필터 탭 컴포넌트입니다.
 */
export const TodoFilters = ({ currentFilter, onFilterChange }) => {
  const filters = [
    { id: 'all', label: '전체' },
    { id: 'active', label: '진행 중' },
    { id: 'completed', label: '완료됨' }
  ];

  return (
    <div className="filter-container">
      {filters.map((f) => (
        <button
          key={f.id}
          className={`filter-btn ${currentFilter === f.id ? 'active' : ''}`}
          onClick={() => onFilterChange(f.id)}
        >
          {f.label}
          {currentFilter === f.id && (
            <motion.div layoutId="active-pill" className="active-pill" />
          )}
        </button>
      ))}
    </div>
  );
};
