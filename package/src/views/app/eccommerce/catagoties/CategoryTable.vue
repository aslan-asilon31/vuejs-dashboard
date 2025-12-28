<script lang="ts" setup>
import { ref } from "vue";
import DataTable from "datatables.net-vue3";
import DataTablesLib from "datatables.net";
import { RouterLink } from "vue-router";

DataTable.use(DataTablesLib);

const checkAll = ref(false);

function prev() {
  return `<i class="fa fa-angle-double-left" aria-hidden="true"></i>`;
}
function next() {
  return `<i class="fa fa-angle-double-right" aria-hidden="true"></i>`;
}

</script>

<template>
  <div class="container-fluid">
    <div class="page-titles">
      <ol class="breadcrumb">
        <li class="breadcrumb-item">
          <a href="javascript:void(0)">Category</a>
        </li>
        <li class="breadcrumb-item active">
          <a href="javascript:void(0)">Category Table</a>
        </li>
      </ol>
    </div>
    <div class="row">
      <div class="col-12">
        <div class="card">
          <div class="card-header">
            <h4 class="card-title">Category List</h4>
            <RouterLink to="/add-category" class="btn btn-primary btn-sm">Add Category</RouterLink>
          </div>
          <div class="card-body">
            <div class="table-responsive">
              <DataTable
                id="example3"
                class="display"
                :options="{
                  columnDefs: [{ target: 0, orderable: false }],
                  language: {
                    paginate: {
                      first: undefined,
                      last: undefined,
                      previous: prev(),
                      next: next(),
                    },
                  },
                }"
              >
                <thead>
                  <tr>
                    <th style="width: 50px" class="icon_none">
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="checkAll" required @click="checkAll = !checkAll" />
                        <label class="form-check-label" for="checkAll"></label>
                      </div>
                    </th>
                    <th>Category</th>
                    <th>Products</th>
                    <th>Category Type</th>
                    <th class="text-end">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="odd">
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox2" required :checked="checkAll" />
                        <label class="form-check-label" for="customCheckBox2"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d14.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">Air Conditioner</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>10</td>

                    <td>
                      <span class="badge badge-sm badge-primary light">Automated</span>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr class="odd">
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox33" required :checked="checkAll" />
                        <label class="form-check-label" for="customCheckBox33"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d14.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">Air Conditioner</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>10</td>

                    <td>
                      <span class="badge badge-sm badge-primary light">Automated</span>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr class="odd">
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox44" required :checked="checkAll" />
                        <label class="form-check-label" for="customCheckBox44"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d8.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">laptop</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>100</td>

                    <td>
                      <span class="badge badge-sm badge-success light">Manual</span>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr class="odd">
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox45" required :checked="checkAll" />
                        <label class="form-check-label" for="customCheckBox45"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d14.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">Air Conditioner</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>10</td>

                    <td>
                      <span class="badge badge-sm badge-primary light">Automated</span>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr class="odd">
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox46" required :checked="checkAll" />
                        <label class="form-check-label" for="customCheckBox46"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d8.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">laptop</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>100</td>

                    <td>
                      <span class="badge badge-sm badge-success light">Manual</span>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr class="odd">
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox47" required :checked="checkAll" />
                        <label class="form-check-label" for="customCheckBox47"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d13.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">Fan</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>10</td>

                    <td>
                      <span class="badge badge-sm badge-primary light">Automated</span>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr class="odd">
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox48" required :checked="checkAll" />
                        <label class="form-check-label" for="customCheckBox48"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d14.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">Air Conditioner</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>10</td>

                    <td>
                      <span class="badge badge-sm badge-primary light">Automated</span>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr class="odd">
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox49" required :checked="checkAll" />
                        <label class="form-check-label" for="customCheckBox49"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d8.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">laptop</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>100</td>

                    <td>
                      <span class="badge badge-sm badge-success light">Manual</span>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr class="odd">
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox50" required :checked="checkAll" />
                        <label class="form-check-label" for="customCheckBox50"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d13.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">Fan</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>10</td>

                    <td>
                      <span class="badge badge-sm badge-primary light">Automated</span>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr class="odd">
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox51" required :checked="checkAll" />
                        <label class="form-check-label" for="customCheckBox51"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d14.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">Air Conditioner</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>10</td>

                    <td>
                      <span class="badge badge-sm badge-primary light">Automated</span>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr class="odd">
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox52" required :checked="checkAll" />
                        <label class="form-check-label" for="customCheckBox52"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d8.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">laptop</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>100</td>

                    <td>
                      <span class="badge badge-sm badge-success light">Manual</span>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr class="odd">
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox53" required :checked="checkAll" />
                        <label class="form-check-label" for="customCheckBox53"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d13.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">Fan</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>10</td>

                    <td>
                      <span class="badge badge-sm badge-primary light">Automated</span>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </DataTable>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
