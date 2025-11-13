import React, { useState, useRef } from 'react';
import styles from './Todo.module.css';
import {
    FaPlus,
    FaTrash,
    FaEdit,
    FaCheck,
    FaTimes,
    FaCalendarAlt,
    FaCheckCircle,
    FaRegCircle,
    FaStar
} from 'react-icons/fa';
import {
    BsEmojiSmile,
    BsEmojiHeartEyes,
    BsCheckCircleFill
} from 'react-icons/bs';

function Todo() {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [editId, setEditId] = useState(null);
    const [editValue, setEditValue] = useState('');
    const inputRef = useRef(null);

    const getFormattedDate = () => {
        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];

        const today = new Date();
        const dayNumber = today.getDate();
        const monthName = monthNames[today.getMonth()];
        const fullYear = today.getFullYear();

        return `${monthName} ${dayNumber}, ${fullYear}`;
    };

    const addTodo = () => {
        if (inputValue.trim()) {
            const newTodo = {
                id: Date.now(),
                text: inputValue,
                completed: false
            };
            setTodos([...todos, newTodo]);
            setInputValue('');
            inputRef.current.focus();
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const startEdit = (id, text) => {
        setEditId(id);
        setEditValue(text);
    };

    const cancelEdit = () => {
        setEditId(null);
        setEditValue('');
    };

    const saveEdit = (id) => {
        if (editValue.trim()) {
            setTodos(todos.map(todo =>
                todo.id === id ? { ...todo, text: editValue } : todo
            ));
            setEditId(null);
            setEditValue('');
        }
    };

    const toggleComplete = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    return (
        <div className={styles.container}>
            <span className={styles.floatingEmoji1}>🦋</span>
            <span className={styles.floatingEmoji2}>🌸</span>
            <span className={styles.floatingEmoji3}>💕</span>
            <span className={styles.floatingEmoji4}>🌺</span>
            <span className={styles.floatingEmoji5}>🦄</span>
            <span className={styles.floatingEmoji6}>🌈</span>
            <span className={styles.floatingEmoji7}>🎀</span>
            <span className={styles.floatingEmoji8}>⭐</span>

            <div className={styles.card}>
                <div className={styles.header}>
                    <div className={styles.titleBox}>
                        <FaStar className={styles.starIcon} />
                        <h1 className={styles.title}>My Tasks</h1>
                        <FaStar className={styles.starIcon} />
                    </div>
                    <div className={styles.dateBox}>
                        <FaCalendarAlt className={styles.calendarIcon} />
                        <p className={styles.date}>{getFormattedDate()}</p>
                    </div>
                </div>

                <div className={styles.inputBox}>
                    <input
                        ref={inputRef}
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Add new task..."
                        className={styles.input}
                    />
                    <button onClick={addTodo} className={styles.addButton}>
                        <FaPlus />
                    </button>
                </div>

                <div className={styles.tasksList}>
                    {todos.length === 0 ? (
                        <div className={styles.emptyBox}>
                            <BsEmojiHeartEyes
                                className={styles.bigEmoji}
                                style={{ color: '#ff6ec4' }}
                            />
                            <p className={styles.mainText}>No tasks yet!</p>
                        </div>
                    ) : (
                        todos.map((todo) => (
                            <div
                                key={todo.id}
                                className={`${styles.task} ${todo.completed ? styles.completed : ''}`}
                            >
                                {editId === todo.id ? (
                                    <div className={styles.editBox}>
                                        <input
                                            type="text"
                                            value={editValue}
                                            onChange={(e) => setEditValue(e.target.value)}
                                            className={styles.editField}
                                            autoFocus
                                        />
                                        <div className={styles.editActions}>
                                            <button
                                                onClick={() => saveEdit(todo.id)}
                                                className={styles.saveBtn}
                                                title="Save"
                                            >
                                                <FaCheck />
                                            </button>
                                            <button
                                                onClick={cancelEdit}
                                                className={styles.cancelBtn}
                                                title="Cancel"
                                            >
                                                <FaTimes />
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className={styles.taskContent}>
                                            <button
                                                onClick={() => toggleComplete(todo.id)}
                                                className={styles.checkBtn}
                                            >
                                                {todo.completed ? (
                                                    <FaCheckCircle className={styles.checkedIcon} />
                                                ) : (
                                                    <FaRegCircle className={styles.uncheckedIcon} />
                                                )}
                                            </button>
                                            <span className={styles.taskText}>
                                                {todo.text}
                                            </span>
                                            {todo.completed && (
                                                <BsCheckCircleFill className={styles.doneBadge} />
                                            )}
                                        </div>
                                        <div className={styles.taskButtons}>
                                            <button
                                                onClick={() => startEdit(todo.id, todo.text)}
                                                className={styles.editBtn}
                                                title="Edit"
                                            >
                                                <FaEdit />
                                            </button>
                                            <button
                                                onClick={() => deleteTodo(todo.id)}
                                                className={styles.deleteBtn}
                                                title="Delete"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))
                    )}
                </div>

                {todos.length > 0 && (
                    <div className={styles.footer}>
                        <div className={styles.stats}>
                            <div className={styles.statBox}>
                                <FaRegCircle className={styles.icon} />
                                <span>Total: {todos.length}</span>
                            </div>
                            {todos.filter(t => t.completed).length > 0 && (
                                <div className={styles.statBox}>
                                    <FaCheckCircle className={styles.completedIcon} />
                                    <span>Completed: {todos.filter(t => t.completed).length}</span>
                                </div>
                            )}
                            {todos.filter(t => !t.completed).length > 0 && (
                                <div className={styles.statBox}>
                                    <BsEmojiSmile className={styles.pendingIcon} />
                                    <span>Remaining: {todos.filter(t => !t.completed).length}</span>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Todo;