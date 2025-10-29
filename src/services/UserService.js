class UserService {
    async getUser(userId) {
        const user = await fetch(`http://localhost:3000/users/${userId}`,{
            headers: { 
                'lms-auth-token': localStorage.getItem('lms-auth-token') 
            }
        });
        return await user.json();
    };

    async getUserRoles() {
        const roles = await fetch(`http://localhost:3000/roles`,{
            headers: { 
                'lms-auth-token': localStorage.getItem('lms-auth-token') 
            }
        });
        return await roles.json();
    }
}

export default new UserService();