import React, { useState, useEffect, useCallback } from 'react';

// Запити йдуть на той самий сервер, що віддав сторінку (/api/...),
// а nginx як зворотний проксі пересилає їх у кластер на tasks-service.
// Завдяки цьому в коді фронтенда немає жодної адреси кластера.
const API_URL = '/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(function () {
    fetch(API_URL + '/tasks', {
      headers: { Authorization: 'Bearer abc' },
    })
      .then((response) => response.json())
      .then((jsonData) => {
        setTasks(jsonData.tasks || []);
        setError(null);
      })
      .catch(() => setError('Не вдалося завантажити завдання.'));
  }, []);

  useEffect(
    function () {
      fetchTasks();
    },
    [fetchTasks]
  );

  function addTaskHandler(event) {
    event.preventDefault();
    fetch(API_URL + '/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer abc',
      },
      body: JSON.stringify({ title, text }),
    })
      .then((response) => response.json())
      .then(() => {
        setTitle('');
        setText('');
        fetchTasks();
      })
      .catch(() => setError('Не вдалося зберегти завдання.'));
  }

  return (
    <div>
      {error && <p className="error">{error}</p>}
      <section className="card">
        <h2>Нове завдання</h2>
        <form onSubmit={addTaskHandler}>
          <label htmlFor="title">Назва</label>
          <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <label htmlFor="text">Опис</label>
          <textarea id="text" rows="3" value={text} onChange={(e) => setText(e.target.value)} />
          <button>Додати завдання</button>
        </form>
      </section>
      <section className="card">
        <h2>Список завдань</h2>
        <button className="alt" onClick={fetchTasks}>Оновити список</button>
        {tasks.length === 0 && <p>Завдань ще немає.</p>}
        <ul>
          {tasks.map((task, index) => (
            <li className="task" key={index}>
              <h3>{task.title}</h3>
              <p>{task.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;
