<template>
  <div class="authincation h-100">
    <div class="container h-100">
      <div class="row justify-content-center h-100 align-items-center">
        <div class="col-md-6">
          <div class="authincation-content">
            <div class="row no-gutters">
              <div class="col-xl-12">
                <div class="auth-form">
                  <div class="text-center mb-3">
                    <img src="../../assets/images/logo-full.png" alt="" />
                  </div>
                  <h4 class="text-center mb-4">Account Locked</h4>
                  <form @submit="submitHandler">
                    <div class="form-group">
                      <label><strong>Password</strong></label>
                      <input type="password" class="form-control" value="Password" required />
                    </div>
                    <div class="text-center">
                      <button type="submit" class="btn btn-primary btn-block">Unlock</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import router from "@/router";
import { defineComponent, ref } from "vue";
import { RouterLink } from "vue-router";
// import bg from "@/assets/images/pic1.svg";

export default defineComponent({
  name: "login_",
  components: { RouterLink },
  data() {
    return {
      // bg,
    };
  },
  setup() {
    const show = ref(false);
    return { show };
  },
  methods: {
    submitHandler() {
      router.push("/");
    },
  },
});
</script>

<style scoped></style>
