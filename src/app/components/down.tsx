"use client";

export default function Countdowndeal() {
  return (
    <section className="py-5">
      <div className="container">
       <div
  className="rounded-5 shadow-sm border"
  style={{
    background: "#fdf6ec",
    borderColor: "#f2dfc7",
  }}
>
       <div className="row align-items-center g-3 p-3 p-sm-4 p-lg-5">
            {/* Left Content */}
            <div className="col-lg-5 text-center text-lg-start">
              <h2 className="fw-bold mb-2 fs-3 fs-sm-2">Deals for this Week</h2>
              <p className="text-muted mb-0 small">
                Special Offer for you with a Limited Period.
              </p>
            </div>

            {/* Countdown */}
            <div className="col-lg-7">
              <div className="d-flex justify-content-center justify-content-lg-end align-items-center flex-nowrap gap-1 gap-sm-2">
                {/* Hour */}
                <div className="card border-0 shadow-sm rounded-3 m-1" style={{ minWidth: "64px" }}>
                  <div className="card-body text-center px-2 py-2">
                    <h2 className="fw-bold text-warning mb-0 fs-3">03</h2>
                    <small style={{ fontSize: "11px" }}>Hrs</small>
                  </div>
                </div>

                <span className="fw-bold fs-5 text-muted">:</span>

                {/* Minute */}
                <div className="card border-0 shadow-sm rounded-3 m-1" style={{ minWidth: "64px" }}>
                  <div className="card-body text-center px-2 py-2">
                    <h2 className="fw-bold text-warning mb-0 fs-3">58</h2>
                    <small style={{ fontSize: "11px" }}>Mins</small>
                  </div>
                </div>

                <span className="fw-bold fs-5 text-muted">:</span>

                {/* Second */}
                <div className="card border-0 shadow-sm rounded-3 m-1" style={{ minWidth: "64px" }}>
                  <div className="card-body text-center px-2 py-2">
                    <h2 className="fw-bold text-warning mb-0 fs-3">28</h2>
                    <small style={{ fontSize: "11px" }}>Secs</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}