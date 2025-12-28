<script lang="ts">
import { defineComponent, ref } from "vue";

// @ts-ignore
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import CKEditor from "@ckeditor/ckeditor5-vue";
import IMAGE from "@/constent/Theme";
import JobSelectOption from "@/elements/JobSelectOption.vue";
import avatar from "@/assets/images/no-img-avatar.png";
// @ts-ignore
import vSelect from "vue-select";
// @ts-ignore
import { useDropzone } from "vue3-dropzone";
import { storeToRefs } from "pinia";
import { useStore } from "@/stores/Store";

export default defineComponent({
  name: "addContent",
  components: {
    ckeditor: CKEditor.component,
    JobSelectOption,
    vSelect,
  },
  setup() {
    const urls = ref([]);
    const { emaiComposeMenuToggle } = storeToRefs(useStore());
    const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
      maxFiles: 4,
      accept: ".jpg, .jpeg, .png",
      onDrop: (acceptedFiles: any) => {
        acceptedFiles.forEach((file: any) => {
          const fileSrc = URL.createObjectURL(file);
          // @ts-ignore
          urls.value.push(fileSrc);
          setTimeout(() => {
            URL.revokeObjectURL(fileSrc);
          }, 1000);
        });
      },
    });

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
      getRootProps,
      getInputProps,
      isDragActive,
      open,
      urls,
      emaiComposeMenuToggle,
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
          <a href="javascript:void(0)">Ecommerce</a>
        </li>
        <li class="breadcrumb-item">
          <a href="javascript:void(0)">Products</a>
        </li>
        <li class="breadcrumb-item active">
          <a href="javascript:void(0)">Add Product </a>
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
                    <label class="form-label required">Product Name</label>
                    <input type="text" class="form-control" placeholder="Sample product" />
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
                <h4 class="card-title--medium mb-0">Media</h4>
              </div>
              <div class="card-body">
                <div class="dz-default ic-message upload-img mb-3">
                  <form action="#" class="dropzone dz-clickable dz-started" @click="open">
                    <div class="fallback" v-bind="getRootProps()" :style="`justify-content: ${urls.length > 0 ? 'start' : 'center'}`">
                      <input name="file" v-bind="getInputProps()" />
                      <div v-if="urls[0]" class="doropImagebox" v-for="(ele, ind) in urls" :key="ind">
                        <img class="dropImage" :src="ele" alt="" srcset="" />
                      </div>
                      <p v-else>Drop files here to upload</p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <div class="card h-auto">
              <div class="card-header py-3">
                <h4 class="card-title--medium mb-0">Pricing</h4>
              </div>
              <div class="card-body">
                <form>
                  <div class="mb-3">
                    <label class="form-label required">Base Price</label>
                    <input type="number" class="form-control" placeholder="Sample product" />
                  </div>
                  <label class="form-label required mt-3">Discount Type</label>
                  <ul class="nav nav-pills mb-4" role="tablist">
                    <li class="nav-item" role="presentation">
                      <a href="#navpills2-1" class="nav-link active" data-bs-toggle="tab" aria-expanded="false" aria-selected="true" role="tab">NO Discount</a>
                    </li>
                    <li class="nav-item" role="presentation">
                      <a href="#navpills2-2" class="nav-link" data-bs-toggle="tab" aria-expanded="false" aria-selected="false" tabindex="-1" role="tab">Percentage</a>
                    </li>
                    <li class="nav-item" role="presentation">
                      <a href="#navpills2-3" class="nav-link" data-bs-toggle="tab" aria-expanded="true" aria-selected="false" tabindex="-1" role="tab">Fixed Price</a>
                    </li>
                  </ul>
                  <div class="tab-content">
                    <div id="navpills2-1" class="tab-pane active">
                      <div class="row">
                        <div class="col-xl-6">
                          <div class="mb-3">
                            <label for="exampleFormControlInput1" class="form-label required">Tax Class</label>
                            <input type="text" class="form-control" id="exampleFormControlInput1" placeholder="Taxable Goods" />
                          </div>
                        </div>
                        <div class="col-xl-6">
                          <div class="mb-3">
                            <label for="exampleFormControlInput2" class="form-label required">VAT Amount (%)</label>
                            <input type="number" class="form-control" id="exampleFormControlInput2" placeholder="35" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div id="navpills2-2" class="tab-pane">
                      <div class="row">
                        <div class="col-xl-6">
                          <div class="mb-3">
                            <label for="exampleFormControlInput7" class="form-label required">Tax Class</label>
                            <input type="text" class="form-control" id="exampleFormControlInput7" placeholder="Taxable Goods" />
                          </div>
                        </div>
                        <div class="col-xl-6">
                          <div class="mb-3">
                            <label for="exampleFormControlInput3" class="form-label required">VAT Amount (%)</label>
                            <input type="number" class="form-control" id="exampleFormControlInput3" placeholder="35" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div id="navpills2-3" class="tab-pane">
                      <div class="row">
                        <div class="col-xl-12">
                          <div class="mb-3">
                            <label for="exampleFormControlInput4" class="form-label required">Fixed Discounted Price</label>
                            <input type="text" class="form-control" id="exampleFormControlInput4" placeholder="Discounted price" />
                          </div>
                        </div>
                        <div class="col-xl-6">
                          <div class="mb-3">
                            <label for="exampleFormControlInput5" class="form-label required">Tax Class</label>
                            <input type="text" class="form-control" id="exampleFormControlInput5" placeholder="Taxable Goods" />
                          </div>
                        </div>
                        <div class="col-xl-6">
                          <div class="mb-3">
                            <label for="exampleFormControlInput6" class="form-label required">VAT Amount (%)</label>
                            <input type="number" class="form-control" id="exampleFormControlInput6" placeholder="35" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div class="col-xl-4">
            <div class="right-sidebar-sticky">
              <div class="card">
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
                  <h4 class="card-title--medium mb-0">Tag</h4>
                </div>
                <div class="card-body">
                  <v-select id="multi-value-select" multiple ref="openDropDownMenu" :options="[{ title: 'orange' }, { title: 'white' }, { title: 'purple' }]" label="title" />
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
                  <h4 class="card-title--medium mb-0">Product Template</h4>
                </div>
                <div class="card-body">
                  <label class="form-label">Select a store template</label>
                  <div class="dropdown bootstrap-select form-control default-select h-auto wide">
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

<style scoped>
.dropzone {
  display: grid;
  place-items: center;
  min-height: 10.325rem !important;
}

.dropImage {
  border-radius: 20px;
  overflow: hidden;
  width: 100px;
  height: 100px;
  position: relative;
  display: block;
  z-index: 10;
}

.fallback {
  display: flex;
  flex-wrap: wrap;
  gap: 2vmax;
  width: 100%;
  padding: 10px;
}
</style>
