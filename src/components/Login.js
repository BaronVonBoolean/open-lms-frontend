import './Login.css';
import { useNavigate } from "react-router";

function Login() {
    const navigate = useNavigate();
    async function handleSubmit(event) {
        event.preventDefault();
        // Handle login logic here
        let response = await fetch('http://localhost:3000/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: event.target.username.value,
                password: event.target.password.value,
            }),
        })

        response = await response.json();
        console.log(response);
        const token = response.token;
        localStorage.setItem('lms-auth-token', token);
        navigate('/dashboard/' + response.user);
    }

    return (
        <div class="login-container">
            <h2>Login Page</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="username">Username:</label>
                    <input type="text" id="username" name="username" />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" name="password" />
                </div>
                <button type="submit">Login</button>
            </form>
        </div>
    )
}

export default Login;