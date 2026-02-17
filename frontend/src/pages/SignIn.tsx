export default function SignIn() {
  const handleGitHub = () => {
    window.location.href = "http://localhost:4000/auth/signin/github";
  };

  return (
    <div>
      <h2>Sign In</h2>
      <button onClick={handleGitHub}>Continue with GitHub</button>
    </div>
  );
}
