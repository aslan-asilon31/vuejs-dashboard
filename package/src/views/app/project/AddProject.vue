<script lang="ts">
import { defineComponent, ref } from "vue";

// @ts-ignore
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
// @ts-ignore
import CKEditor from "@ckeditor/ckeditor5-vue";
import JobSelectOption from "@/elements/JobSelectOption.vue";
import avatar from "@/assets/images/no-img-avatar.png";
// @ts-ignore
import vSelect from "vue-select";

export default defineComponent({
  name: "addContent",
  // @ts-ignore
  components: {
    ckeditor: CKEditor.component,
    JobSelectOption,
    vSelect,
  },
  setup() {
    const editor = ref(ClassicEditor);
    const editorData = ref("");

    const editorConfig = {
      toolbar: ["heading", "|", "bold", "italic", "link", "bulletedList", "numberedList", "blockQuote"],
    };

    const src = ref(avatar);
    const handleUpload = (e: any) => {
      const reader = new FileReader();
      reader.onload = (event: any) => {
        src.value = event.target.result;
      };
      reader.readAsDataURL(e.target.files[0]);
    };
    return {
      editor,
      editorData,
      editorConfig,
      handleUpload,
      src,
    };
  },
});
</script>

<template>
  <div class="container-fluid">
    <div class="row page-titles">
      <ol class="breadcrumb">
        <li class="breadcrumb-item">
          <a href="javascript:void(0)">Projects</a>
        </li>
        <li class="breadcrumb-item active">
          <a href="javascript:void(0)">Add Project </a>
        </li>
      </ol>
    </div>
    <div class="row">
      <div class="col-xl-12">
        <div class="row">
          <div class="col-xl-8">
            <div class="card h-auto">
              <div class="card-body">
                <form>
                  <div class="mb-3">
                    <label class="form-label required">Project Name</label>
                    <input type="text" class="form-control" placeholder="Codebyte" />
                  </div>
                </form>
                <label class="form-label">Description</label>
                <div id="ckeditor">
                  <!-- @vue-ignore -->
                  <ckeditor :editor="editor" :config="editorConfig" v-model="editorData"></ckeditor>
                </div>
              </div>
            </div>
            <div class="card h-auto">
              <div class="card-header py-3">
                <h4 class="card-title--medium mb-0">Add Project Filed</h4>
              </div>
              <div class="card-body">
                <div class="row">
                  <div class="col-xl-4">
                    <div class="mb-3">
                      <label class="form-label required">Project Name</label>
                      <div class="dropdown bootstrap-select default-select w-100">
                        <JobSelectOption :options="[{ title: 'Codebyte' }, { title: 'Pixio' }, { title: 'W3crm' }, { title: 'Jiade' }]" />
                      </div>
                    </div>
                  </div>
                  <div class="col-xl-4">
                    <div class="mb-3">
                      <label for="exampleFormControlInput2" class="form-label required">Url</label>
                      <input type="text" class="form-control" id="exampleFormControlInput2" placeholder="codebyte.dexignlab.com" />
                    </div>
                  </div>
                  <div class="col-xl-4">
                    <div class="mb-3">
                      <label for="exampleFormControlInput3" class="form-label required">Owner</label>
                      <input type="text" class="form-control" id="exampleFormControlInput3" placeholder="Yatin xarma" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="card h-auto">
              <div class="card-header py-3">
                <h4 class="card-title--medium mb-0">Add Project Search</h4>
              </div>
              <div class="card-body">
                <div class="row">
                  <div class="col-xl-4">
                    <div class="mb-3">
                      <label class="form-label required">Project Name</label>
                      <div class="dropdown bootstrap-select default-select w-100">
                        <JobSelectOption :options="[{ title: 'Codebyte' }, { title: 'Pixio' }, { title: 'W3crm' }, { title: 'Jiade' }]" />
                      </div>
                    </div>
                  </div>
                  <div class="col-xl-4">
                    <div class="mb-3">
                      <label for="exampleFormControlInput4" class="form-label required">Project Description</label>
                      <input type="text" class="form-control" id="exampleFormControlInput4" placeholder="Simple AWS Project" />
                    </div>
                  </div>
                  <div class="col-xl-4">
                    <div class="mb-3">
                      <label for="exampleFormControlInput5" class="form-label required">Project State</label>
                      <input type="text" class="form-control" id="exampleFormControlInput5" placeholder="Created" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xl-4">
            <div class="right-sidebar-sticky">
              <div class="card h-auto">
                <div class="card-header py-3">
                  <h4 class="card-title--medium mb-0">Project Category</h4>
                </div>
                <div class="card-body">
                  <div class="form-check">
                    <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
                    <label class="form-check-label" for="flexCheckDefault"> Bulding </label>
                  </div>
                  <div class="form-check">
                    <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault-1" />
                    <label class="form-check-label" for="flexCheckDefault-1"> Commerical </label>
                  </div>
                  <div class="form-check">
                    <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault-3" />
                    <label class="form-check-label" for="flexCheckDefault-3"> Ecommerce </label>
                  </div>
                  <div class="form-check">
                    <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault-4" />
                    <label class="form-check-label" for="flexCheckDefault-4"> Crypto </label>
                  </div>
                </div>
              </div>
              <div class="card h-auto">
                <div class="card-header py-3">
                  <h4 class="card-title--medium mb-0">Tag</h4>
                </div>
                <div class="card-body">
                  <vSelect multiple :options="['orange', 'white', 'selected']" />
                </div>
              </div>
              <div class="card h-auto">
                <div class="card-header py-3">
                  <h4 class="card-title--medium mb-0">Status</h4>
                </div>
                <div class="card-body">
                  <label class="form-label">Status Type</label>
                  <div class="dropdown bootstrap-select form-control default-select h-auto wide">
                    <JobSelectOption :options="[{ title: 'Published' }, { title: 'Scheduled' }]" />
                  </div>
                </div>
              </div>
              <div class="card h-auto">
                <div class="card-header py-3">
                  <h4 class="card-title--medium mb-0">Project Name</h4>
                </div>
                <div class="card-body">
                  <label class="form-label">Select a store template</label>
                  <div class="dropdown bootstrap-select form-control default-select h-auto wide">
                    <JobSelectOption :options="[{ title: 'Codebyte' }, { title: 'Pixio' }, { title: 'Glower' }]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
