<template>
  <div class="container-fluid">
    <div class="row page-titles">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><a href="javascript:void(0)">CMS</a></li>
        <li class="breadcrumb-item active">
          <a href="javascript:void(0)">Blog Category</a>
        </li>
      </ol>
    </div>
    <div class="row">
      <div class="col-xl-12">
        <div class="row">
          <div class="col-xl-4">
            <div class="filter cm-content-box box-primary" >
              <div
                @click="dropDown.one = !dropDown.one"
                class="content-title SlideToolHeader collapse"
                data-bs-toggle="collapse"
                data-bs-target="#BlogCategory"
                aria-expanded="true"
              >
                <div class="cpa">Add Blog Category</div>
                <div class="tools">
                  <a
                    href="javascript:void(0);"
                    :class="`${dropDown.one ? '' : 'expand'} handle`"
                    ><i class="fal fa-angle-down"></i
                  ></a>
                </div>
              </div>
              <div class="cm-content-body form excerpt show" id="BlogCategory" >
                <div class="card-body">
                  <div class="mb-3">
                    <label class="form-label" for="Name">Name</label>
                    <input
                      id="Name"
                      name="Name"
                      type="text"
                      class="form-control"
                      placeholder="Name"
                    />
                  </div>
                  <div class="mb-3">
                    <label class="form-label" for="Slug">Slug</label>
                    <input
                      id="Slug"
                      name="Slug"
                      type="text"
                      class="form-control"
                      placeholder="Slug"
                    />
                  </div>
                  <div class="mb-3">
                    <label for="exampleFormControlTextarea1" class="form-label"
                      >Example textarea</label
                    >
                    <textarea
                      class="form-control"
                      id="exampleFormControlTextarea1"
                      rows="8"
                    ></textarea>
                  </div>
                  <div>
                    <button type="button" class="btn btn-primary">Save</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xl-8">
            <div class="filter cm-content-box box-primary">
              <div
                @click="dropDown.two = !dropDown.two"
                class="content-title SlideToolHeader collapse"
                data-bs-toggle="collapse"
                data-bs-target="#BlogList"
                aria-expanded="true"
              >
                <div class="cpa">Blog List</div>
                <div class="tools">
                  <a
                    href="javascript:void(0);"
                    :class="`${dropDown.two ? '' : 'expand'} handle`"
                    ><i class="fal fa-angle-down"></i
                  ></a>
                </div>
              </div>
              <div
                class="cm-content-body publish-content form excerpt"
                style=""
              >
                <div class="card-body collapse" id="BlogList">
                  <div class="table-responsive">
                    <table
                      class="table table-bordered table-striped verticle-middle table-responsive-sm"
                    >
                      <thead>
                        <tr>
                          <th scope="col">S.No</th>
                          <th scope="col">name</th>
                          <th scope="col">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>1</td>
                          <td>Beauty</td>
                          <td>
                            <div class="">
                              <a href="javascript:void(0);" class="text-hover"
                                >Edit</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >Up</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >down</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >delete</a
                              >
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>2</td>
                          <td>Fashion</td>
                          <td>
                            <div class="">
                              <a href="javascript:void(0);" class="text-hover"
                                >Edit</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >Up</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >down</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >delete</a
                              >
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>3</td>
                          <td>Lifestyle</td>
                          <td>
                            <div class="">
                              <a href="javascript:void(0);" class="text-hover"
                                >Edit</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >Up</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >down</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >delete</a
                              >
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>4</td>
                          <td>Food</td>
                          <td>
                            <div class="">
                              <a href="javascript:void(0);" class="text-hover"
                                >Edit</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >Up</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >down</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >delete</a
                              >
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>5</td>
                          <td>Beauty</td>
                          <td>
                            <div class="">
                              <a href="javascript:void(0);" class="text-hover"
                                >Edit</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >Up</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >down</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >delete</a
                              >
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>6</td>
                          <td>Fashion</td>
                          <td>
                            <div class="">
                              <a href="javascript:void(0);" class="text-hover"
                                >Edit</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >Up</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >down</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >delete</a
                              >
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>7</td>
                          <td>Lifestyle</td>
                          <td>
                            <div class="">
                              <a href="javascript:void(0);" class="text-hover"
                                >Edit</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >Up</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >down</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >delete</a
                              >
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>8</td>
                          <td>Food</td>
                          <td>
                            <div class="">
                              <a href="javascript:void(0);" class="text-hover"
                                >Edit</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >Up</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >down</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >delete</a
                              >
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>9</td>
                          <td>Lifestyle</td>
                          <td>
                            <div class="">
                              <a href="javascript:void(0);" class="text-hover"
                                >Edit</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >Up</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >down</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >delete</a
                              >
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>10</td>
                          <td>Food</td>
                          <td>
                            <div class="">
                              <a href="javascript:void(0);" class="text-hover"
                                >Edit</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >Up</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >down</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >delete</a
                              >
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>11</td>
                          <td>Fashion</td>
                          <td>
                            <div class="">
                              <a href="javascript:void(0);" class="text-hover"
                                >Edit</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >Up</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >down</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >delete</a
                              >
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>12</td>
                          <td>Lifestyle</td>
                          <td>
                            <div class="">
                              <a href="javascript:void(0);" class="text-hover"
                                >Edit</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >Up</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >down</a
                              >
                              <span>|</span>
                              <a href="javascript:void(0);" class="text-hover"
                                >delete</a
                              >
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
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

<script lang="ts">
import { reactive } from "vue";
import { defineComponent } from "vue";

export default defineComponent({
  name: "blogCategory",
  setup() {
    const dropDown = reactive({ one: false, two: false });
    return { dropDown };
  },
});
</script>

<style scoped>
.cm-content-box table thead tr th::after {
  display: none !important;
}
</style>
