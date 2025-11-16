const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const generateQuiz = async (url) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/generate-quiz`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error generating quiz:', error);
    throw error;
  }
};

export const getQuizzes = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/quizzes`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching quizzes:', error);
    throw error;
  }
};

export const getQuiz = async (quizId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/quizzes/${quizId}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching quiz:', error);
    throw error;
  }
};

export const deleteQuiz = async (quizId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/quizzes/${quizId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error deleting quiz:', error);
    throw error;
  }
};
