<!-- @format -->

<script lang="ts" setup>
import { watchEffect, watch, onMounted } from "vue";
// import router from "@/router";
import Cards from "@/elements/Cards.vue";
import Charts from "@/elements/home/Charts.vue";
import UserData from "@/elements/home/UserData.vue";
import router from "@/router";

watchEffect(() => {
    if (!router.currentRoute.value.query.theme) {
        if (router.currentRoute.value.name == "Dark") {
            document.body.setAttribute("data-theme-version", "dark");
        } else {
            document.body.setAttribute("data-theme-version", "light");
        }
    }
});
</script>

<template>
    <div class="container-fluid">
        <div class="modal fade" id="addProjectSidebar">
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
                                <input type="text" class="form-control">
                            </div>
                            <div class="form-group">
                                <label class="text-black font-w500">Dadeline</label>
                                <div class="cal-icon"><input type="date" class="form-control"><i
                                        class="far fa-calendar-alt"></i></div>
                            </div>
                            <div class="form-group">
                                <label class="text-black font-w500">Client Name</label>
                                <input type="text" class="form-control">
                            </div>
                            <div class="form-group">
                                <button type="button" class="btn btn-primary">CREATE</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
        <div class="row">
            <Cards />
        </div>
        <div class="row">
            <Charts />
        </div>
        <div class="row">
            <UserData />
        </div>
    </div>
</template>
