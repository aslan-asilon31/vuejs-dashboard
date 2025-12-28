<!-- @format -->

<script lang="ts" setup>
import DataTable from "datatables.net-vue3";
import DataTablesLib from "datatables.net";

DataTable.use(DataTablesLib);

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
          <a href="javascript:void(0)">Contacts</a>
        </li>
        <li class="breadcrumb-item active">
          <a href="javascript:void(0)">Contact List</a>
        </li>
      </ol>
    </div>
    <div class="row">
      <div class="col-xl-12">
        <div class="card">
          <div class="card-header d-sm-flex d-block">
            <div class="me-auto mb-sm-0 mb-3">
              <h4 class="card-title">Contact</h4>
            </div>
            <a
              href="javascript:void(0);"
              data-bs-toggle="modal"
              data-bs-target="#exampleModal"
              class="btn btn-primary btn-sm"
              >Add Customer</a
            >
          </div>
          <div class="card-body pt-3">
            <div class="table-responsive">
              <DataTable
                id="example3"
                class="display"
                :options="{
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
                    <th>#</th>
                    <th>Coustomer</th>
                    <th>Country</th>
                    <th>Date</th>
                    <th>Company Name</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <h6>1.</h6>
                    </td>
                    <td>
                      <div class="media style-1">
                        <img
                          src="../../../assets/images/users/pic1.jpg"
                          class="img-fluid me-3"
                          alt=""
                        />
                        <div class="media-body">
                          <h6 class="mb-0">John Doe</h6>
                          <span>johndoe@gmail.com</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6>England</h6>
                        <span>COde:En</span>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6 class="text-primary">10/21/2016</h6>
                        <span>Paid</span>
                      </div>
                    </td>
                    <td>Abbott-Jacobs</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex justify-content-end">
                        <a
                          href="javascript:void(0);"
                          class="btn btn-primary shadow btn-xs sharp me-1"
                          ><i class="fa fa-pencil"></i
                        ></a>
                        <a
                          href="javascript:void(0);"
                          class="btn btn-danger shadow btn-xs sharp"
                          ><i class="fa fa-trash"></i
                        ></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h6>2.</h6>
                    </td>
                    <td>
                      <div class="media style-1">
                        <img
                          src="../../../assets/images/users/pic2.jpg"
                          class="img-fluid me-3"
                          alt=""
                        />
                        <div class="media-body">
                          <h6 class="mb-0">Alex Smith</h6>
                          <span>alexsmith@gmail.com</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6 class="mb-0">England</h6>
                        <span>COde:En</span>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6 class="text-primary">10/21/2016</h6>
                        <span>Paid</span>
                      </div>
                    </td>
                    <td>Abbott-Jacobs</td>
                    <td>
                      <span class="badge badge-danger light">Closed</span>
                    </td>
                    <td>
                      <div class="d-flex justify-content-end">
                        <a
                          href="javascript:void(0);"
                          class="btn btn-primary shadow btn-xs sharp me-1"
                          ><i class="fa fa-pencil"></i
                        ></a>
                        <a
                          href="javascript:void(0);"
                          class="btn btn-danger shadow btn-xs sharp"
                          ><i class="fa fa-trash"></i
                        ></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h6>3.</h6>
                    </td>
                    <td>
                      <div class="media style-1">
                        <img
                          src="../../../assets/images/users/pic3.jpg"
                          class="img-fluid me-3"
                          alt=""
                        />
                        <div class="media-body">
                          <h6 class="mb-0">John Doe</h6>
                          <span>johndoe@gmail.com</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6>England</h6>
                        <span>COde:En</span>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6 class="text-primary">10/21/2016</h6>
                        <span>Paid</span>
                      </div>
                    </td>
                    <td>Abbott-Jacobs</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex justify-content-end">
                        <a
                          href="javascript:void(0);"
                          class="btn btn-primary shadow btn-xs sharp me-1"
                          ><i class="fa fa-pencil"></i
                        ></a>
                        <a
                          href="javascript:void(0);"
                          class="btn btn-danger shadow btn-xs sharp"
                          ><i class="fa fa-trash"></i
                        ></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h6>4.</h6>
                    </td>
                    <td>
                      <div class="media style-1">
                        <img
                          src="../../../assets/images/users/pic4.jpg"
                          class="img-fluid me-3"
                          alt=""
                        />
                        <div class="media-body">
                          <h6 class="mb-0">John Doe</h6>
                          <span>johndoe@gmail.com</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6>England</h6>
                        <span>COde:En</span>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6 class="text-primary">10/21/2016</h6>
                        <span>Paid</span>
                      </div>
                    </td>
                    <td>Abbott-Jacobs</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex justify-content-end">
                        <a
                          href="javascript:void(0);"
                          class="btn btn-primary shadow btn-xs sharp me-1"
                          ><i class="fa fa-pencil"></i
                        ></a>
                        <a
                          href="javascript:void(0);"
                          class="btn btn-danger shadow btn-xs sharp"
                          ><i class="fa fa-trash"></i
                        ></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h6>5.</h6>
                    </td>
                    <td>
                      <div class="media style-1">
                        <img
                          src="../../../assets/images/users/pic5.jpg"
                          class="img-fluid me-3"
                          alt=""
                        />
                        <div class="media-body">
                          <h6 class="mb-0">John Doe</h6>
                          <span>johndoe@gmail.com</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6>England</h6>
                        <span>COde:En</span>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6 class="text-primary">10/21/2016</h6>
                        <span>Paid</span>
                      </div>
                    </td>
                    <td>Abbott-Jacobs</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex justify-content-end">
                        <a
                          href="javascript:void(0);"
                          class="btn btn-primary shadow btn-xs sharp me-1"
                          ><i class="fa fa-pencil"></i
                        ></a>
                        <a
                          href="javascript:void(0);"
                          class="btn btn-danger shadow btn-xs sharp"
                          ><i class="fa fa-trash"></i
                        ></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h6>6.</h6>
                    </td>
                    <td>
                      <div class="media style-1">
                        <img
                          src="../../../assets/images/users/pic6.jpg"
                          class="img-fluid me-3"
                          alt=""
                        />
                        <div class="media-body">
                          <h6 class="mb-0">John Doe</h6>
                          <span>johndoe@gmail.com</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6>England</h6>
                        <span>COde:En</span>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6 class="text-primary">10/21/2016</h6>
                        <span>Paid</span>
                      </div>
                    </td>
                    <td>Abbott-Jacobs</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex justify-content-end">
                        <a
                          href="javascript:void(0);"
                          class="btn btn-primary shadow btn-xs sharp me-1"
                          ><i class="fa fa-pencil"></i
                        ></a>
                        <a
                          href="javascript:void(0);"
                          class="btn btn-danger shadow btn-xs sharp"
                          ><i class="fa fa-trash"></i
                        ></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h6>7.</h6>
                    </td>
                    <td>
                      <div class="media style-1">
                        <img
                          src="../../../assets/images/users/pic7.jpg"
                          class="img-fluid me-3"
                          alt=""
                        />
                        <div class="media-body">
                          <h6 class="mb-0">John Doe</h6>
                          <span>johndoe@gmail.com</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6>England</h6>
                        <span>COde:En</span>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6 class="text-primary">10/21/2016</h6>
                        <span>Paid</span>
                      </div>
                    </td>
                    <td>Abbott-Jacobs</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex justify-content-end">
                        <a
                          href="javascript:void(0);"
                          class="btn btn-primary shadow btn-xs sharp me-1"
                          ><i class="fa fa-pencil"></i
                        ></a>
                        <a
                          href="javascript:void(0);"
                          class="btn btn-danger shadow btn-xs sharp"
                          ><i class="fa fa-trash"></i
                        ></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h6>8.</h6>
                    </td>
                    <td>
                      <div class="media style-1">
                        <img
                          src="../../../assets/images/users/pic8.jpg"
                          class="img-fluid me-3"
                          alt=""
                        />
                        <div class="media-body">
                          <h6 class="mb-0">John Doe</h6>
                          <span>johndoe@gmail.com</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6>England</h6>
                        <span>COde:En</span>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6 class="text-primary">10/21/2016</h6>
                        <span>Paid</span>
                      </div>
                    </td>
                    <td>Abbott-Jacobs</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex justify-content-end">
                        <a
                          href="javascript:void(0);"
                          class="btn btn-primary shadow btn-xs sharp me-1"
                          ><i class="fa fa-pencil"></i
                        ></a>
                        <a
                          href="javascript:void(0);"
                          class="btn btn-danger shadow btn-xs sharp"
                          ><i class="fa fa-trash"></i
                        ></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h6>9.</h6>
                    </td>
                    <td>
                      <div class="media style-1">
                        <img
                          src="../../../assets/images/users/pic1.jpg"
                          class="img-fluid me-3"
                          alt=""
                        />
                        <div class="media-body">
                          <h6 class="mb-0">John Doe</h6>
                          <span>johndoe@gmail.com</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6>England</h6>
                        <span>COde:En</span>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6 class="text-primary">10/21/2016</h6>
                        <span>Paid</span>
                      </div>
                    </td>
                    <td>Abbott-Jacobs</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex justify-content-end">
                        <a
                          href="javascript:void(0);"
                          class="btn btn-primary shadow btn-xs sharp me-1"
                          ><i class="fa fa-pencil"></i
                        ></a>
                        <a
                          href="javascript:void(0);"
                          class="btn btn-danger shadow btn-xs sharp"
                          ><i class="fa fa-trash"></i
                        ></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h6>10.</h6>
                    </td>
                    <td>
                      <div class="media style-1">
                        <img
                          src="../../../assets/images/users/pic2.jpg"
                          class="img-fluid me-3"
                          alt=""
                        />
                        <div class="media-body">
                          <h6 class="mb-0">John Doe</h6>
                          <span>johndoe@gmail.com</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6>England</h6>
                        <span>COde:En</span>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6 class="text-primary">10/21/2016</h6>
                        <span>Paid</span>
                      </div>
                    </td>
                    <td>Abbott-Jacobs</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex justify-content-end">
                        <a
                          href="javascript:void(0);"
                          class="btn btn-primary shadow btn-xs sharp me-1"
                          ><i class="fa fa-pencil"></i
                        ></a>
                        <a
                          href="javascript:void(0);"
                          class="btn btn-danger shadow btn-xs sharp"
                          ><i class="fa fa-trash"></i
                        ></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h6>11.</h6>
                    </td>
                    <td>
                      <div class="media style-1">
                        <img
                          src="../../../assets/images/users/pic3.jpg"
                          class="img-fluid me-3"
                          alt=""
                        />
                        <div class="media-body">
                          <h6 class="mb-0">John Doe</h6>
                          <span>johndoe@gmail.com</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6>England</h6>
                        <span>COde:En</span>
                      </div>
                    </td>
                    <td>
                      <div>
                        <h6 class="text-primary">10/21/2016</h6>
                        <span>Paid</span>
                      </div>
                    </td>
                    <td>Abbott-Jacobs</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex justify-content-end">
                        <a
                          href="javascript:void(0);"
                          class="btn btn-primary shadow btn-xs sharp me-1"
                          ><i class="fa fa-pencil"></i
                        ></a>
                        <a
                          href="javascript:void(0);"
                          class="btn btn-danger shadow btn-xs sharp"
                          ><i class="fa fa-trash"></i
                        ></a>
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
