const HISTORY_KEY = 'agri_prediction_history';

export const savePrediction = (predictionData) => {
  try {
    const existingHistory = getHistory();
    const newEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...predictionData
    };
    
    const updatedHistory = [newEntry, ...existingHistory];
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
    return newEntry;
  } catch (error) {
    console.error("Error saving to history:", error);
    return null;
  }
};

export const getHistory = () => {
  try {
    const history = localStorage.getItem(HISTORY_KEY);
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error("Error retrieving history:", error);
    return [];
  }
};

export const deleteHistoryItem = (id) => {
  try {
    const existingHistory = getHistory();
    const updatedHistory = existingHistory.filter(item => item.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
    return updatedHistory;
  } catch (error) {
    console.error("Error deleting history item:", error);
    return null;
  }
};

export const clearAllHistory = () => {
  try {
    localStorage.removeItem(HISTORY_KEY);
    return [];
  } catch (error) {
    console.error("Error clearing history:", error);
    return null;
  }
};
