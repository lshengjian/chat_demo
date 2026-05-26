import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

export default function LoginPage({
  onLogin,
}: {
  onLogin: (userId: string, username: string) => void;
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");

  const register = useMutation(api.auth.register);
  const login = useMutation(api.auth.login);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (isRegister) {
      const result = await register({ username, password });
      if (result === null) {
        setError("用户名已存在");
        return;
      }
      onLogin(result, username);
    } else {
      const result = await login({ username, password });
      if (result === null) {
        setError("用户名或密码错误");
        return;
      }
      onLogin(result, username);
    }
  }

  return (
    <div className="page login-page">
      <form className="card" onSubmit={handleSubmit}>
        <h1>Convex 实时聊天</h1>
        <h2>{isRegister ? "注册" : "登录"}</h2>

        <label>
          用户名
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="输入用户名"
          />
        </label>

        <label>
          密码
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="输入密码"
          />
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit">{isRegister ? "注册并登录" : "登录"}</button>

        <p className="switch">
          {isRegister ? "已有账号？" : "没有账号？"}
          <button
            type="button"
            className="link"
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "去登录" : "去注册"}
          </button>
        </p>
      </form>
    </div>
  );
}
