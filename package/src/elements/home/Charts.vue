<script lang="ts" setup>
import { reactive } from "vue";
// @ts-ignore
import VueApexCharts from "vue3-apexcharts";

const state = reactive({
    series: [
        {
            name: "New Clients",
            data: [300, 450, 600, 600, 400, 450, 410, 470, 480, 800, 600, 900, 400]
        }
    ],
    chartOptions: {
        chart: {
            type: "bar",
            height: 200,
            stacked: true,
            toolbar: {
                show: false
            },

            sparkline: {
                //enabled: true
            },
            zoom: {
                enabled: true,
            },
            offsetX: 0,
        },
        plotOptions: {
            bar: {
                columnWidth: "30%",
                endingShape: "rounded",
                startingShape: "rounded",

                colors: {
                    backgroundBarColors: ['#f0f0f0', '#f0f0f0', '#f0f0f0', '#f0f0f0', '#f0f0f0', '#f0f0f0', '#f0f0f0', '#f0f0f0'],
                    backgroundBarOpacity: 1,
                    backgroundBarRadius: 5,
                },

            },
            distributed: true
        },
        colors: ['#43DC80'],
        grid: {
            show: false,
        },
        legend: {
            show: false
        },
        fill: {
            opacity: 1
        },
        dataLabels: {
            enabled: false,
            colors: ['#000'],
            dropShadow: {
                enabled: true,
                top: 1,
                left: 1,
                blur: 1,
                bottom: 0,
                opacity: 1
            }
        },
        xaxis: {
            categories: ['06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18'],
            labels: {
                style: {
                    colors: '#787878',
                    fontSize: '14px',
                    fontFamily: 'poppins',
                    fontWeight: 400,
                    cssClass: 'apexcharts-xaxis-label',
                },
            },
            crosshairs: {
                show: false,
            },
            axisBorder: {
                show: false,
            },
        },
        yaxis: {
            show: false,
            labels: {
                style: {
                    colors: '#3e4954',
                    fontSize: '14px',
                    fontFamily: 'Poppins',
                    fontWeight: 100,

                },
                formatter: function (y: number) {
                    return y.toFixed(0) + "k";
                }
            },
        },
        tooltip: {
            x: {
                show: true
            }
        },
        responsive: [{
            breakpoint: 575,
            options: {
                chart: {
                    height: 250,
                }
            }
        }]
    },
});

const state2 = reactive({
    series: [{
        name: "Desktops",
        data: [30, 40, 30, 50, 40]
    }],
    chartOptions: {
        chart: {
            height: 270,
            type: 'line',
            zoom: {
                enabled: true
            },
            toolbar: {
                show: false
            }
        },
        dataLabels: {
            enabled: false
        },
        stroke: {
            curve: 'smooth'
        },
        colors: ['#43DC80'],
        title: {
            text: undefined,
            align: 'left'
        },
        grid: {
            strokeDashArray: 5,
            row: {
                colors: ['#f3f3f3', 'transparent'], // takes an array which will be repeated on columns
                opacity: 0
            },
        },
        yaxis: {
            show: false,
        },
        xaxis: {
            categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
            axisBorder: {
                show: false
            },
            axisTicks: {
                show: false
            },
            labels: {
                style: {
                    colors: '#828690',
                    fontSize: '14px',
                    fontFamily: 'Poppins',
                    fontWeight: 100,

                }
            }
        }
    },
});

const state3 = reactive({
    series: [60],
    chartOptions: {
        chart: {
            height: 230,
            type: 'radialBar',
            toolbar: {
                show: false
            }
        },
        plotOptions: {
            radialBar: {
                /* hollow: {
                 margin: 0,
                 size: '70%',
                 background: '#fff',
                 image: undefined,
                 imageOffsetX: 0,
                 imageOffsetY: 0,
                 position: 'front',
               }, */
                hollow: {
                    margin: 20,
                    size: '65%',
                    background: '#fff',
                    image: undefined,
                    imageOffsetX: 0,
                    imageOffsetY: 0,
                    position: 'front',
                    dropShadow: {
                        enabled: true,
                        top: 3,
                        left: 0,
                        blur: 10,
                        opacity: 0.1
                    }
                },
                track: {
                    background: '#F8F8F8',
                    strokeWidth: '100%',
                    margin: 0, // margin is in pixels
                },

                dataLabels: {
                    show: true,
                    value: {
                        offsetY: -7,
                        color: '#111',
                        fontSize: '20px',
                        show: true,
                    }
                }
            }
        },
        fill: {
            colors: ['#43DC80'],
        },
        stroke: {
        },
        labels: [''],
    }
})
</script>

<template>

    <div class="col-xl-6 col-xxl-12">
        <div class="card">
            <div class="card-header d-block border-0 pb-0">
                <div class="d-flex justify-content-between pb-3">
                    <h4 class="mb-0 text-black fs-20">Project Created</h4>
                    <div class="dropdown">
                        <a href="javascript:void(0)" data-bs-toggle="dropdown" aria-expanded="false">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13Z"
                                    stroke="#575757" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                </path>
                                <path
                                    d="M12 6C12.5523 6 13 5.55228 13 5C13 4.44772 12.5523 4 12 4C11.4477 4 11 4.44772 11 5C11 5.55228 11.4477 6 12 6Z"
                                    stroke="#575757" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                </path>
                                <path
                                    d="M12 20C12.5523 20 13 19.5523 13 19C13 18.4477 12.5523 18 12 18C11.4477 18 11 18.4477 11 19C11 19.5523 11.4477 20 12 20Z"
                                    stroke="#575757" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                </path>
                            </svg>
                        </a>
                        <div class="dropdown-menu dropdown-menu-left">
                            <a class="dropdown-item" href="javascript:void(0);">Edit</a>
                            <a class="dropdown-item" href="javascript:void(0);">Delete</a>
                        </div>
                    </div>
                </div>
                <div class="d-flex align-items-center">
                    <span class="fs-36 text-black font-w600 me-4">25%</span>
                    <div>
                        <svg class="me-2" width="27" height="14" viewBox="0 0 27 14" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path d="M0 13.435L13.435 0L26.8701 13.435H0Z" fill="#2FCA51"></path>
                        </svg>
                        <span>last month $563,443</span>
                    </div>
                </div>
            </div>
            <div class="card-body pb-0 px-2 pt-2">
                <div id="chartTimeline" class="timeline-chart">
                    <VueApexCharts height="200px" :series="state.series" :options="state.chartOptions" />
                </div>
            </div>
        </div>
    </div>
    <div class="col-xl-3 col-xxl-6 col-sm-6">
        <div class="card">
            <div class="card-header border-0 pb-0">
                <h4 class="fs-20 mb-0 text-black">New Clients</h4>
                <div class="dropdown">
                    <a href="javascript:void(0)" data-bs-toggle="dropdown" aria-expanded="false">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13Z"
                                stroke="#575757" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            </path>
                            <path
                                d="M12 6C12.5523 6 13 5.55228 13 5C13 4.44772 12.5523 4 12 4C11.4477 4 11 4.44772 11 5C11 5.55228 11.4477 6 12 6Z"
                                stroke="#575757" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            </path>
                            <path
                                d="M12 20C12.5523 20 13 19.5523 13 19C13 18.4477 12.5523 18 12 18C11.4477 18 11 18.4477 11 19C11 19.5523 11.4477 20 12 20Z"
                                stroke="#575757" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            </path>
                        </svg>
                    </a>
                    <div class="dropdown-menu dropdown-menu-left">
                        <a class="dropdown-item" href="javascript:void(0);">Edit</a>
                        <a class="dropdown-item" href="javascript:void(0);">Delete</a>
                    </div>
                </div>
            </div>
            <div class="card-body text-center pb-0 px-2 pt-2">
                <div id="widgetChart1" class="widgetChart1 dashboard-chart">
                    <VueApexCharts height="270px" :series="state2.series" :options="state2.chartOptions" />
                </div>
            </div>
        </div>
    </div>
    <div class="col-xl-3 col-xxl-6 col-sm-6">
        <div class="card">
            <div class="card-header border-0 pb-0">
                <h4 class="fs-20 mb-0 text-black">Monthly Target</h4>
                <div class="dropdown">
                    <a href="javascript:void(0)" data-bs-toggle="dropdown" aria-expanded="false">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13Z"
                                stroke="#575757" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            </path>
                            <path
                                d="M12 6C12.5523 6 13 5.55228 13 5C13 4.44772 12.5523 4 12 4C11.4477 4 11 4.44772 11 5C11 5.55228 11.4477 6 12 6Z"
                                stroke="#575757" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            </path>
                            <path
                                d="M12 20C12.5523 20 13 19.5523 13 19C13 18.4477 12.5523 18 12 18C11.4477 18 11 18.4477 11 19C11 19.5523 11.4477 20 12 20Z"
                                stroke="#575757" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            </path>
                        </svg>
                    </a>
                    <div class="dropdown-menu dropdown-menu-left">
                        <a class="dropdown-item" href="javascript:void(0);">Edit</a>
                        <a class="dropdown-item" href="javascript:void(0);">Delete</a>
                    </div>
                </div>
            </div>
            <div class="card-body text-center pt-0">
                <div id="radialChart" class="monthly-project-chart">
                    <VueApexCharts height="230px" :series="state3.series" :options="state3.chartOptions" />
                </div>
                <span class="fs-14 text-black d-block op5">100 Projects/ monthy</span>
            </div>
        </div>
    </div>

</template>
