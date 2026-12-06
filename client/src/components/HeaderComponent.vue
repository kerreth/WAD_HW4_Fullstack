<template>
  <header class="header">
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/contacts">Contacts</router-link>
    </nav>
  </header>
</template>

<script>
export default {
  name: "HeaderComponent",
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
header {
  background-color: #b5d9e7;
  border-radius: 12px;
  display: flex;
  align-items: center;
  margin: 0.5em;
  font-weight: bold;
  justify-content: center;
  /*Header stays above every element*/
}

nav {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0.2em;
}

nav a {
  padding: 0.2em;
  text-transform: uppercase;
  text-decoration: none;
  font-size: 1.5em;
  color: #34495e;
}

nav a:hover {
  /*Pseudo class*/
  background-color: #87a3ad;
  color: #000000;
  border-radius: 0.5em;
}

nav a.router-link-exact-active {
  color: #0073d1;
}

@media (max-width: 600px) {
  nav a {
    font-size: 1.25em;
  }
}
</style>
