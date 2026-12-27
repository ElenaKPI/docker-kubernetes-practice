import React, { useState } from 'react';

function GoalInput(props) {
  const [enteredGoalText, setEnteredGoalText] = useState('');

  function goalSubmitHandler(event) {
    event.preventDefault();
    if (enteredGoalText.trim().length === 0) {
      alert('Некоректний текст — введіть довший!');
      return;
    }
    props.onAddGoal(enteredGoalText);
    setEnteredGoalText('');
  }

  return (
    <section className="card">
      <form onSubmit={goalSubmitHandler}>
        <label htmlFor="text">Нова ціль</label>
        <input
          type="text"
          id="text"
          value={enteredGoalText}
          onChange={(event) => setEnteredGoalText(event.target.value)}
        />
        <button>Додати ціль</button>
      </form>
    </section>
  );
}

export default GoalInput;
