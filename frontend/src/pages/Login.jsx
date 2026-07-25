function Login() {
  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:5000/auth/google";
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Google OAuth MERN</h1>

        <p>Secure Login with Google</p>

        <button onClick={handleGoogleLogin}>
          Continue with Google
        </button>
      </div>
    </div>
  );
}

export default Login;