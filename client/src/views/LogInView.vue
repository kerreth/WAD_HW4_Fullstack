<template>
  <section class="loginPage">
    <HeaderComponent />
    <section class="loginBox">
      <h1 class="welcome">Welcome</h1>
      <p>Please Log In</p>
      <form @submit.prevent="login">
        <label for="email">
          <span> Email </span>
          <input id="email" type="email" name="email" placeholder="Email" v-model="email" required>
        </label>

        <label for="password">
          <span> Password </span>
          <input id="password" type="password" name="password" placeholder="Password" v-model="password" required>
        </label>
        <p class="passwordIsNotValid" v-if="passwordErrors.length > 0 && password">
          Password is not valid:
        </p>
        <ul v-if="passwordErrors.length > 0 && password" class="error">
          <li v-for="error in passwordErrors" :key="error">
            {{ error }}
          </li>
        </ul>
        <p v-if="serverError" class="error"> {{ serverError }} </p>
        <section class="buttons">
          <button type="submit">Log In</button>
          Or
          <button @click="$router.push('/signup')">Sign Up</button>
        </section>
      </form>
    </section>
    <FooterComponent />
  </section>
</template>

<script>
import FooterComponent from '@/components/FooterComponent.vue';
import HeaderComponent from '@/components/HeaderComponent.vue';

export default {
  name: 'LogInView',
  components: { HeaderComponent, FooterComponent },

  data() {
    return {
      email: '',
      password: '',
      serverError: '',
    };
  },

  computed: {
    passwordErrors() {
      const errors = [];

      if (this.password.length < 8 || this.password.length >= 15) {
        errors.push('Password must be 8-14 characters long');
      }

      if (!/[A-Z]/.test(this.password)) {
        errors.push('Password must include at least one uppercase letter');
      }
      if ((this.password.match(/[a-z]/g) || []).length < 2) {
        errors.push('Password must include at least two lowercase letters');
      }
      if (!/[0-9]/.test(this.password)) {
        errors.push('Password must include at least one number');
      }
      if (!/^[A-Z]/.test(this.password)) {
        errors.push('Password must start with an uppercase letter');
      }
      if (!this.password.includes('_')) {
        errors.push('Password must contain an underscore (_)');
      }
      return errors;
    }

  },
  methods: {
    login() {
      this.serverError = '';
      if (this.passwordErrors.length > 0) {
        return;
      }
      var data = {
        email: this.email,
        password: this.password
      };
      fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: 'include',
        body: JSON.stringify(data),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.error) {
            this.serverError = data.error;
          } else if (data.user_id) {
            console.log(data);
            this.$router.push("/");
          }
        })
        .catch((e) => {
          console.log(e);
          console.log("error");
        });
    }
  }
};
</script>

<style scoped>
.loginPage {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.loginBox {
  background-color: #b5d9e7;
  border-radius: 12px;
  text-align: center;
  box-sizing: border-box;
  padding: 1em;
  box-shadow: 0 6px 18px rgba(60, 75, 50, 0.18);
  margin: auto;
}

form {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.loginBox>.welcome {
  font-weight: bold;
  font-size: 25px;
  margin: 0;
}

.loginBox>p {
  margin: 0.5em;
  font-size: 18px;
}

input {
  min-width: 0;
  box-sizing: border-box;
  padding: 8px;
  margin: 5px 0;
  background-color: #fffdf7;
  border: 1px solid #899b7a;
  font-size: 16px;
  border-radius: 12px;
  text-align: center;
}

.passwordIsNotValid {
  margin: 0.5em;
}

.error {
  color: #c62828;
  font-size: 13px;
  text-align: left;
  padding-left: 20px;
  margin: 0;
}

button {
  background-color: #123d4c;
  color: white;
  padding: 10px 22px;
  border: none;
  font-weight: bold;
  border-radius: 12px;
  cursor: pointer;
  margin-top: 0.5em;
  font-size: 1em;
}

button:hover {
  background-color: #6588a0;
}

.buttons {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.7em;
}

label {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  width: 100%;
}

label span {
  margin-right: 0.5em;
  ;
}
</style>
