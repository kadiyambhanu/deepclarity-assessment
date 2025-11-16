import React, { useState } from 'react';

const QuizDisplay = ({ quizData }) => {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  if (!quizData) {
    return <div className="text-gray-500">No quiz data available</div>;
  }

  const handleAnswerSelect = (questionIndex, answer) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: answer,
    });
  };

  const calculateScore = () => {
    let correct = 0;
    const questions = quizData.quiz || [];
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.answer) {
        correct++;
      }
    });
    return { correct, total: questions.length };
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setShowResults(false);
  };

  const score = showResults ? calculateScore() : null;
  const questions = quizData.quiz || [];
  const difficultyColors = {
    easy: 'bg-green-100 text-green-800 border-green-300',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    hard: 'bg-red-100 text-red-800 border-red-300',
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Article Information Card */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">{quizData.title || 'Quiz'}</h2>
        
        {quizData.url && (
          <div className="mb-4">
            <a 
              href={quizData.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 underline text-sm"
            >
              {quizData.url}
            </a>
          </div>
        )}

        {quizData.summary && (
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Summary</h3>
            <p className="text-gray-600 leading-relaxed">{quizData.summary}</p>
          </div>
        )}

        {/* Key Entities */}
        {quizData.key_entities && Object.keys(quizData.key_entities).length > 0 && (
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Key Entities</h3>
            <div className="space-y-2">
              {quizData.key_entities.people && quizData.key_entities.people.length > 0 && (
                <div>
                  <span className="font-medium text-gray-600">People: </span>
                  <span className="text-gray-700">{quizData.key_entities.people.join(', ')}</span>
                </div>
              )}
              {quizData.key_entities.organizations && quizData.key_entities.organizations.length > 0 && (
                <div>
                  <span className="font-medium text-gray-600">Organizations: </span>
                  <span className="text-gray-700">{quizData.key_entities.organizations.join(', ')}</span>
                </div>
              )}
              {quizData.key_entities.locations && quizData.key_entities.locations.length > 0 && (
                <div>
                  <span className="font-medium text-gray-600">Locations: </span>
                  <span className="text-gray-700">{quizData.key_entities.locations.join(', ')}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Sections */}
        {quizData.sections && quizData.sections.length > 0 && (
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Article Sections</h3>
            <div className="flex flex-wrap gap-2">
              {quizData.sections.map((section, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                >
                  {section}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Quiz Questions */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-2xl font-bold mb-6 text-gray-800">Quiz Questions</h3>
        
        <div className="space-y-8">
          {questions.map((question, qIndex) => {
            const isCorrect = selectedAnswers[qIndex] === question.answer;
            const isSelected = selectedAnswers[qIndex] === question.answer;
            const showExplanation = showResults && (isSelected || selectedAnswers[qIndex]);

            return (
              <div
                key={qIndex}
                className={`p-6 border-2 rounded-lg ${
                  showResults
                    ? isCorrect
                      ? 'border-green-500 bg-green-50'
                      : selectedAnswers[qIndex]
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-300'
                    : 'border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xl font-semibold text-gray-800">
                    {qIndex + 1}. {question.question}
                  </h4>
                  {question.difficulty && (
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                      difficultyColors[question.difficulty] || difficultyColors.medium
                    }`}>
                      {question.difficulty.toUpperCase()}
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  {question.options.map((option, oIndex) => {
                    const isSelectedOption = selectedAnswers[qIndex] === option;
                    const isCorrectOption = option === question.answer;
                    const optionLabel = String.fromCharCode(65 + oIndex); // A, B, C, D

                    return (
                      <label
                        key={oIndex}
                        className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors ${
                          showResults
                            ? isCorrectOption
                              ? 'bg-green-100 border-2 border-green-500'
                              : isSelectedOption && !isCorrectOption
                              ? 'bg-red-100 border-2 border-red-500'
                              : 'bg-gray-50 border-2 border-gray-200'
                            : isSelectedOption
                            ? 'bg-blue-100 border-2 border-blue-500'
                            : 'bg-gray-50 border-2 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`question-${qIndex}`}
                          value={option}
                          checked={isSelectedOption}
                          onChange={() => handleAnswerSelect(qIndex, option)}
                          disabled={showResults}
                          className="mr-3"
                        />
                        <span className="font-medium mr-2">{optionLabel}.</span>
                        <span className="flex-1">{option}</span>
                        {showResults && isCorrectOption && (
                          <span className="text-green-600 font-bold ml-2">✓ Correct</span>
                        )}
                      </label>
                    );
                  })}
                </div>

                {showExplanation && question.explanation && (
                  <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                    <p className="text-sm text-gray-700">
                      <strong>Explanation:</strong> {question.explanation}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-between items-center">
          {!showResults ? (
            <button
              onClick={handleSubmit}
              disabled={Object.keys(selectedAnswers).length !== questions.length}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              Submit Quiz
            </button>
          ) : (
            <div className="flex items-center gap-4">
              <div className="text-2xl font-bold">
                Score: {score.correct} / {score.total} (
                {Math.round((score.correct / score.total) * 100)}%)
              </div>
              <button
                onClick={handleReset}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                Reset Quiz
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Related Topics */}
      {quizData.related_topics && quizData.related_topics.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Related Topics for Further Reading</h3>
          <div className="flex flex-wrap gap-2">
            {quizData.related_topics.map((topic, idx) => (
              <a
                key={idx}
                href={`https://en.wikipedia.org/wiki/${topic.replace(/\s+/g, '_')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium"
              >
                {topic}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizDisplay;
