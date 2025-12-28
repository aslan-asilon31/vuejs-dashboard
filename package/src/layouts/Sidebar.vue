<!-- @format -->

<script lang="ts" setup>
import { ref, watchEffect } from "vue";
import MenuItems from "@/layouts/Menu";
import router from "@/router";
import { useStore } from "@/stores/Store";
import { storeToRefs } from "pinia";

const { iconHover } = storeToRefs(useStore());
const addActive = ref("Dashboard");
const showMenu = ref(false);

watchEffect(() => {
  MenuItems.map((el) => {
    if (router.currentRoute.value.fullPath == el.to) {
      addActive.value = String(el.title);
    }
    el.subMenuItems?.map((ell) => {
      if (router.currentRoute.value.fullPath == ell.to) {
        addActive.value = String(el.title);
      }
      ell.subMenuDownItems?.map((ele) => {
        if (router.currentRoute.value.fullPath == ele.to) {
          addActive.value = String(el.title);
        }
      });
    });
  });
});
</script>

<template>
  <div class="deznav" @mouseenter="iconHover = true" @mouseleave="iconHover = false">
    <div class="deznav-scroll mm-active ps ps--active-y overflow-auto">
      <a class="add-project-sidebar btn btn-primary" href="javascript:void(0)" data-bs-toggle="modal" data-bs-target="#addProjectSidebar">+ New Project</a>
      <ul class="metismenu" id="menu">
        <!-- <li class="menu-title border-top-0 pt-2">Main Menu</li> -->
        <template v-for="({ title, icons, className, subMenuItems, to }, ind) in MenuItems" :key="ind">
          <li v-if="className == 'sub-menu'" :class="addActive == title ? (!showMenu ? 'mm-active' : '') : ''">
            <RouterLink class="has-arrow" to="?" data-bs-toggle="collapse" :data-bs-target="`#collapseExample${ind}`" aria-expanded="false" @click="addActive == title ? (showMenu = !showMenu) : null">
              <i :class="icons"></i>{{ " " }}
              <span class="nav-text">{{ title }}</span>
            </RouterLink>
            <ul :class="`collapse mm-show ${addActive == title ? 'mm-active show' : ''}`" :id="`collapseExample${ind}`">
              <template v-for="({ menu, subMenuDownItems, className, to }, index) in subMenuItems" :key="index">
                <li v-if="className == 'sub-menu-down'">
                  <RouterLink class="has-arrow collapsed" to="?" data-bs-toggle="collapse" :data-bs-target="`#collapseExample2${index}`" aria-expanded="false">{{ menu }} </RouterLink>
                  <ul aria-expanded="false" :class="`collapse`" :id="`collapseExample2${index}`">
                    <li v-for="({ child, to }, ind) in subMenuDownItems" :key="ind">
                      <RouterLink :to="`${to}`">{{ child }}</RouterLink>
                    </li>
                  </ul>
                </li>
                <li v-else>
                  <RouterLink :to="`${to}`">{{ menu }}</RouterLink>
                </li>
              </template>
            </ul>
          </li>
          <li :class="`menu-title${['App', 'Components'].some((value) => title?.includes(value)) ? '' : 'border-top-0 pt-2'}`" v-else-if="className == 'menu-title'">
            {{ title }}
          </li>
          <li v-else>
            <RouterLink :to="`${to}`" aria-expanded="false">
              <i :class="icons"></i>
              <span class="nav-text">{{ title }}</span>
            </RouterLink>
          </li>
        </template>
      </ul>
      <div class="copyright">
        <p><strong>Fasto VueJs Admin Dashboard</strong> © {{ new Date().getFullYear() }} All Rights Reserved</p>
        <p class="fs-12">
          Made with
          <span
            class="heart"
            @click="(e: Event) => {
                    (e.target as HTMLSpanElement).classList.toggle('heart-blast')
                }"
          ></span>
          by DexignZone
        </p>
      </div>
    </div>
  </div>

  <div class="modal fade" id="addProjectSidebar"  aria-modal="false" role="dialog">
    <div class="modal-dialog" role="document">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Create Project</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
          <form>
            <div class="form-group">
              <label class="text-black font-w500">Project Name</label>
              <input type="text" class="form-control" />
            </div>
            <div class="form-group">
              <label class="text-black font-w500">Dadeline</label>
              <div class="cal-icon"><input type="date" class="form-control" /><i class="far fa-calendar-alt"></i></div>
            </div>
            <div class="form-group">
              <label class="text-black font-w500">Client Name</label>
              <input type="text" class="form-control" />
            </div>
            <div class="form-group">
              <button type="button" class="btn btn-primary">CREATE</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.mm-show {
  transition: all 0.3s linear;
}

.metismenu .active {
  color: var(--primary) !important;
}
</style>

<style scoped>
::-webkit-scrollbar {
  display: none;
}
</style>
