<script lang="ts" setup>
import DataTable from "datatables.net-vue3";
import DataTablesLib from "datatables.net";
import { RouterLink } from "vue-router";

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
          <a href="javascript:void(0)">Products</a>
        </li>
        <li class="breadcrumb-item active">
          <a href="javascript:void(0)">Product List</a>
        </li>
      </ol>
    </div>
    <div class="row">
      <div class="col-12">
        <div class="card">
          <div class="card-header">
            <h4 class="card-title">Project List</h4>
            <RouterLink to="/add-project" class="btn btn-primary btn-sm">Add Project</RouterLink>
          </div>
          <div class="card-body">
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
                    <th>SN.</th>
                    <th>Project Name</th>
                    <th>Project Lead</th>
                    <th>Assignee By</th>
                    <th>Start Date</th>
                    <th>Ending Date</th>
                    <th>Progress</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>
                      <div>
                        <h6>Create Frontend Glower</h6>
                        <span>INV-100023456</span>
                      </div>
                    </td>
                    <td>Mana William</td>

                    <td>Yatin xarma</td>
                    <td>26 June 2023</td>
                    <td>07 June 2032</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex">
                        <a href="javascript:void(0);" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="javascript:void(0);" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>
                      <div>
                        <h6>Create Frontend WordPress</h6>
                        <span>INV-100023456</span>
                      </div>
                    </td>
                    <td>James Soap</td>

                    <td>Yatin xarma</td>
                    <td>06 Feb 2024</td>
                    <td>07 Feb 2032</td>
                    <td>
                      <span class="badge badge-success light">Success</span>
                    </td>
                    <td>
                      <div class="d-flex">
                        <a href="javascript:void(0);" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="javascript:void(0);" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>
                      <div>
                        <h6>HTML To React Convert</h6>
                        <span>INV-100023456</span>
                      </div>
                    </td>
                    <td>Jack Adja</td>

                    <td>Harry Sir</td>
                    <td>06 Feb 2024</td>
                    <td>07 Feb 2024</td>
                    <td>
                      <span class="badge badge-success light">Success</span>
                    </td>
                    <td>
                      <div class="d-flex">
                        <a href="javascript:void(0);" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="javascript:void(0);" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td>
                      <div>
                        <h6>HTML To wordpress</h6>
                        <span>INV-100023456</span>
                      </div>
                    </td>
                    <td>Mana William</td>

                    <td>john sir</td>
                    <td>06 March 2024</td>
                    <td>08 March 2024</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex">
                        <a href="javascript:void(0);" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="javascript:void(0);" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>5</td>
                    <td>
                      <div>
                        <h6>Create Frontend Glower</h6>
                        <span>INV-100023456</span>
                      </div>
                    </td>
                    <td>Mana William</td>

                    <td>Yatin xarma</td>
                    <td>26 June 2023</td>
                    <td>07 June 2032</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex">
                        <a href="javascript:void(0);" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="javascript:void(0);" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td>
                      <div>
                        <h6>Create Frontend Glower</h6>
                        <span>INV-100023456</span>
                      </div>
                    </td>
                    <td>Mana William</td>

                    <td>Yatin xarma</td>
                    <td>26 June 2023</td>
                    <td>07 June 2032</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex">
                        <a href="javascript:void(0);" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="javascript:void(0);" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>
                      <div>
                        <h6>Create Frontend WordPress</h6>
                        <span>INV-100023456</span>
                      </div>
                    </td>
                    <td>James Soap</td>

                    <td>Yatin xarma</td>
                    <td>06 Feb 2024</td>
                    <td>07 Feb 2032</td>
                    <td>
                      <span class="badge badge-success light">Success</span>
                    </td>
                    <td>
                      <div class="d-flex">
                        <a href="javascript:void(0);" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="javascript:void(0);" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>6</td>
                    <td>
                      <div>
                        <h6>Create Frontend WordPress</h6>
                        <span>INV-100023456</span>
                      </div>
                    </td>
                    <td>James Soap</td>

                    <td>Yatin xarma</td>
                    <td>06 Feb 2024</td>
                    <td>07 Feb 2032</td>
                    <td>
                      <span class="badge badge-success light">Success</span>
                    </td>
                    <td>
                      <div class="d-flex">
                        <a href="javascript:void(0);" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="javascript:void(0);" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>7</td>
                    <td>
                      <div>
                        <h6>HTML To React Convert</h6>
                        <span>INV-100023456</span>
                      </div>
                    </td>
                    <td>Jack Adja</td>

                    <td>Harry Sir</td>
                    <td>06 Feb 2024</td>
                    <td>07 Feb 2024</td>
                    <td>
                      <span class="badge badge-success light">Success</span>
                    </td>
                    <td>
                      <div class="d-flex">
                        <a href="javascript:void(0);" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="javascript:void(0);" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>8</td>
                    <td>
                      <div>
                        <h6>HTML To wordpress</h6>
                        <span>INV-100023456</span>
                      </div>
                    </td>
                    <td>Mana William</td>

                    <td>john sir</td>
                    <td>06 March 2024</td>
                    <td>08 March 2024</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex">
                        <a href="javascript:void(0);" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="javascript:void(0);" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td>
                      <div>
                        <h6>Create Frontend Glower</h6>
                        <span>INV-100023456</span>
                      </div>
                    </td>
                    <td>Mana William</td>

                    <td>Yatin xarma</td>
                    <td>26 June 2023</td>
                    <td>07 June 2032</td>
                    <td>
                      <span class="badge badge-warning light">Pending</span>
                    </td>
                    <td>
                      <div class="d-flex">
                        <a href="javascript:void(0);" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="javascript:void(0);" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>
                      <div>
                        <h6>Create Frontend WordPress</h6>
                        <span>INV-100023456</span>
                      </div>
                    </td>
                    <td>James Soap</td>

                    <td>Yatin xarma</td>
                    <td>06 Feb 2024</td>
                    <td>07 Feb 2032</td>
                    <td>
                      <span class="badge badge-success light">Success</span>
                    </td>
                    <td>
                      <div class="d-flex">
                        <a href="javascript:void(0);" class="btn btn-primary shadow btn-xs sharp me-1"><i class="fa fa-pencil"></i></a>
                        <a href="javascript:void(0);" class="btn btn-danger shadow btn-xs sharp"><i class="fa fa-trash"></i></a>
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
