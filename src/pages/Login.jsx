export default function Login() {
  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4 text-center">Login</h2>

      <input className="border p-2 rounded w-full mb-3" placeholder="Email" />
      <input className="border p-2 rounded w-full mb-3" placeholder="Password" type="password" />

      <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">Login</button>
    </div>
  );
}