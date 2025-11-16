import React, { useState, useEffect } from 'react';
import { getQuizzes, getQuiz } from '../services/api';
import HistoryTable from '../components/HistoryTable';
import QuizDisplay from '../components/QuizDisplay';

const HistoryTab = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchQuizzes = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getQuizzes();
      setQuizzes(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch quiz history');
      console.error('Error fetching quizzes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const handleQuizSelect = async (quiz) => {
    try {
      const fullQuiz = await getQuiz(quiz.id);
      setSelectedQuiz(fullQuiz);
      setShowModal(true);
    } catch (err) {
      console.error('Error fetching quiz details:', err);
      // Try to use the quiz data directly if available
      if (quiz.quiz || quiz.quiz_data) {
        setSelectedQuiz(quiz);
        setShowModal(true);
      } else {
        setError('Failed to load quiz details');
      }
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedQuiz(null);
  };

  const handleDelete = (quizId) => {
    setQuizzes(quizzes.filter(q => q.id !== quizId));
    if (selectedQuiz && selectedQuiz.id === quizId) {
      handleCloseModal();
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Quiz History</h1>
        <p className="text-gray-600">
          View and manage your previously generated quizzes. Click on any row to view details.
        </p>
      </div>

      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading quiz history...</p>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded">
          <p className="font-semibold">Error:</p>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && (
        <HistoryTable
          quizzes={quizzes}
          onQuizSelect={handleQuizSelect}
          onDelete={handleDelete}
          onRefresh={fetchQuizzes}
        />
      )}

      {/* Modal for Quiz Details */}
      {showModal && selectedQuiz && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto relative">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center z-10">
              <h2 className="text-2xl font-bold text-gray-800">Quiz Details</h2>
              <button
                onClick={handleCloseModal}
                className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
              >
                ×
              </button>
            </div>
            <div className="p-6">
              <QuizDisplay quizData={selectedQuiz} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryTab;
