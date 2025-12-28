<script lang="ts" setup>
import { reactive } from "vue";

const inputReactive = reactive({ min: 40, max: 346 });
</script>

<template>
  <div class="filter-sidebar">
    <div class="card">
      <div class="card-header p-4 border-0 pb-0">
        <h5 class="mb-0"><i class="flaticon-filter me-2"></i>Filters</h5>
        <a href="javascript:void(0);" class="text-primary">Clear All</a>
      </div>
      <div class="card-body p-0">
        <div class="px-4 mb-3 pt-3">
          <h6 class="ft-title">Categories</h6>
          <div class="form-check check-xs">
            <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
            <label class="form-check-label" for="flexCheckDefault"> Shop </label><span class="badge badge-xs badge-light float-end">2,712</span>
          </div>
          <div class="form-check check-xs">
            <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault-1" />
            <label class="form-check-label" for="flexCheckDefault-1"> Watch </label><span class="badge badge-xs badge-light float-end">530</span>
          </div>
          <div class="form-check check-xs">
            <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault-3" />
            <label class="form-check-label" for="flexCheckDefault-3"> Dresss </label><span class="badge badge-xs badge-light float-end">250</span>
          </div>
        </div>
        <div class="px-4 mb-3">
          <h6 class="ft-title">Price</h6>
          <div class="form-check check-xs">
            <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault-4" />
            <label class="form-check-label" for="flexCheckDefault-4"> $0 - $599 </label>
          </div>
          <div class="form-check check-xs">
            <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault-5" />
            <label class="form-check-label" for="flexCheckDefault-5"> $0 - $599 </label>
          </div>
          <div class="form-check check-xs">
            <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault-6" />
            <label class="form-check-label" for="flexCheckDefault-6"> $0 - $599 </label>
          </div>
        </div>
        <div class="px-4 mb-3">
          <h6 class="ft-title">Price Range</h6>
          <div class="range_container">
            <div class="sliders_control">
              <input id="fromSlider" type="range" min="0" max="400" steps="10" v-model="inputReactive.min" />
              <input id="toSlider" type="range" min="0" max="400" steps="10" v-model="inputReactive.max" />
            </div>
            <div data-v-fa9342e8="" class="sliders_control mt-3">
              <span class="example-val" id="slider-margin-value-min"> ${{ inputReactive.min }}</span
              >{{ " " }}
              <span class="example-val" id="slider-margin-value-max"> ${{ inputReactive.max }}</span>
            </div>
          </div>
        </div>
        <div class="px-4 mb-3">
          <h6 class="ft-title">Discount</h6>

          <div class="form-check check-xs">
            <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault-7" />
            <label class="form-check-label" for="flexCheckDefault-7"> 0% - 20% </label>
          </div>

          <div class="form-check check-xs">
            <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault-8" />
            <label class="form-check-label" for="flexCheckDefault-8"> 40% - 60% </label>
          </div>
          <div class="form-check check-xs">
            <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault-9" />
            <label class="form-check-label" for="flexCheckDefault-9"> 0% - 20% </label>
          </div>

          <div class="form-check check-xs">
            <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault-10" />
            <label class="form-check-label" for="flexCheckDefault-10"> 40% - 60% </label>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
*,
::before,
::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.range_container {
  --_marker-border-clr: var(--primary);
  --_marker-size: 15px;
  --_track-heigt: 3px;

  --_tooltip-bg-clr: rgba(0, 0, 0, 0.4);
  --_tooltip-txt-clr: var(--_marker-border-clr);

  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
}

.sliders_control {
  position: relative;
}

input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  pointer-events: all;
  width: 20px;
  height: 20px;
  border-radius: 100%;
  border: 3px solid var(--primary);
  background-color: #ffffff;
  box-shadow: none;
  top: -4px;
  right: 0;
  cursor: pointer;
}

input[type="range"]::-moz-range-thumb {
  -webkit-appearance: none;
  pointer-events: all;
  width: 20px;
  height: 20px;
  border-radius: 100%;
  border: 3px solid var(--primary);
  background-color: #ffffff;
  box-shadow: none;
  top: -4px;
  right: 0;
  cursor: pointer;
}

input[type="range"]::-webkit-slider-thumb:hover {
  background: #f7f7f7;
}

input[type="range"] {
  -webkit-appearance: none;
  appearance: none;
  height: var(--_track-heigt);
  width: 100%;
  position: absolute;
  background-color: var(--_marker-border-clr);
  pointer-events: none;
}

#fromSlider {
  height: 0;
  z-index: 1;
}

.form-check.check-xs {
  display: block;
  min-height: 1.3125rem;
  padding-left: 1.5em;
  margin-bottom: 0.125rem;
}
</style>
