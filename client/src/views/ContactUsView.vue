<template>
  <section class="contactUsPage">
    <HeaderComponent />
    <section class="content">
      <section class="contactInfo">
        <p>Group F:</p>
        <p>Kerreth Arula: kerreth.arula@ut.ee</p>
        <p>Nazar Zavrin: nazar.zavrin@ut.ee</p>
        <p>Grete Vällo: grete.vallo@ut.ee</p>
      </section>
    </section>
    <FooterComponent />
  </section>
</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';

export default {
  name: "ContactUsView",
  components: { HeaderComponent, FooterComponent },
};
</script>

<style scoped>
.contactUsPage {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.contactInfo {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #b5d9e7;
  border-radius: 12px;
  box-sizing: border-box;
  padding: 25px;
  margin: 5px;
  box-shadow: 0 6px 18px rgba(60, 75, 50, 0.18);
}

p {
  margin: 0.5em;
}
</style>
