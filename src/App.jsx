import { useState, useEffect } from 'react';

const NumberGuessingGame = () => {
  // Game state
  const [targetNumber, setTargetNumber] = useState(0);
  const [guess, setGuess] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [gameWon, setGameWon] = useState(false);
  const [difficulty, setDifficulty] = useState('medium');
  const [gameStarted, setGameStarted] = useState(false);
  const [leaderboard, setLeaderboard] = useState([]);
  const [playerName, setPlayerName] = useState('');

  // Difficulty settings
  const difficulties = {
    easy: { range: 50, label: 'Easy (1-50)' },
    medium: { range: 100, label: 'Medium (1-100)' },
    hard: { range: 200, label: 'Hard (1-200)' }
  };

  // Initialize leaderboard with sample data for demonstration
  useEffect(() => {
    // Since localStorage isn't supported in this environment, we'll start with sample data
    const sampleScores = [
      { name: 'Alice', attempts: 3, difficulty: 'easy', date: new Date().toLocaleDateString() },
      { name: 'Bob', attempts: 7, difficulty: 'medium', date: new Date().toLocaleDateString() },
      { name: 'Charlie', attempts: 12, difficulty: 'hard', date: new Date().toLocaleDateString() }
    ];
    if (leaderboard.length === 0) {
      setLeaderboard(sampleScores);
    }
  }, []);

  // Generate random number based on difficulty
  const generateRandomNumber = () => {
    const range = difficulties[difficulty].range;
    return Math.floor(Math.random() * range) + 1;
  };

  // Start new game
  const startNewGame = () => {
    setTargetNumber(generateRandomNumber());
    setGuess('');
    setAttempts(0);
    setFeedback('');
    setGameWon(false);
    setGameStarted(true);
  };

  // Handle guess submission
  const handleGuess = (e) => {
    if (e) e.preventDefault();
    if (!guess) return;
    
    const guessNumber = parseInt(guess);
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (guessNumber === targetNumber) {
      setFeedback('🎉 Correct! You won!');
      setGameWon(true);
      
      // Add to leaderboard if player name is provided
      if (playerName.trim()) {
        const newScore = {
          name: playerName.trim(),
          attempts: newAttempts,
          difficulty: difficulty,
          date: new Date().toLocaleDateString()
        };
        
        const updatedScores = [...leaderboard, newScore]
          .sort((a, b) => a.attempts - b.attempts)
          .slice(0, 10); // Keep only top 10
        
        setLeaderboard(updatedScores);
        // Note: In a real app, you would save to localStorage here
        // localStorage.setItem('guessingGameScores', JSON.stringify(updatedScores));
      }
    } else if (guessNumber > targetNumber) {
      setFeedback('📉 Too High! Try a lower number.');
    } else {
      setFeedback('📈 Too Low! Try a higher number.');
    }
    
    setGuess('');
  };

  // Reset game completely
  const resetGame = () => {
    setGameStarted(false);
    setGameWon(false);
    setGuess('');
    setAttempts(0);
    setFeedback('');
    setPlayerName('');
  };

  // Clear leaderboard
  const clearLeaderboard = () => {
    setLeaderboard([]);
    // Note: In a real app, you would also clear localStorage here
    // localStorage.removeItem('guessingGameScores');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-teal-500 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-white text-center mb-8 drop-shadow-lg">
          🎲 Number Guessing Game
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Game Area */}
          <div className="lg:col-span-2 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            {!gameStarted ? (
              <div className="text-center space-y-6">
                <h2 className="text-2xl font-semibold text-white mb-4">Ready to Play?</h2>
                
                {/* Player Name Input */}
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Enter your name (optional)"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    className="w-full max-w-sm px-4 py-2 rounded-lg border-2 border-white/30 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:border-white/60 focus:bg-white/30 transition-all"
                  />
                </div>

                {/* Difficulty Selection */}
                <div className="mb-6">
                  <label className="block text-white text-lg font-medium mb-3">Choose Difficulty:</label>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    {Object.entries(difficulties).map(([key, diff]) => (
                      <button
                        key={key}
                        onClick={() => setDifficulty(key)}
                        className={`px-6 py-3 rounded-lg font-medium transition-all ${
                          difficulty === key
                            ? 'bg-white text-purple-600 shadow-lg scale-105'
                            : 'bg-white/20 text-white hover:bg-white/30 hover:scale-102'
                        }`}
                      >
                        {diff.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={startNewGame}
                  className="px-8 py-4 bg-gradient-to-r from-pink-500 to-orange-500 text-white font-bold text-xl rounded-xl hover:from-pink-600 hover:to-orange-600 transform hover:scale-105 transition-all shadow-lg"
                >
                  Start Game 🚀
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-2xl font-semibold text-white mb-2">
                    Guess the number between 1 and {difficulties[difficulty].range}
                  </h2>
                  <p className="text-white/80">Difficulty: {difficulties[difficulty].label}</p>
                  {playerName && (
                    <p className="text-white/80">Player: {playerName}</p>
                  )}
                </div>

                {/* Attempts Counter */}
                <div className="text-center">
                  <div className="inline-block bg-white/20 rounded-full px-6 py-2">
                    <span className="text-white font-medium">Attempts: {attempts}</span>
                  </div>
                </div>

                {/* Feedback */}
                {feedback && (
                  <div className={`text-center p-4 rounded-lg ${
                    gameWon 
                      ? 'bg-green-500/20 border-2 border-green-400' 
                      : 'bg-blue-500/20 border-2 border-blue-400'
                  }`}>
                    <p className="text-white text-lg font-medium">{feedback}</p>
                  </div>
                )}

                {/* Game Input or Results */}
                {!gameWon ? (
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <input
                        type="number"
                        value={guess}
                        onChange={(e) => setGuess(e.target.value)}
                        placeholder="Enter your guess"
                        min="1"
                        max={difficulties[difficulty].range}
                        onKeyPress={(e) => e.key === 'Enter' && guess && handleGuess(e)}
                        className="flex-1 px-4 py-3 rounded-lg border-2 border-white/30 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:border-white/60 focus:bg-white/30 transition-all text-lg"
                      />
                      <button
                        onClick={handleGuess}
                        disabled={!guess}
                        className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold rounded-lg hover:from-green-600 hover:to-blue-600 transform hover:scale-105 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                      >
                        Guess! 🎯
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center space-y-4">
                    <div className="bg-gradient-to-r from-green-400 to-blue-400 p-6 rounded-xl">
                      <h3 className="text-2xl font-bold text-white mb-2">Congratulations! 🏆</h3>
                      <p className="text-white text-lg">
                        You guessed the number <strong>{targetNumber}</strong> in <strong>{attempts}</strong> attempts!
                      </p>
                    </div>
                    <div className="flex gap-3 justify-center">
                      <button
                        onClick={startNewGame}
                        className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-lg hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-lg"
                      >
                        Play Again 🎮
                      </button>
                      <button
                        onClick={resetGame}
                        className="px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-bold rounded-lg hover:from-gray-600 hover:to-gray-700 transform hover:scale-105 transition-all shadow-lg"
                      >
                        New Setup 🔄
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Leaderboard */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">🏆 Leaderboard</h3>
              {leaderboard.length > 0 && (
                <button
                  onClick={clearLeaderboard}
                  className="px-3 py-1 bg-red-500/20 text-red-200 text-sm rounded-lg hover:bg-red-500/30 transition-all"
                >
                  Clear
                </button>
              )}
            </div>
            
            {leaderboard.length === 0 ? (
              <p className="text-white/70 text-center py-8">No scores yet! Play a game to get started.</p>
            ) : (
              <div className="space-y-2">
                {leaderboard.map((score, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg ${
                      index === 0 
                        ? 'bg-gradient-to-r from-yellow-400/20 to-orange-400/20 border border-yellow-400/30' 
                        : 'bg-white/5'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-white font-medium">
                        {index === 0 ? '👑' : `${index + 1}.`} {score.name}
                      </span>
                      <span className="text-white/80 text-sm">{score.attempts} attempts</span>
                    </div>
                    <div className="text-white/60 text-xs">
                      {score.difficulty} • {score.date}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NumberGuessingGame;
