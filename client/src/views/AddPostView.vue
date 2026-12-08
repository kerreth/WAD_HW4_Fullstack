<template>
  <section class="addPostPage">
    <HeaderComponent />
    <section class="addPostBox">
      <h1 class="heading">Add Post</h1>
      <form @submit.prevent="addPost">
        <label for="body">
            <span> Body </span>
            <input id="body" type="text" name="body" placeholder="Body" v-model="post.body" required maxlength="300">
        </label>

        <button>Add</button>
      </form>
      <p v-if="error" class="error">{{ error }}</p>
    </section>
    <FooterComponent />
  </section>
</template>

<script>
import FooterComponent from '@/components/FooterComponent.vue';
import HeaderComponent from '@/components/HeaderComponent.vue';

export default {
  name: 'AddPostView',
  components: { HeaderComponent, FooterComponent },

  data() {
    return {
      error: "",  
      post: {
        body: '',
      }
    };
  },

  methods: {
    addPost() {
        var data = {
            body: this.post.body
        }

        fetch('http://localhost:3000/api/posts', {
            method: "POST",
            headers: {
                "Content-Type" : "application/json"
            }, 
            body: JSON.stringify(data)
        })
        .then(async (response) => {
            const result = await response.json();
            if (!response.ok) throw new Error(result.error || result);
            this.$router.push('/')
        })
        .catch((err) => {
            console.log(err);
            this.error = err.message;
        });
    }
  }
};
</script>

<style scoped>
.addPostPage {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.addPostBox {
  background-color: #b5d9e7;
  border-radius: 12px;
  text-align: center;
  box-sizing: border-box;
  padding: 1em;
  box-shadow: 0 6px 18px rgba(60, 75, 50, 0.18);
  margin: auto;
}


.addPostBox>.heading {
  font-weight: bold;
  font-size: 25px;
}

.addPostBox>p {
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


.error {
  color: #c62828;
  font-size: 13px;
  text-align: left;
  padding-left: 35px;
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
