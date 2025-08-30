import React from 'react';
import './ViewAllMeals.css';

function ViewAllMeals({ onGoBack }) {
  // Sample meals data - in a real app, this would come from props or API
  const meals = [
    { id: 1, name: 'Chicken Biryani', price: 15.99, country: 'India' },
    { id: 2, name: 'Margherita Pizza', price: 12.50, country: 'Italy' },
    { id: 3, name: 'Pad Thai', price: 13.75, country: 'Thailand' },
    { id: 4, name: 'Fish & Chips', price: 14.25, country: 'UK' },
    { id: 5, name: 'Tacos Al Pastor', price: 11.99, country: 'Mexico' },
    { id: 6, name: 'Ramen Bowl', price: 16.50, country: 'Japan' },
    { id: 7, name: 'Beef Burger', price: 13.99, country: 'USA' },
    { id: 8, name: 'Caesar Salad', price: 9.99, country: 'Italy' },
    { id: 9, name: 'Sushi Platter', price: 22.50, country: 'Japan' },
    { id: 10, name: 'Lamb Kebab', price: 18.75, country: 'Turkey' }
  ];

  return (
    <div className="view-all-meals">
      <div className="view-meals-container">
        <div className="view-meals-header">
          <h1>All Meals</h1>
          <button className="back-btn" onClick={onGoBack}>
            ← Back to Dashboard
          </button>
        </div>

        <div className="meals-summary">
          <p>Total Meals: <strong>{meals.length}</strong></p>
        </div>

        <div className="meals-table-wrapper">
          <table className="meals-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Meal Name</th>
                <th>Country</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {meals.map((meal, index) => (
                <tr key={meal.id}>
                  <td>{index + 1}</td>
                  <td className="meal-name">{meal.name}</td>
                  <td className="meal-country">{meal.country}</td>
                  <td className="meal-price">${meal.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {meals.length === 0 && (
          <div className="no-meals">
            <p>No meals available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewAllMeals;
