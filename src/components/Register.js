import { useNavigate } from "react-router";

function Register() {
    const navigate = useNavigate();
    const handleSubmit = async (event) => {
        event.preventDefault();
        // Handle registration logic here
        let response = await fetch('http://localhost:3000/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: event.target.username.value,
                email: event.target.email.value,
                password: event.target.password.value,
            }),
        });

        response = await response.json();
        navigate('/login');
    };

    return <div>
        <h2>Register Page</h2>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="username">Username:</label>
                <input type="text" id="username" name="username" />
            </div>
            <div>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" />
            </div>
            <div>
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" />
            </div>
            <button type="submit">Register</button>
        </form> 
    </div>;
}

export default Register;