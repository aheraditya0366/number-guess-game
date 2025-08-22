import { useState, useEffect } from "react";

// Login/Register Modal Component
const LoginModal = ({
  isRegistering,
  registerForm,
  loginForm,
  authError,
  setRegisterForm,
  setLoginForm,
  setShowLogin,
  setIsRegistering,
  setAuthError,
  handleRegister,
  handleLogin,
}) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-2 sm:p-4 z-50">
    <div className="bg-white rounded-2xl p-4 sm:p-6 md:p-8 w-full max-w-md mx-2 sm:mx-4">
      <div className="flex justify-between items-center mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
          {isRegistering ? "Create Account" : "Login"}
        </h2>
        <button
          onClick={() => {
            setShowLogin(false);
            setIsRegistering(false);
            setAuthError("");
          }}
          className="text-gray-500 hover:text-gray-700 text-xl sm:text-2xl"
        >
          ×
        </button>
      </div>

      {authError && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-3 sm:px-4 py-2 sm:py-3 rounded mb-3 sm:mb-4 text-sm sm:text-base">
          {authError}
        </div>
      )}

      <div className="space-y-3 sm:space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Username
          </label>
          <input
            type="text"
            required
            value={isRegistering ? registerForm.username : loginForm.username}
            onChange={(e) => {
              const value = e.target.value;
              if (isRegistering) {
                setRegisterForm((prev) => ({ ...prev, username: value }));
              } else {
                setLoginForm((prev) => ({ ...prev, username: value }));
              }
            }}
            className="w-full px-3 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm sm:text-base"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            required
            value={isRegistering ? registerForm.password : loginForm.password}
            onChange={(e) => {
              const value = e.target.value;
              if (isRegistering) {
                setRegisterForm((prev) => ({ ...prev, password: value }));
              } else {
                setLoginForm((prev) => ({ ...prev, password: value }));
              }
            }}
            className="w-full px-3 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm sm:text-base"
          />
        </div>

        {isRegistering && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              required
              value={registerForm.confirmPassword}
              onChange={(e) =>
                setRegisterForm((prev) => ({
                  ...prev,
                  confirmPassword: e.target.value,
                }))
              }
              className="w-full px-3 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm sm:text-base"
            />
          </div>
        )}

        <button
          type="button"
          onClick={isRegistering ? handleRegister : handleLogin}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 sm:py-3 px-4 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all font-medium text-sm sm:text-base"
        >
          {isRegistering ? "Create Account" : "Login"}
        </button>
      </div>

      <div className="mt-3 sm:mt-4 text-center">
        <button
          onClick={() => {
            setIsRegistering(!isRegistering);
            setAuthError("");
          }}
          className="text-purple-600 hover:text-purple-800 text-sm"
        >
          {isRegistering
            ? "Already have an account? Login"
            : "Need an account? Register"}
        </button>
      </div>

      {!isRegistering && (
        <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800 font-medium mb-1 sm:mb-2">
            Demo Account:
          </p>
          <p className="text-xs text-blue-700">Username: demo</p>
          <p className="text-xs text-blue-700">Password: demo123</p>
        </div>
      )}
    </div>
  </div>
);

const NumberGuessingGame = () => {
  // Authentication state
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [showLogin, setShowLogin] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [isRegistering, setIsRegistering] = useState(false);
  const [authError, setAuthError] = useState("");

  // Game state
  const [targetNumber, setTargetNumber] = useState(0);
  const [guess, setGuess] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [gameWon, setGameWon] = useState(false);
  const [difficulty, setDifficulty] = useState("medium");
  const [gameStarted, setGameStarted] = useState(false);
  const [leaderboard, setLeaderboard] = useState([]);

  // Difficulty settings
  const difficulties = {
    easy: { range: 50, label: "Easy (1-50)" },
    medium: { range: 100, label: "Medium (1-100)" },
    hard: { range: 200, label: "Hard (1-200)" },
  };

  // Initialize with data from localStorage or sample data
  useEffect(() => {
    // Load users from localStorage
    const savedUsers = localStorage.getItem("numberGameUsers");
    const savedLeaderboard = localStorage.getItem("numberGameLeaderboard");

    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    } else {
      // Initialize with sample data if no saved users
      const sampleUsers = [
        {
          id: 1,
          username: "demo",
          password: "demo123",
          createdAt: new Date().toISOString(),
        },
        {
          id: 2,
          username: "player1",
          password: "pass123",
          createdAt: new Date().toISOString(),
        },
      ];
      setUsers(sampleUsers);
      localStorage.setItem("numberGameUsers", JSON.stringify(sampleUsers));
    }

    if (savedLeaderboard) {
      setLeaderboard(JSON.parse(savedLeaderboard));
    } else {
      // Initialize with sample scores if no saved leaderboard
      const sampleScores = [
        {
          id: 1,
          userId: 1,
          username: "demo",
          attempts: 5,
          difficulty: "medium",
          date: new Date().toLocaleDateString(),
        },
        {
          id: 2,
          userId: 2,
          username: "player1",
          attempts: 8,
          difficulty: "easy",
          date: new Date().toLocaleDateString(),
        },
        {
          id: 3,
          userId: 1,
          username: "demo",
          attempts: 12,
          difficulty: "hard",
          date: new Date().toLocaleDateString(),
        },
      ];
      setLeaderboard(sampleScores);
      localStorage.setItem(
        "numberGameLeaderboard",
        JSON.stringify(sampleScores)
      );
    }
  }, []);

  // Authentication functions
  const handleLogin = () => {
    setAuthError("");

    const user = users.find(
      (u) =>
        u.username === loginForm.username && u.password === loginForm.password
    );
    if (user) {
      setCurrentUser(user);
      setShowLogin(false);
      setLoginForm({ username: "", password: "" });
    } else {
      setAuthError("Invalid username or password");
    }
  };

  const handleRegister = () => {
    setAuthError("");

    // Validation
    if (registerForm.password !== registerForm.confirmPassword) {
      setAuthError("Passwords do not match");
      return;
    }

    if (registerForm.password.length < 3) {
      setAuthError("Password must be at least 3 characters long");
      return;
    }

    if (users.find((u) => u.username === registerForm.username)) {
      setAuthError("Username already exists");
      return;
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      username: registerForm.username,
      password: registerForm.password,
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem("numberGameUsers", JSON.stringify(updatedUsers));

    setCurrentUser(newUser);
    setShowLogin(false);
    setRegisterForm({ username: "", password: "", confirmPassword: "" });
    setIsRegistering(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    resetGame();
  };

  // Clear all data (for testing purposes)
  const clearAllData = () => {
    if (
      window.confirm(
        "Are you sure you want to clear all user data and scores? This cannot be undone."
      )
    ) {
      localStorage.removeItem("numberGameUsers");
      localStorage.removeItem("numberGameLeaderboard");
      setUsers([]);
      setLeaderboard([]);
      setCurrentUser(null);
      resetGame();
      // Reinitialize with sample data
      window.location.reload();
    }
  };

  // Generate random number based on difficulty
  const generateRandomNumber = () => {
    const range = difficulties[difficulty].range;
    return Math.floor(Math.random() * range) + 1;
  };

  // Start new game
  const startNewGame = () => {
    setTargetNumber(generateRandomNumber());
    setGuess("");
    setAttempts(0);
    setFeedback("");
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
      setFeedback("🎉 Correct! You won!");
      setGameWon(true);

      // Add to leaderboard for logged-in users
      if (currentUser) {
        const newScore = {
          id: Date.now(),
          userId: currentUser.id,
          username: currentUser.username,
          attempts: newAttempts,
          difficulty: difficulty,
          date: new Date().toLocaleDateString(),
        };

        const updatedScores = [...leaderboard, newScore]
          .sort((a, b) => a.attempts - b.attempts)
          .slice(0, 20); // Keep top 20

        setLeaderboard(updatedScores);
        localStorage.setItem(
          "numberGameLeaderboard",
          JSON.stringify(updatedScores)
        );
      }
    } else if (guessNumber > targetNumber) {
      setFeedback("📉 Too High! Try a lower number.");
    } else {
      setFeedback("📈 Too Low! Try a higher number.");
    }

    setGuess("");
  };

  // Reset game completely
  const resetGame = () => {
    setGameStarted(false);
    setGameWon(false);
    setGuess("");
    setAttempts(0);
    setFeedback("");
  };

  // Get user's personal stats
  const getUserStats = () => {
    if (!currentUser) return null;

    const userScores = leaderboard.filter(
      (score) => score.userId === currentUser.id
    );
    if (userScores.length === 0) return null;

    const totalGames = userScores.length;
    const avgAttempts =
      userScores.reduce((sum, score) => sum + score.attempts, 0) / totalGames;
    const bestScore = Math.min(...userScores.map((score) => score.attempts));

    return {
      totalGames,
      avgAttempts: Math.round(avgAttempts * 10) / 10,
      bestScore,
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-teal-500 p-2 sm:p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 sm:mb-8 gap-4">
          <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold text-white drop-shadow-lg text-center sm:text-left">
            🎲 Number Guessing Game
          </h1>

          <div className="flex items-center gap-2 sm:gap-4">
            {currentUser ? (
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                <div className="text-white text-center sm:text-right">
                  <p className="font-medium text-sm sm:text-base">
                    Welcome, {currentUser.username}!
                  </p>
                  {getUserStats() && (
                    <p className="text-xs sm:text-sm text-white/80">
                      Games: {getUserStats().totalGames} | Best:{" "}
                      {getUserStats().bestScore}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleLogout}
                    className="px-3 sm:px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-all border border-white/30 text-sm sm:text-base"
                  >
                    Logout
                  </button>
                  {currentUser.username === "demo" && (
                    <button
                      onClick={clearAllData}
                      className="px-2 sm:px-3 py-2 bg-red-500/20 text-white rounded-lg hover:bg-red-500/30 transition-all border border-red-400/30 text-sm"
                      title="Clear all data (Demo only)"
                    >
                      🗑️
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                className="px-4 sm:px-6 py-2 sm:py-3 bg-white text-purple-600 font-bold rounded-lg hover:bg-white/90 transition-all shadow-lg text-sm sm:text-base"
              >
                Login / Register
              </button>
            )}
          </div>
        </div>

        {!currentUser ? (
          /* Guest View */
          <div className="text-center space-y-6 sm:space-y-8">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 md:p-8 border border-white/20">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4">
                Welcome to the Number Guessing Game!
              </h2>
              <p className="text-white/80 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 px-2">
                Test your guessing skills across different difficulty levels.
                Login or register to save your scores and compete on the
                leaderboard!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
                <div className="bg-white/5 p-4 sm:p-6 rounded-xl">
                  <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">🎯</div>
                  <h3 className="font-bold text-white mb-1 sm:mb-2 text-sm sm:text-base">
                    Multiple Difficulties
                  </h3>
                  <p className="text-white/70 text-xs sm:text-sm">
                    Choose from Easy, Medium, or Hard modes
                  </p>
                </div>
                <div className="bg-white/5 p-4 sm:p-6 rounded-xl">
                  <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">🏆</div>
                  <h3 className="font-bold text-white mb-1 sm:mb-2 text-sm sm:text-base">
                    Leaderboard
                  </h3>
                  <p className="text-white/70 text-xs sm:text-sm">
                    Compete with other players for the best scores
                  </p>
                </div>
                <div className="bg-white/5 p-4 sm:p-6 rounded-xl sm:col-span-2 md:col-span-1">
                  <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">📊</div>
                  <h3 className="font-bold text-white mb-1 sm:mb-2 text-sm sm:text-base">
                    Track Progress
                  </h3>
                  <p className="text-white/70 text-xs sm:text-sm">
                    Monitor your improvement over time
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowLogin(true)}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-pink-500 to-orange-500 text-white font-bold text-lg sm:text-xl rounded-xl hover:from-pink-600 hover:to-orange-600 transform hover:scale-105 transition-all shadow-lg"
              >
                Get Started 🚀
              </button>
            </div>

            {/* Guest Leaderboard */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/20">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 text-center">
                🏆 Top Players
              </h3>
              {leaderboard.slice(0, 5).map((score, index) => (
                <div
                  key={score.id}
                  className={`p-2 sm:p-3 rounded-lg mb-2 ${
                    index === 0
                      ? "bg-gradient-to-r from-yellow-400/20 to-orange-400/20"
                      : "bg-white/5"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-white font-medium text-sm sm:text-base">
                      {index === 0 ? "👑" : `${index + 1}.`} {score.username}
                    </span>
                    <span className="text-white/80 text-xs sm:text-sm">
                      {score.attempts} attempts
                    </span>
                  </div>
                  <div className="text-white/60 text-xs sm:text-sm">
                    {score.difficulty} • {score.date}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Logged-in User View */
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
            {/* Main Game Area */}
            <div className="xl:col-span-2 bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/20">
              {!gameStarted ? (
                <div className="text-center space-y-4 sm:space-y-6">
                  <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">
                    Ready to Play?
                  </h2>

                  {/* Difficulty Selection */}
                  <div className="mb-4 sm:mb-6">
                    <label className="block text-white text-base sm:text-lg font-medium mb-2 sm:mb-3">
                      Choose Difficulty:
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center">
                      {Object.entries(difficulties).map(([key, diff]) => (
                        <button
                          key={key}
                          onClick={() => setDifficulty(key)}
                          className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-all text-sm sm:text-base ${
                            difficulty === key
                              ? "bg-white text-purple-600 shadow-lg scale-105"
                              : "bg-white/20 text-white hover:bg-white/30 hover:scale-102"
                          }`}
                        >
                          {diff.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={startNewGame}
                    className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-pink-500 to-orange-500 text-white font-bold text-lg sm:text-xl rounded-xl hover:from-pink-600 hover:to-orange-600 transform hover:scale-105 transition-all shadow-lg"
                  >
                    Start Game 🚀
                  </button>
                </div>
              ) : (
                <div className="space-y-4 sm:space-y-6">
                  <div className="text-center">
                    <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-white mb-2 px-2">
                      Guess the number between 1 and{" "}
                      {difficulties[difficulty].range}
                    </h2>
                    <p className="text-white/80 text-sm sm:text-base">
                      Difficulty: {difficulties[difficulty].label}
                    </p>
                  </div>

                  {/* Attempts Counter */}
                  <div className="text-center">
                    <div className="inline-block bg-white/20 rounded-full px-4 sm:px-6 py-2">
                      <span className="text-white font-medium text-sm sm:text-base">
                        Attempts: {attempts}
                      </span>
                    </div>
                  </div>

                  {/* Feedback */}
                  {feedback && (
                    <div
                      className={`text-center p-3 sm:p-4 rounded-lg mx-2 sm:mx-0 ${
                        gameWon
                          ? "bg-green-500/20 border-2 border-green-400"
                          : "bg-blue-500/20 border-2 border-blue-400"
                      }`}
                    >
                      <p className="text-white text-base sm:text-lg font-medium">
                        {feedback}
                      </p>
                    </div>
                  )}

                  {/* Game Input or Results */}
                  {!gameWon ? (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                        <input
                          type="number"
                          value={guess}
                          onChange={(e) => setGuess(e.target.value)}
                          placeholder="Enter your guess"
                          min="1"
                          max={difficulties[difficulty].range}
                          onKeyDown={(e) =>
                            e.key === "Enter" && guess && handleGuess(e)
                          }
                          className="flex-1 px-3 sm:px-4 py-2 sm:py-3 rounded-lg border-2 border-white/30 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:border-white/60 focus:bg-white/30 transition-all text-base sm:text-lg"
                        />
                        <button
                          onClick={handleGuess}
                          disabled={!guess}
                          className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold rounded-lg hover:from-green-600 hover:to-blue-600 transform hover:scale-105 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none text-sm sm:text-base"
                        >
                          Guess! 🎯
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center space-y-4">
                      <div className="bg-gradient-to-r from-green-400 to-blue-400 p-4 sm:p-6 rounded-xl mx-2 sm:mx-0">
                        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                          Congratulations! 🏆
                        </h3>
                        <p className="text-white text-base sm:text-lg">
                          You guessed the number <strong>{targetNumber}</strong>{" "}
                          in <strong>{attempts}</strong> attempts!
                        </p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center px-2 sm:px-0">
                        <button
                          onClick={startNewGame}
                          className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-lg hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-lg text-sm sm:text-base"
                        >
                          Play Again 🎮
                        </button>
                        <button
                          onClick={resetGame}
                          className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-bold rounded-lg hover:from-gray-600 hover:to-gray-700 transform hover:scale-105 transition-all shadow-lg text-sm sm:text-base"
                        >
                          New Setup 🔄
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Sidebar with Stats and Leaderboard */}
            <div className="space-y-4 sm:space-y-6">
              {/* Personal Game History */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/20">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">
                  🎯 Your Game History
                </h3>

                {leaderboard.filter((score) => score.userId === currentUser.id)
                  .length === 0 ? (
                  <p className="text-white/70 text-center py-6 sm:py-8 text-sm sm:text-base">
                    No games played yet!
                  </p>
                ) : (
                  <div className="space-y-2">
                    {leaderboard
                      .filter((score) => score.userId === currentUser.id)
                      .map((score, index) => (
                        <div
                          key={score.id}
                          className="p-2 sm:p-3 rounded-lg bg-purple-500/20 border border-purple-400/30"
                        >
                          <div className="flex justify-between items-center">
                            <span className="text-white font-medium text-sm sm:text-base">
                              Game #{index + 1}
                            </span>
                            <span className="text-white/80 text-xs sm:text-sm">
                              {score.attempts} attempts
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span
                              className={`px-2 py-1 rounded text-xs font-medium ${
                                score.difficulty === "easy"
                                  ? "bg-green-500/20 text-green-300"
                                  : score.difficulty === "medium"
                                  ? "bg-yellow-500/20 text-yellow-300"
                                  : "bg-red-500/20 text-red-300"
                              }`}
                            >
                              {score.difficulty.toUpperCase()}
                            </span>
                            <span className="text-white/60">{score.date}</span>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>

              {/* Global Leaderboard */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/20">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">
                  🏆 Global Leaderboard
                </h3>

                {leaderboard.length === 0 ? (
                  <p className="text-white/70 text-center py-6 sm:py-8 text-sm sm:text-base">
                    No scores yet!
                  </p>
                ) : (
                  <div className="space-y-2">
                    {leaderboard.slice(0, 10).map((score, index) => (
                      <div
                        key={score.id}
                        className={`p-2 sm:p-3 rounded-lg ${
                          index === 0
                            ? "bg-gradient-to-r from-yellow-400/20 to-orange-400/20 border border-yellow-400/30"
                            : index === 1
                            ? "bg-gradient-to-r from-gray-300/20 to-gray-400/20 border border-gray-400/30"
                            : index === 2
                            ? "bg-gradient-to-r from-orange-400/20 to-orange-500/20 border border-orange-400/30"
                            : score.userId === currentUser.id
                            ? "bg-blue-500/20 border border-blue-400/30"
                            : "bg-white/5 border border-white/10"
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-white font-medium text-sm sm:text-base">
                            {index === 0
                              ? "👑"
                              : index === 1
                              ? "🥈"
                              : index === 2
                              ? "🥉"
                              : `${index + 1}.`}{" "}
                            {score.username}
                            {score.userId === currentUser.id && (
                              <span className="text-blue-300 text-xs ml-1 sm:ml-2">
                                (You)
                              </span>
                            )}
                          </span>
                          <span className="text-white/80 text-xs sm:text-sm">
                            {score.attempts} attempts
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              score.difficulty === "easy"
                                ? "bg-green-500/20 text-green-300"
                                : score.difficulty === "medium"
                                ? "bg-yellow-500/20 text-yellow-300"
                                : "bg-red-500/20 text-red-300"
                            }`}
                          >
                            {score.difficulty.toUpperCase()}
                          </span>
                          <span className="text-white/60">{score.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Login Modal */}
      {showLogin && (
        <LoginModal
          isRegistering={isRegistering}
          registerForm={registerForm}
          loginForm={loginForm}
          authError={authError}
          setRegisterForm={setRegisterForm}
          setLoginForm={setLoginForm}
          setShowLogin={setShowLogin}
          setIsRegistering={setIsRegistering}
          setAuthError={setAuthError}
          handleRegister={handleRegister}
          handleLogin={handleLogin}
        />
      )}
    </div>
  );
};

export default NumberGuessingGame;
