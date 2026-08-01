export default function LoginPage() {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="w-full max-w-md rounded-lg border p-6 shadow">
          <h1 className="mb-6 text-2xl font-bold">Login to ToonFlow AI</h1>
  
          <input
            type="email"
            placeholder="Email"
            className="mb-4 w-full rounded border p-3"
          />
  
          <input
            type="password"
            placeholder="Password"
            className="mb-4 w-full rounded border p-3"
          />
  
          <button className="w-full rounded bg-blue-600 p-3 text-white">
            Login
          </button>
        </div>
      </main>
    );
  }