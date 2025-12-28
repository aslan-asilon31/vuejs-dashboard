<script lang="ts" setup>
import { reactive } from "vue";
import { RouterLink } from "vue-router";
// @ts-ignore
import VueApexCharts from "vue3-apexcharts";

const state = reactive({
  series: [
    {
      name: "Net Profit",
      data: [500, 500, 400, 400, 600, 600, 300, 300, 500, 500, 700, 700],
    },
  ],
  chartOptions: {
    chart: {
      type: "area",
      height: 80,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
      sparkline: {
        enabled: true,
      },
    },

    colors: ["#43DC80"],
    dataLabels: {
      enabled: false,
    },
    markers: {
      shape: "circle",
    },

    legend: {
      show: false,
    },
    stroke: {
      show: true,
      width: 4,
      curve: "smooth",
      colors: ["#43DC80"],
    },

    grid: {
      show: false,
      borderColor: "#eee",
      padding: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
      },
    },
    states: {
      normal: {
        filter: {
          type: "none",
          value: 0,
        },
      },
      hover: {
        filter: {
          type: "none",
          value: 0,
        },
      },
      active: {
        allowMultipleDataPointsSelection: false,
        filter: {
          type: "none",
          value: 0,
        },
      },
    },
    xaxis: {
      categories: ["Jan", "feb", "Mar", "Apr", "May", "Jun", "Aug", "Sep", "Oct", "Nov", "Dec"],
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        show: false,
        style: {
          fontSize: "12px",
        },
      },
      crosshairs: {
        show: false,
        position: "front",
        stroke: {
          width: 1,
          dashArray: 3,
        },
      },
      tooltip: {
        enabled: true,
        formatter: undefined,
        offsetY: 0,
        style: {
          fontSize: "12px",
        },
      },
    },
    yaxis: {
      show: false,
    },
    fill: {
      opacity: 0.0,
      type: "solid",
      colors: "#FAC7B6",
    },
    tooltip: {
      style: {
        fontSize: "12px",
      },
      y: {
        formatter: function (val: string) {
          return "$" + val + " thousands";
        },
      },
    },
  },
});

const state2 = reactive({
  series: [50],
  chartOptions: {
    chart: {
      type: "radialBar",
      offsetY: 0,
      height: 250,
      sparkline: {
        enabled: true,
      },
    },
    plotOptions: {
      radialBar: {
        startAngle: -130,
        endAngle: 130,
        track: {
          background: "#F1EAFF",
          strokeWidth: "100%",
          margin: 5,
        },

        hollow: {
          margin: 30,
          size: "50%",
          background: "#F1EAFF",
          image: undefined,
          imageOffsetX: 0,
          imageOffsetY: 0,
          position: "front",
        },

        dataLabels: {
          name: {
            show: false,
          },
          value: {
            offsetY: 5,
            fontSize: "22px",
            color: "#1d3573",
            fontWeight: 700,
          },
        },
      },
    },
    responsive: [
      {
        breakpoint: 1600,
        options: {
          chart: {
            height: 200,
          },
        },
      },
    ],
    grid: {
      padding: {
        top: -10,
      },
    },
    /* stroke: {
              dashArray: 4,
              colors:'#6EC51E'
            }, */
    fill: {
      type: "gradient",
      colors: "#1D3573",
      gradient: {
        shade: "white",
        shadeIntensity: 0.15,
        inverseColors: false,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 50, 65, 91],
      },
    },
    labels: ["Average Results"],
  },
});

const state3 = reactive({
  series: [27, 11, 22, 15, 25],
  chartOptions: {
    chart: {
      type: "donut",
      height: 250,
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      width: 0,
    },
    colors: ["#8621C3", "#09BD3C", "#FAF119", "#FF5151", "#6499FF"],
    legend: {
      position: "bottom",
      show: false,
    },
    responsive: [
      {
        breakpoint: 1800,
        options: {
          chart: {
            height: 200,
          },
        },
      },
      {
        breakpoint: 1800,
        options: {
          chart: {
            height: 200,
          },
        },
      },
    ],
  },
});
</script>

<template>
  <div class="col-xl-6 col-xxl-12">
    <div class="row">
      <div class="col-sm-6">
        <div class="card">
          <div class="card-header border-0">
            <h4 class="fs-16 text-black font-w500">Project Released</h4>
            <div class="d-flex align-items-center">
              <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.90735e-06 0.499999L7 7.5L14 0.5" fill="#FF6746" />
              </svg>
              <span class="fs-28 font-w600 ms-2 text-black">4%</span>
            </div>
          </div>
          <div class="card-body text-center pb-0 p-0">
            <div id="widgetChart2" class="dashboard-chart">
              <VueApexCharts height="80px" :options="state.chartOptions" :series="state.series" />
            </div>
          </div>
        </div>
      </div>
      <div class="col-sm-6">
        <div class="card">
          <div class="card-body text-center d-flex align-items-center justify-content-between">
            <div class="d-inline-block position-relative donut-chart-sale">
              <span class="donut1" data-peity='{ "fill": ["rgb(67, 220, 128, 1)", "rgba(241, 241, 241,1)"],   "innerRadius": 33, "radius": 10}' style="display: none">3/8</span
              ><svg class="peity" height="81" width="81">
                <path
                  d="M 40.5 0 A 40.5 40.5 0 0 1 69.13782463805518 69.13782463805518 L 63.83452377915607 63.834523779156065 A 33 33 0 0 0 40.5 7.5"
                  data-value="3"
                  fill="rgb(67, 220, 128, 1)"
                ></path>
                <path
                  d="M 69.13782463805518 69.13782463805518 A 40.5 40.5 0 1 1 40.49999999999999 0 L 40.49999999999999 7.5 A 33 33 0 1 0 63.83452377915607 63.834523779156065"
                  data-value="5"
                  fill="rgba(241, 241, 241,1)"
                ></path>
              </svg>
              <small class="text-primary">29%</small>
            </div>
            <div>
              <h2 class="fs-28 font-w600 mb-0 text-end text-black">567</h2>
              <p class="mb-0 fs-14 font-w400 text-black">Contacts Added</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-xl-12">
        <div class="card message-bx">
          <div class="card-header border-0 d-sm-flex d-block pb-0">
            <div>
              <h4 class="fs-20 mb-0 text-black mb-sm-0 mb-2">Recent Messages</h4>
            </div>
            <RouterLink to="/contacts" class="btn btn-primary shadow-primary btn-rounded text-white">+ New Message</RouterLink>
          </div>
          <div class="card-body">
            <div class="media mb-3 pb-3 border-bottom">
              <div class="image-bx me-sm-4 me-2">
                <img src="../../assets/images/profile/Untitled-1.jpg" alt="" class="rounded-circle img-1" />
                <span class="active"></span>
              </div>
              <div class="media-body d-sm-flex justify-content-between d-block align-items-center">
                <div class="me-sm-3 me-0">
                  <h6 class="fs-16 font-w600 mb-sm-2 mb-0"><RouterLink to="/messages" class="text-black">Laura Chyan</RouterLink></h6>
                  <p class="text-black mb-1">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut</p>
                  <span class="fs-14">5m ago</span>
                </div>
              </div>
            </div>
            <div class="media mb-3 pb-3 border-bottom">
              <div class="image-bx me-sm-4 me-2">
                <img src="../../assets/images/profile/Untitled-2.jpg" alt="" class="rounded-circle img-1" />
              </div>
              <div class="media-body d-sm-flex justify-content-between d-block align-items-center">
                <div class="me-sm-3 me-0">
                  <h6 class="fs-16 font-w600 mb-sm-2 mb-0"><RouterLink to="/messages" class="text-black">Olivia Rellaq</RouterLink></h6>
                  <p class="text-black mb-1">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut</p>
                  <span class="fs-14">41m ago</span>
                </div>
              </div>
            </div>
            <div class="media">
              <div class="image-bx me-sm-4 me-2">
                <img src="../../assets/images/profile/Untitled-3.jpg" alt="" class="rounded-circle img-1" />
                <span class="active"></span>
              </div>
              <div class="media-body d-sm-flex justify-content-between d-block align-items-center">
                <div class="me-sm-3 me-0">
                  <h6 class="fs-16 font-w600 mb-sm-2 mb-0"><RouterLink to="/messages" class="text-black">Keanu Tipes</RouterLink></h6>
                  <p class="text-black mb-1">Nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum...</p>
                  <span class="fs-14">25m ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="col-xl-6 col-xxl-12">
    <div class="row">
      <div class="col-md-6">
        <div class="card">
          <div class="card-header border-0 pb-0">
            <div class="me-2">
              <h4 class="fs-20 mb-0 font-w500 text-black">Upcoming Projects</h4>
            </div>
          </div>
          <div class="card-body">
            <div class="border-bottom up-project-bx pb-4 mb-4">
              <span class="fs-16 text-primary mb-2 d-block sub-title font-w500">Yoast Esac</span>
              <div class="d-flex">
                <p class="font-w500 me-auto mb-2 title fs-20"><RouterLink to="/post-details" class="text-black">Redesign Kripton Mobile App</RouterLink></p>
                <div class="dropdown mb-3">
                  <a href="javascript:void(0)" data-bs-toggle="dropdown" aria-expanded="false">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13Z"
                        stroke="#575757"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M12 6C12.5523 6 13 5.55228 13 5C13 4.44772 12.5523 4 12 4C11.4477 4 11 4.44772 11 5C11 5.55228 11.4477 6 12 6Z"
                        stroke="#575757"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M12 20C12.5523 20 13 19.5523 13 19C13 18.4477 12.5523 18 12 18C11.4477 18 11 18.4477 11 19C11 19.5523 11.4477 20 12 20Z"
                        stroke="#575757"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </a>
                  <div class="dropdown-menu dropdown-menu-left">
                    <a class="dropdown-item" href="javascript:void(0);">Edit</a>
                    <a class="dropdown-item" href="javascript:void(0);">Delete</a>
                  </div>
                </div>
              </div>
              <div class="mb-3"><i class="far fa-calendar me-3" aria-hidden="true"></i>Created on Sep 8th, 2020</div>
              <div class="media align-items-center">
                <div class="power-ic me-3">
                  <i class="fa fa-bolt" aria-hidden="true"></i>
                </div>
                <div class="media-body">
                  <p class="mb-1">Deadline</p>
                  <span class="text-black font-w600">Tuesday, Sep 29th 2020</span>
                </div>
              </div>
            </div>
            <div class="border-bottom up-project-bx pb-4 mb-4">
              <span class="fs-16 text-primary mb-2 d-block sub-title font-w500">Yoast Esac</span>
              <div class="d-flex">
                <p class="font-w500 me-auto title mb-2 fs-20"><RouterLink to="/post-details" class="text-black">Build Branding Persona for Etza.id</RouterLink></p>
                <div class="dropdown mb-3">
                  <a href="javascript:void(0)" data-bs-toggle="dropdown" aria-expanded="false">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13Z"
                        stroke="#575757"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M12 6C12.5523 6 13 5.55228 13 5C13 4.44772 12.5523 4 12 4C11.4477 4 11 4.44772 11 5C11 5.55228 11.4477 6 12 6Z"
                        stroke="#575757"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M12 20C12.5523 20 13 19.5523 13 19C13 18.4477 12.5523 18 12 18C11.4477 18 11 18.4477 11 19C11 19.5523 11.4477 20 12 20Z"
                        stroke="#575757"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </a>
                  <div class="dropdown-menu dropdown-menu-left">
                    <a class="dropdown-item" href="javascript:void(0);">Edit</a>
                    <a class="dropdown-item" href="javascript:void(0);">Delete</a>
                  </div>
                </div>
              </div>
              <div class="mb-3"><i class="far fa-calendar me-3" aria-hidden="true"></i>Created on Sep 8th, 2020</div>
              <div class="media align-items-center">
                <div class="power-ic me-3">
                  <i class="fa fa-bolt" aria-hidden="true"></i>
                </div>
                <div class="media-body">
                  <p class="mb-1">Deadline</p>
                  <span class="text-black font-w600">Tuesday, Sep 29th 2020</span>
                </div>
              </div>
            </div>
            <div class="up-project-bx">
              <span class="fs-16 text-primary sub-title mb-2 d-block font-w500">Yoast Esac</span>
              <div class="d-flex">
                <p class="font-w500 me-auto title mb-2 fs-20"><RouterLink to="/post-details" class="text-black">Manage SEO for Eclan Company Profile</RouterLink></p>
                <div class="dropdown mb-3">
                  <a href="javascript:void(0)" data-bs-toggle="dropdown" aria-expanded="false">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13Z"
                        stroke="#575757"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M12 6C12.5523 6 13 5.55228 13 5C13 4.44772 12.5523 4 12 4C11.4477 4 11 4.44772 11 5C11 5.55228 11.4477 6 12 	6Z"
                        stroke="#575757"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M12 20C12.5523 20 13 19.5523 13 19C13 18.4477 12.5523 18 12 18C11.4477 18 11 18.4477 11 19C11 19.5523 11.4477 20 12 20Z"
                        stroke="#575757"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </a>
                  <div class="dropdown-menu dropdown-menu-left">
                    <a class="dropdown-item" href="javascript:void(0);">Edit</a>
                    <a class="dropdown-item" href="javascript:void(0);">Delete</a>
                  </div>
                </div>
              </div>
              <div class="mb-3"><i class="far fa-calendar me-3" aria-hidden="true"></i>Created on Sep 8th, 2020</div>
              <div class="media align-items-center">
                <div class="power-ic me-3">
                  <i class="fa fa-bolt" aria-hidden="true"></i>
                </div>
                <div class="media-body">
                  <p class="mb-1">Deadline</p>
                  <span class="text-black font-w600">Tuesday, Sep 29th 2020</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card kanbanPreview-bx">
          <div class="card-body">
            <div class="sub-card bg-secondary d-flex text-white">
              <div class="me-auto pe-2">
                <h4 class="fs-20 mb-0 font-w600 text-white">Quick To-Do List</h4>
                <span class="fs-14 op6 font-w200">Lorem ipsum dolor sit amet</span>
              </div>
              <RouterLink to="/contacts" class="plus-icon"><i class="fa fa-plus" aria-hidden="true"></i></RouterLink>
            </div>
            <div class="sub-card">
              <span class="text-warning sub-title fs-14">Graphic Deisgner</span>
              <p class="font-w500"><RouterLink to="/post-details" class="text-black">Visual Graphic for Presentation to Client</RouterLink></p>
              <div class="row justify-content-between align-items-center">
                <div class="col-6">
                  <span>Aug 4, 2021</span>
                </div>
                <ul class="users col-6">
                  <li><img src="../../assets/images/profile/Untitled-4.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-5.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-5.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-7.jpg" alt="" /></li>
                </ul>
              </div>
            </div>
            <div class="sub-card">
              <span class="text-primary sub-title fs-14">Database Engineer</span>
              <p class="font-w500"><RouterLink to="/post-details" class="text-black">Build Database Design for Fasto Admin v2</RouterLink></p>
              <div class="row justify-content-between align-items-center">
                <div class="col-6">
                  <span>Aug 4, 2021</span>
                </div>
                <ul class="users col-6">
                  <li><img src="../../assets/images/profile/Untitled-4.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-5.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-6.jpg" alt="" /></li>
                </ul>
              </div>
            </div>
            <div class="sub-card">
              <span class="text-secondary sub-title fs-14">Digital Marketing</span>
              <p class="font-w500"><RouterLink to="/post-details" class="text-black">Make Promotional Ads for Instagram Fasto’s</RouterLink></p>
              <div class="row justify-content-between align-items-center mb-4">
                <div class="col-6">
                  <span>Aug 4, 2021</span>
                </div>
                <ul class="users col-6">
                  <li><img src="../../assets/images/profile/Untitled-4.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-5.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-6.jpg" alt="" /></li>
                </ul>
              </div>
              <span><i class="far fa-comment me-2"></i>2 Comment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
