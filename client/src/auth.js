export default {
    user: { authenticated: false },
    authenticated: async function () {
        await fetch("http://localhost:3000/auth/authenticate", {
            credentials: 'include',
        })
            .then((response) => response.json())
            .then((data) => {
                console.log(data);
                if ('authenticated' in data) {
                    this.user.authenticated = data.authenticated;
                } else {
                    alert(data);
                }
            })
            .catch((e) => {
                console.log(e);
                console.log("error logout");
            });
        return this.user.authenticated;
    }

}