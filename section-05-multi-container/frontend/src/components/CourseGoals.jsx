import React from 'react';

function CourseGoals(props) {
  const hasNoGoals = !props.goals || props.goals.length === 0;

  return (
    <section className="card">
      <h2>Ваші цілі</h2>
      {hasNoGoals && <p>Цілей ще немає. Додайте першу!</p>}
      <ul>
        {props.goals.map((goal) => (
          <li
            className="goal"
            key={goal.id}
            title="Клацніть, щоб видалити"
            onClick={() => props.onDeleteGoal(goal.id)}
          >
            {goal.text}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default CourseGoals;
