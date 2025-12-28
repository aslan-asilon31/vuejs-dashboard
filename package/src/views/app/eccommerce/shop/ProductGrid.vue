<script lang="ts" setup>
import ShopFilterSection from "@/elements/ShopFilterSection.vue";
import { RouterLink } from "vue-router";
</script>

<template>
  <div class="container-fluid">
    <div class="page-titles">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><a href="javascript:void(0)">Shop</a></li>
        <li class="breadcrumb-item active">
          <a href="javascript:void(0)">Product Grid</a>
        </li>
      </ol>
    </div>
    <div class="row">
      <div class="col-xl-2 col-xxl-3 col-md-4 mail-left-body border-end-0">
        <ShopFilterSection />
      </div>
      <div class="d-md-none d-flex align-items-center">
        <h4 class="card-title--medium mb-0">Filter</h4>
        <div class="email-tools-box p-0">
          <i class="flaticon-filter"></i>
        </div>
      </div>
      <div class="col-xl-10 col-xxl-9 col-md-8 mt-4 mt-md-0">
        <div class="row">
          <div class="col-xl-3 col-xxl-4 col-md-6 col-sm-6">
            <div class="card">
              <div class="card-body product-card">
                <div class="dz-product-bx">
                  <img loading="lazy" class="dz-media" src="../../../../assets/images/product/1.jpg" alt="" />
                  <img loading="lazy" class="dz-media-1" src="../../../../assets/images/product/pic1.jpg" alt="" />
                  <div class="dz-side-view">
                    <a href="javascript:void(0)" class="wishlist mb-2">
                      <i class="fa-regular fa-heart"></i>
                    </a>
                    <a href="javascript:void(0)" class="wishlist">
                      <i class="fa-regular fa-eye"></i>
                    </a>
                  </div>
                </div>
                <div class="new-arrival-content text-center mt-3">
                  <h4>
                    <RouterLink to="/ecom-product-detail">Bonorum et Malorum</RouterLink>
                  </h4>
                  <ul class="star-rating">
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke"></i></li>
                  </ul>
                  <del class="discount">$761.00</del>
                  <span class="price">$159</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xl-3 col-xxl-4 col-md-6 col-sm-6">
            <div class="card">
              <div class="card-body product-card">
                <div class="dz-product-bx">
                  <img loading="lazy" class="dz-media" src="../../../../assets/images/product/2.jpg" alt="" />
                  <img loading="lazy" class="dz-media-1" src="../../../../assets/images/product/pic2.jpg" alt="" />
                  <div class="dz-side-view">
                    <a href="javascript:void(0)" class="wishlist mb-2">
                      <i class="fa-regular fa-heart"></i>
                    </a>
                    <a href="javascript:void(0)" class="wishlist">
                      <i class="fa-regular fa-eye"></i>
                    </a>
                  </div>
                </div>
                <div class="new-arrival-content text-center mt-3">
                  <h4>
                    <RouterLink to="/ecom-product-detail">Bonorum et Malorum</RouterLink>
                  </h4>
                  <ul class="star-rating">
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke"></i></li>
                  </ul>
                  <del class="discount">$761.00</del>
                  <span class="price">$159</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xl-3 col-xxl-4 col-md-6 col-sm-6">
            <div class="card">
              <div class="card-body product-card">
                <div class="dz-product-bx">
                  <img loading="lazy" class="dz-media" src="../../../../assets/images/product/3.jpg" alt="" />
                  <img loading="lazy" class="dz-media-1" src="../../../../assets/images/product/pic3.jpg" alt="" />
                  <div class="dz-side-view">
                    <a href="javascript:void(0)" class="wishlist mb-2">
                      <i class="fa-regular fa-heart"></i>
                    </a>
                    <a href="javascript:void(0)" class="wishlist">
                      <i class="fa-regular fa-eye"></i>
                    </a>
                  </div>
                </div>
                <div class="new-arrival-content text-center mt-3">
                  <h4>
                    <RouterLink to="/ecom-product-detail">Bonorum et Malorum</RouterLink>
                  </h4>
                  <ul class="star-rating">
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke"></i></li>
                  </ul>
                  <del class="discount">$761.00</del>
                  <span class="price">$159</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xl-3 col-xxl-4 col-md-6 col-sm-6">
            <div class="card">
              <div class="card-body product-card">
                <div class="dz-product-bx">
                  <img loading="lazy" class="dz-media" src="../../../../assets/images/product/4.jpg" alt="" />
                  <img loading="lazy" class="dz-media-1" src="../../../../assets/images/product/pic4.jpg" alt="" />
                  <div class="dz-side-view">
                    <a href="javascript:void(0)" class="wishlist mb-2">
                      <i class="fa-regular fa-heart"></i>
                    </a>
                    <a href="javascript:void(0)" class="wishlist">
                      <i class="fa-regular fa-eye"></i>
                    </a>
                  </div>
                </div>
                <div class="new-arrival-content text-center mt-3">
                  <h4>
                    <RouterLink to="/ecom-product-detail">Bonorum et Malorum</RouterLink>
                  </h4>
                  <ul class="star-rating">
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke"></i></li>
                  </ul>
                  <del class="discount">$761.00</del>
                  <span class="price">$159</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xl-3 col-xxl-4 col-md-6 col-sm-6">
            <div class="card">
              <div class="card-body product-card">
                <div class="dz-product-bx">
                  <img loading="lazy" class="dz-media" src="../../../../assets/images/product/5.jpg" alt="" />
                  <img loading="lazy" class="dz-media-1" src="../../../../assets/images/product/pic5.jpg" alt="" />
                  <div class="dz-side-view">
                    <a href="javascript:void(0)" class="wishlist mb-2">
                      <i class="fa-regular fa-heart"></i>
                    </a>
                    <a href="javascript:void(0)" class="wishlist">
                      <i class="fa-regular fa-eye"></i>
                    </a>
                  </div>
                </div>
                <div class="new-arrival-content text-center mt-3">
                  <h4>
                    <RouterLink to="/ecom-product-detail">Bonorum et Malorum</RouterLink>
                  </h4>
                  <ul class="star-rating">
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke"></i></li>
                  </ul>
                  <del class="discount">$761.00</del>
                  <span class="price">$159</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xl-3 col-xxl-4 col-md-6 col-sm-6">
            <div class="card">
              <div class="card-body product-card">
                <div class="dz-product-bx">
                  <img loading="lazy" class="dz-media" src="../../../../assets/images/product/6.jpg" alt="" />
                  <img loading="lazy" class="dz-media-1" src="../../../../assets/images/product/pic6.jpg" alt="" />
                  <div class="dz-side-view">
                    <a href="javascript:void(0)" class="wishlist mb-2">
                      <i class="fa-regular fa-heart"></i>
                    </a>
                    <a href="javascript:void(0)" class="wishlist">
                      <i class="fa-regular fa-eye"></i>
                    </a>
                  </div>
                </div>
                <div class="new-arrival-content text-center mt-3">
                  <h4>
                    <RouterLink to="/ecom-product-detail">Bonorum et Malorum</RouterLink>
                  </h4>
                  <ul class="star-rating">
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke"></i></li>
                  </ul>
                  <del class="discount">$761.00</del>
                  <span class="price">$159</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xl-3 col-xxl-4 col-md-6 col-sm-6">
            <div class="card">
              <div class="card-body product-card">
                <div class="dz-product-bx">
                  <img loading="lazy" class="dz-media" src="../../../../assets/images/product/7.jpg" alt="" />
                  <img loading="lazy" class="dz-media-1" src="../../../../assets/images/product/pic7.jpg" alt="" />
                  <div class="dz-side-view">
                    <a href="javascript:void(0)" class="wishlist mb-2">
                      <i class="fa-regular fa-heart"></i>
                    </a>
                    <a href="javascript:void(0)" class="wishlist">
                      <i class="fa-regular fa-eye"></i>
                    </a>
                  </div>
                </div>
                <div class="new-arrival-content text-center mt-3">
                  <h4>
                    <RouterLink to="/ecom-product-detail">Bonorum et Malorum</RouterLink>
                  </h4>
                  <ul class="star-rating">
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke"></i></li>
                  </ul>
                  <del class="discount">$761.00</del>
                  <span class="price">$159</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xl-3 col-xxl-4 col-md-6 col-sm-6">
            <div class="card">
              <div class="card-body product-card">
                <div class="dz-product-bx">
                  <img loading="lazy" class="dz-media" src="../../../../assets/images/product/1.jpg" alt="" />
                  <img loading="lazy" class="dz-media-1" src="../../../../assets/images/product/pic1.jpg" alt="" />
                  <div class="dz-side-view">
                    <a href="javascript:void(0)" class="wishlist mb-2">
                      <i class="fa-regular fa-heart"></i>
                    </a>
                    <a href="javascript:void(0)" class="wishlist">
                      <i class="fa-regular fa-eye"></i>
                    </a>
                  </div>
                </div>
                <div class="new-arrival-content text-center mt-3">
                  <h4>
                    <RouterLink to="/ecom-product-detail">Bonorum et Malorum</RouterLink>
                  </h4>
                  <ul class="star-rating">
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa fa-star me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke me-1"></i></li>
                    <li><i class="fa-solid fa-star-half-stroke"></i></li>
                  </ul>
                  <del class="discount">$761.00</del>
                  <span class="price">$159</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
