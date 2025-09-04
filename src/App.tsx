import { useState } from "react";
import "./app.css";
import InputField from "./components/InputField/InputField";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const isUsernameInvalid = username.length < 10;
  const isPasswordInvalid = password.length < 8;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-6 rounded shadow-md space-y-6">
        <h1 className="text-2xl font-semibold text-center text-gray-700">
          Login Form
        </h1>

        <InputField
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          label="Username"
          placeholder="Enter your username"
          helperText="Minimum 5 characters required"
          errorMessage=" Enter a Valid Username "
          invalid={isUsernameInvalid}
          variant="outlined"
          size="md"
        />

        <InputField
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          label="Password"
          placeholder="Enter your password"
          helperText="Minimum 6 characters required"
          errorMessage="Enter your Password"
          invalid={isPasswordInvalid}
          variant="filled"
          size="md"
        />
      </div>
    </div>
  );
}

export default App;
