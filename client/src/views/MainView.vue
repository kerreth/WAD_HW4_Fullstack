<template>
  <section class="mainPage">
    <HeaderComponent />

    <section class="mainview">
      <aside class="leftbar"></aside>

      <section class="postsArea">

        <section class="logoutButtonSection">
          <button class="logoutButton" @click="logout">Logout</button>
        </section>
        <p v-if="error" class="error-message">{{ error }}</p>
        <p v-else-if="posts.length === 0" class="no-posts">
          No posts available
        </p>
        <PostComponent v-for="post in posts" :key="post.id" :post="post" />

        <section class="postButtons">
          <button class="add-post" @click="addPost">Add post</button>
          <button class="delete-all" @click="deleteAll">Delete all</button>
        </section>

      </section>

      <aside class="rightbar"></aside>
    </section>

    <FooterComponent />
  </section>
</template>

<script>

import PostComponent from '@/components/PostComponent.vue';
import HeaderComponent from '@/components/HeaderComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';

export default {
  name: 'MainView',
  components: { PostComponent, HeaderComponent, FooterComponent },
  data() {
    return {
      posts: [],
      error: ""
    };
  },

  mounted() {
    this.fetchPosts();
  },

  methods: {
    fetchPosts() {
      this.error = "";
      fetch('http://localhost:3000/api/posts', {
        credentials: 'include'
      })
        .then(async (response) => {
          const result = await response.json();
          if (!response.ok) throw new Error(result.error || result);
          this.posts = result;
        })
        .catch((err) => {
          console.log(err.message);
          this.error = err.message;
        });
    },

    logout() {
      fetch("http://localhost:3000/auth/logout", {
        credentials: 'include',
      })
        .then((response) => response.json())
        .then((data) => {
          console.log(data);
          console.log('jwt removed');
          //console.log('jwt removed:' + auth.authenticated());
          this.$router.push("/login");
        })
        .catch((e) => {
          console.log(e);
          console.log("error logout");
        });
    },
    addPost() {
      this.$router.push("/addPost");
    },
    deleteAll() {
      this.error = "";
      fetch('http://localhost:3000/api/posts', {
        method: 'DELETE',
        credentials: 'include'
      })
        .then(async (response) => {
          const result = await response.json();
          if (!response.ok) throw new Error(result.error || result);
          this.fetchPosts();
        })
        .catch((err) => {
          console.log(err.message);
          this.error = err.message;
        });
    },
  }
};

</script>

<style scoped>
.mainPage {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.mainview {
  flex: 1;
  display: flex;
  flex-direction: row;
  overflow: hidden;
  /* posts area and bars go under the footer and header to apply scrolling*/
  gap: 10px;
  /*Gap between the bars and posts area*/
}

.leftbar,
.rightbar {
  background-color: #b5d9e7;
  flex: 1;
  border-radius: 12px;
}

.postsArea {
  flex: 1 1 1000px;
  /*Fills the entire width of the page*/
  max-width: 1000px;
  overflow-y: auto;
  /*Allows scrolling only in the posts area so the header and bars are always in place*/
  display: flex;
  flex-direction: column;
  gap: 10px;
  /*Gap between posts*/
  padding-right: 8px;
  /* So the scrollbar isn't too close to the posts*/

}

.no-posts {
  text-align: center;
  color: #b5d9e7;
  font-size: 18px;
  padding: 20px;
}

.postButtons {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  gap: 10px;
}

.logoutButton,
.add-post,
.delete-all {
  background-color: #123d4c;
  color: white;
  border: none;
  border-radius: 12px;
  padding: 14px 35px;
  cursor: pointer;
  font-size: 18px;
  font-weight: bold;
  min-width: 140px;
}

.logoutButton:hover,
.add-post:hover,
.delete-all:hover {
  background-color: #6588a0;
}

.logoutButtonSection {
  display: flex;
  justify-content: center;
  margin-top: 10px;
}

.error-message {
  color: #ffcccc;
  text-align: center;
  font-weight: bold;
}

/* Posts scrollbar */
.postsArea::-webkit-scrollbar {
  width: 10px;
}

.postsArea::-webkit-scrollbar-track {
  background-color: #eeeeee;
  border-radius: 10px;
}

.postsArea::-webkit-scrollbar-thumb {
  background-color: #b5d9e7;
  border-radius: 10px;
}

.postsArea::-webkit-scrollbar-thumb:hover {
  background-color: #b5d9e7;
}

@media (max-width: 900px) {

  .leftbar,
  .rightbar {
    width: 10%;
    min-width: 50px;
  }
}


@media (max-width: 450px) {

  .leftbar,
  .rightbar {
    display: none;
  }

  .mainview {
    gap: 0;
  }

  .postsArea {
    padding: 0 10px;
  }

  .logoutButton,
  .add-post,
  .delete-all {
    min-width: 110px;
    padding: 10px 15px;
    font-size: 14px;
  }
}
</style>
