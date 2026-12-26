import "./page.css";

import Breadcrumb from "@/app/components/common/Breadcrumb";
import Sidebar from "./sliderbar/SlideBar";
import Toolbar from "./toolbar/ToolBar";
import ProductGrid from "./products/ProductGrid";

export default function ShopPage() {
  return (
    <>
      <Breadcrumb title="Shop" items={[{ label: "Shop" }]} />

      <section className="shop-page section-padding">
        <div className="container">

          <div className="row g-4">

            {/* Sidebar */}

            <div className="col-xl-3 col-lg-4 d-none d-lg-block">
              <Sidebar />
            </div>
            {/* Products */}

            <div className="col-xl-9 col-lg-8">

              <Toolbar />

              <ProductGrid />


            </div>

          </div>

        </div>
        <div
          className="offcanvas offcanvas-start"
          tabIndex={-1}
          id="shopFilter"
          aria-labelledby="shopFilterLabel"
        >
          <div className="offcanvas-header">

            <h5 id="shopFilterLabel">
              Filter Books
            </h5>

            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
            ></button>

          </div>

          <div className="offcanvas-body">

            <Sidebar />

          </div>
        </div>
      </section>

    </>
  );
}
