

const user = {
    email: "absulute2@gmail.com",
    password: "absolute23"
}
export function init() {
    const loginBtn = document.getElementById("login")

    loginBtn.addEventListener("click", async () => {
        try {
            const pp = await fetch("https://absolute-cinema-backend.onrender.com/api/v1/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(user)

            })
            const data = await pp.json()

         console.log(data);

        } catch (error) {
            console.error("login error", error)
        }
    })
}