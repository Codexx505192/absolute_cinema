import { register } from "/src/entities/user/api";
import { MyInput } from "/src/shared/ui/MyInput";
import { User } from "/src/entities/user/modal";

const app = document.querySelector("#app")

export function init() {
  const user = new User("muhammad", "password", "muhm@gmail.com",  "avatar", "fullName")

    

  console.log(user);
  console.log(register(user));

  const userNameInput = MyInput("username", "text", "Username", "/icons/user.svg")

  
  app.appendChild(userNameInput)
}
   

