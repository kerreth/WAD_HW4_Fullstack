<template>
  <article class="post" @click="openPost">
    <header class="post-header">
      <span class="post-date">{{ formattedDate }}</span>
    </header>

    <section class="post-body">
      <p>{{ post.body }}</p>
    </section>
  </article>
</template>

<script>
export default {
  name: "PostComponent",

  props: ["post"],

  computed: {
    formattedDate() {
      return new Date(this.post.posted_at).toLocaleDateString("en-US", {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    }
  },

  methods: {
    openPost() {
      this.$router.push({
        name: "APost",
        params: { id: this.post.id }
      });
    }
  }
};
</script>

<style scoped>
.post {
  background-color: #c3e9f8;
  border-radius: 12px;
  padding: 15px;
  display: flex;
  flex-direction: column;
  cursor: pointer;
}

.post:hover {
  background-color: #b5d9e7;
}

.post-header {
  display: flex;
  justify-content: flex-end;
}

.post-date {
  color: #34495e;
  font-size: 1.1em;
}

.post-body {
  padding: 10px;
}

.post-body p {
  color: #34495e;
  font-size: 1.2em;
  overflow-wrap: anywhere;
}
</style>