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
          <a href="javascript:void(0)">Product</a>
        </li>
        <li class="breadcrumb-item active">
          <a href="javascript:void(0)">Product Table</a>
        </li>
      </ol>
    </div>
    <div class="row">
      <div class="col-12">
        <div class="card">
          <div class="card-header">
            <h4 class="card-title">Product List</h4>
            <RouterLink to="/add-category" class="btn btn-primary btn-sm">Add Product</RouterLink>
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
                    <th style="width: 50px">
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="checkAll" required />
                        <label class="form-check-label" for="checkAll"></label>
                      </div>
                    </th>
                    <th>Product</th>
                    <th>Category</th>
                    <th>product Type</th>
                    <th>Rating</th>
                    <th class="text-end">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox2" required />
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
                    <td>Electronics</td>
                    <td>
                      <span class="badge badge-sm badge-primary light">Automated</span>
                    </td>
                    <td>
                      <ul class="d-flex align-items-center">
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li>
                          <i class="fa-solid fa-star-half-stroke text-warning"></i>
                        </li>
                      </ul>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox3" required />
                        <label class="form-check-label" for="customCheckBox3"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d3.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">Dress</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>Fashion</td>
                    <td>
                      <span class="badge badge-sm badge-success light">Manual</span>
                    </td>
                    <td>
                      <ul class="d-flex align-items-center">
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li>
                          <i class="fa-solid fa-star-half-stroke text-warning"></i>
                        </li>
                      </ul>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox4" required />
                        <label class="form-check-label" for="customCheckBox4"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d10.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">Bag</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>School Bag</td>
                    <td>
                      <span class="badge badge-sm badge-primary light">Automated</span>
                    </td>
                    <td>
                      <ul class="d-flex align-items-center">
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li>
                          <i class="fa-solid fa-star-half-stroke text-warning"></i>
                        </li>
                      </ul>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox5" required />
                        <label class="form-check-label" for="customCheckBox5"></label>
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
                    <td>Appliances</td>
                    <td>
                      <span class="badge badge-sm badge-primary light">Automated</span>
                    </td>
                    <td>
                      <ul class="d-flex align-items-center">
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li>
                          <i class="fa-solid fa-star-half-stroke text-warning"></i>
                        </li>
                      </ul>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox6" required />
                        <label class="form-check-label" for="customCheckBox6"></label>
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
                    <td>Electronics</td>
                    <td>
                      <span class="badge badge-sm badge-primary light">Automated</span>
                    </td>
                    <td>
                      <ul class="d-flex align-items-center">
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li>
                          <i class="fa-solid fa-star-half-stroke text-warning"></i>
                        </li>
                      </ul>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox7" required />
                        <label class="form-check-label" for="customCheckBox7"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d3.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">Dress</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>Fashion</td>
                    <td>
                      <span class="badge badge-sm badge-success light">Manual</span>
                    </td>
                    <td>
                      <ul class="d-flex align-items-center">
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li>
                          <i class="fa-solid fa-star-half-stroke text-warning"></i>
                        </li>
                      </ul>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox8" required />
                        <label class="form-check-label" for="customCheckBox8"></label>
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
                    <td>Electronics</td>
                    <td>
                      <span class="badge badge-sm badge-success light">Manual</span>
                    </td>
                    <td>
                      <ul class="d-flex align-items-center">
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li>
                          <i class="fa-solid fa-star-half-stroke text-warning"></i>
                        </li>
                      </ul>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox9" required />
                        <label class="form-check-label" for="customCheckBox9"></label>
                      </div>
                    </td>
                    <td style="width: 30%">
                      <div class="d-flex align-items-center">
                        <img src="../../../../assets/images/category-images/d2.jpg" class="rounded-lg me-2" width="40" alt="" />
                        <div>
                          <h6 class="w-space-no mb-0 fs-14 font-w600">Men Jacket</h6>
                          <small>Our computers and tablets include all the big brands.</small>
                        </div>
                      </div>
                    </td>
                    <td>Fashion Jacket</td>
                    <td>
                      <span class="badge badge-sm badge-primary light">Automated</span>
                    </td>
                    <td>
                      <ul class="d-flex align-items-center">
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li>
                          <i class="fa-solid fa-star-half-stroke text-warning"></i>
                        </li>
                      </ul>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox10" required />
                        <label class="form-check-label" for="customCheckBox10"></label>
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
                    <td>Appliances</td>
                    <td>
                      <span class="badge badge-sm badge-primary light">Automated</span>
                    </td>
                    <td>
                      <ul class="d-flex align-items-center">
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li>
                          <i class="fa-solid fa-star-half-stroke text-warning"></i>
                        </li>
                      </ul>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox11" required />
                        <label class="form-check-label" for="customCheckBox11"></label>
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
                    <td>Laptop</td>
                    <td>
                      <span class="badge badge-sm badge-success light">Manual</span>
                    </td>
                    <td>
                      <ul class="d-flex align-items-center">
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li>
                          <i class="fa-solid fa-star-half-stroke text-warning"></i>
                        </li>
                      </ul>
                    </td>

                    <td class="text-end">
                      <div>
                        <a href="#" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="#" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div class="form-check custom-checkbox checkbox-primary me-3">
                        <input type="checkbox" class="form-check-input" id="customCheckBox12" required />
                        <label class="form-check-label" for="customCheckBox12"></label>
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
                    <td>Electrical</td>
                    <td>
                      <span class="badge badge-sm badge-primary light">Automated</span>
                    </td>
                    <td>
                      <ul class="d-flex align-items-center">
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li><i class="fa-solid fa-star text-warning me-1"></i></li>
                        <li>
                          <i class="fa-solid fa-star-half-stroke text-warning"></i>
                        </li>
                      </ul>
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
