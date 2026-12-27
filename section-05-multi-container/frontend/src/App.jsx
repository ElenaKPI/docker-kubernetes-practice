import React, { useState, useEffect } from 'react';

import GoalInput from './components/GoalInput.jsx';
import CourseGoals from './components/CourseGoals.jsx';

// Код React виконується у БРАУЗЕРІ, а не в контейнері, тому тут
// не можна вживати ім'я контейнера — лише адресу, опубліковану на хості.
// За замовчуванням це http://localhost (порт 80), але адресу можна
// змінити змінною VITE_BACKEND_URL під час запуску чи збирання.
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost';

function App() {
  const [loadedGoals, setLoadedGoals] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(function () {
    async function fetchData() {
      setIsLoading(true);
      try {
        const response = await fetch(BACKEND_URL + '/goals');
        const resData = await response.json();
        if (!response.ok) {
          throw new Error(resData.message || 'Не вдалося завантажити цілі.');
        }
        setLoadedGoals(resData.goals);
      } catch (err) {
        setError(err.message || 'Не вдалося завантажити цілі.');
      }
      setIsLoading(false);
    }
    fetchData();
  }, []);

  async function addGoalHandler(goalText) {
    setIsLoading(true);
    try {
      const response = await fetch(BACKEND_URL + '/goals', {
        method: 'POST',
        body: JSON.stringify({ text: goalText }),
        headers: { 'Content-Type': 'application/json' },
      });
      const resData = await response.json();
      if (!response.ok) {
        throw new Error(resData.message || 'Не вдалося додати ціль.');
      }
      setLoadedGoals((prevGoals) => [
        { id: resData.goal.id, text: goalText },
        ...prevGoals,
      ]);
      setError(null);
    } catch (err) {
      setError(err.message || 'Не вдалося додати ціль.');
    }
    setIsLoading(false);
  }

  async function deleteGoalHandler(goalId) {
    setIsLoading(true);
    try {
      const response = await fetch(BACKEND_URL + '/goals/' + goalId, {
        method: 'DELETE',
      });
      const resData = await response.json();
      if (!response.ok) {
        throw new Error(resData.message || 'Не вдалося видалити ціль.');
      }
      setLoadedGoals((prevGoals) => prevGoals.filter((goal) => goal.id !== goalId));
      setError(null);
    } catch (err) {
      setError(err.message || 'Не вдалося видалити ціль.');
    }
    setIsLoading(false);
  }

  return (
    <div>
      {error && <p className="error">{error}</p>}
      <GoalInput onAddGoal={addGoalHandler} />
      {!isLoading && (
        <CourseGoals goals={loadedGoals} onDeleteGoal={deleteGoalHandler} />
      )}
    </div>
  );
}

export default App;
