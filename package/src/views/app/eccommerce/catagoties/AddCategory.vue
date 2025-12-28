<script lang="ts">
import { defineComponent, ref } from "vue";

// @ts-ignore
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import CKEditor from "@ckeditor/ckeditor5-vue";
import JobSelectOption from "@/elements/JobSelectOption.vue";
import avatar from "@/assets/images/no-img-avatar.png";
import IMAGE from "@/constent/Theme";

export default defineComponent({
  name: "addContent",
  // @ts-ignore
  components: {
    ckeditor: CKEditor.component,
    JobSelectOption,
  },
  setup() {
    const editor = ref(ClassicEditor);
    const editorData = ref("");
    const checked = ref();
    const subCheckbox = ref(0);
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
      checked,
      subCheckbox,
    };
  },
  data() {
    return {
      imageData: "",
      IMAGE,
    };
  },
  methods: {
    checkboxHandler(btn: string) {
      switch (btn) {
        case "one":
          this.checked = false;
          break;
        case "two":
          this.checked = true;
          break;
      }
    },
  },
});
</script>

<template>
  <div class="container-fluid">
    <div class="row page-titles">
      <ol class="breadcrumb">
        <li class="breadcrumb-item">
          <a href="javascript:void(0)">Categories</a>
        </li>
        <li class="breadcrumb-item active">
          <a href="javascript:void(0)">Add Category</a>
        </li>
      </ol>
    </div>

    <!-- Row -->
    <div class="row">
      <div class="col-xl-12">
        <div class="row">
          <div class="col-xl-8">
            <div class="card h-auto">
              <div class="card-body">
                <form>
                  <div class="mb-3">
                    <label class="form-label required">Category Name</label>
                    <input type="text" class="form-control" placeholder="Food" />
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
              <div class="card-body">
                <form>
                  <div class="mb-3">
                    <label class="form-label required">Meta Tag Title</label>
                    <input type="text" class="form-control" placeholder="Meta Tag Name" />
                  </div>
                </form>
                <label class="form-label">Meta Tag Description</label>
                <div id="ckeditor1">
                  <!-- @vue-ignore -->
                  <ckeditor :editor="editor" :config="editorConfig" v-model="editorData"></ckeditor>
                </div>
                <div class="mt-3">
                  <label class="form-label required">Meta Tag Keywords</label>
                  <input type="text" class="form-control" placeholder="Meta Tag Keywords" />
                </div>
              </div>
            </div>
            <div class="card h-auto">
              <div class="card-header d-block py-3">
                <h4 class="card-title--medium mb-0">Automation</h4>
              </div>
              <div class="card-body">
                <div class="row">
                  <div class="col-xl-6 col-sm-6">
                    <div :class="`check-ai ${!checked && 'active'}`" @click="checkboxHandler('one')">
                      <div class="form-check">
                        <input class="form-check-input" type="radio" value="manual" name="automationSelect" id="ManualInput" checked />
                        <label class="form-check-label" for="ManualInput">
                          <span class="text-dark d-block font-w600 fs-15 mb-2">Manual</span>
                          <span>Add products to this category one by one by manually selecting this category during product creation or update.</span>
                        </label>
                      </div>
                    </div>
                  </div>
                  <div class="col-xl-6 col-sm-6 mt-sm-0 mt-3">
                    <div :class="`check-ai ${checked && 'active'}`" @click="checkboxHandler('two')">
                      <div class="form-check">
                        <input class="form-check-input" type="radio" value="automatic" name="automationSelect" id="AutomaticInput" v-model="checked" />
                        <label class="form-check-label" for="AutomaticInput">
                          <span class="text-dark d-block font-w600 fs-15 mb-2">Automatic</span>
                          <span>Add products to this category one by one by manually selecting this category during product creation or update.</span>
                        </label>
                      </div>
                    </div>
                  </div>
                  <div class="col-xl-12">
                    <div :class="`check-sub-bx mt-3 ${checked && 'dismiss'}`" style="display: none">
                      <div class="row">
                        <div class="col-xl-3">
                          <div class="mb-3">
                            <label class="form-label required">Product Tag</label>
                            <div class="dropdown bootstrap-select default-select w-100">
                              <JobSelectOption :options="[{ title: 'Product Title' }, { title: 'Product Tag' }, { title: 'Product Price' }]" />
                            </div>
                          </div>
                        </div>
                        <div class="col-xl-3">
                          <div class="mb-3">
                            <label class="form-label required">Product Margin</label>

                            <div class="dropdown bootstrap-select default-select w-100">
                              <JobSelectOption :options="[{ title: 'is less then' }, { title: 'is equal to' }, { title: 'is greater then' }]" />
                            </div>
                          </div>
                        </div>
                        <div class="col-xl-3">
                          <div class="mb-3">
                            <label for="exampleFormControlInput1" class="form-label required">Quntity</label>
                            <input type="number" class="form-control" id="exampleFormControlInput1" placeholder="1" />
                          </div>
                        </div>

                        <div class="col-xl-3 align-self-end">
                          <div class="mb-3">
                            <button class="btn btn-primary btn-sm" id="add-btn" @click="subCheckbox++"><i class="fa-solid fa-plus me-3"></i>Add another condition</button>
                          </div>
                        </div>
                      </div>
                      <div class="row" v-for="(_, ind) in subCheckbox" :key="ind">
                        <div class="col-xl-3">
                          <div class="mb-3">
                            <label class="form-label required">Product Tag</label>
                            <div class="dropdown bootstrap-select default-select w-100">
                              <JobSelectOption :options="[{ title: 'Product Title' }, { title: 'Product Tag' }, { title: 'Product Price' }]" />
                            </div>
                          </div>
                        </div>
                        <div class="col-xl-3">
                          <div class="mb-3">
                            <label class="form-label required">Product Margin</label>

                            <div class="dropdown bootstrap-select default-select w-100">
                              <JobSelectOption :options="[{ title: 'is less then' }, { title: 'is equal to' }, { title: 'is greater then' }]" />
                            </div>
                          </div>
                        </div>
                        <div class="col-xl-3">
                          <div class="mb-3">
                            <label for="exampleFormControlInput1" class="form-label required">Quntity</label>
                            <input type="number" class="form-control" id="exampleFormControlInput1" placeholder="1" />
                          </div>
                        </div>
                      </div>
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
                  <h4 class="card-title--medium mb-0">Thumbnail</h4>
                </div>
                <div class="card-body">
                  <div class="avatar-upload d-flex align-items-center">
                    <div class="position-relative">
                      <div class="avatar-preview">
                        <div id="imagePreview" :style="`background-image: url(${src});`"></div>
                      </div>
                      <div class="change-btn d-flex align-items-center flex-wrap">
                        <input type="file" class="form-control d-none" id="imageUpload" accept=".png, .jpg, .jpeg" ref="fileInput" @change="handleUpload" />
                        <label for="imageUpload" class="btn btn-sm btn-primary light ms-0">Select Image</label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="card h-auto">
                <div class="card-header py-3">
                  <h4 class="card-title--medium mb-0">Status</h4>
                </div>
                <div class="card-body">
                  <label class="form-label">Status Type</label>
                  <div class="dropdown bootstrap-select form-control default-select h-auto wide dropup">
                    <JobSelectOption :options="[{ title: 'Published' }, { title: 'Scheduled' }]" />
                  </div>
                </div>
              </div>
              <div class="card h-auto">
                <div class="card-header py-3">
                  <h4 class="card-title--medium mb-0">Store Template</h4>
                </div>
                <div class="card-body">
                  <label class="form-label">Select a store template</label>
                  <div class="dropdown bootstrap-select form-control default-select h-auto wide dropup">
                    <JobSelectOption :options="[{ title: 'Electronics' }, { title: 'Office stationary' }, { title: 'Fashion' }]" />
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
