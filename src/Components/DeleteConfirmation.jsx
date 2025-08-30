import React from 'react';
import './DeleteConfirmation.css';

function DeleteConfirmation({ mealName, onConfirm, onCancel }) {
  return (
    <div className="delete-confirmation">
      <div className="delete-confirmation-container">
        <h2>Delete Meal</h2>
        <div className="confirmation-message">
          <p>Are you sure you want to delete this meal?</p>
          {mealName && (
            <div className="meal-name">
              <strong>"{mealName}"</strong>
            </div>
          )}
        </div>
        
        <div className="confirmation-buttons">
          <button 
            className="confirm-btn yes-btn"
            onClick={onConfirm}
          >
            Yes
          </button>
          <button 
            className="confirm-btn cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmation;
