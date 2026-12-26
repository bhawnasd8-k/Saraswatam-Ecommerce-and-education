export default function OrderInfo() {
  return (
    <div className="card border rounded-4 h-100 shadow-sm">
      <div className="card-body p-4">

        <h5 className="fw-bold mb-4">
          Order Information
        </h5>

        {/* Product */}

        <div className="d-flex align-items-center border-bottom pb-3 mb-4">

          <img
            src="/img/book/mahakata.png"

            alt="Book"
            className="img-fluid rounded"
            style={{
              width: "80px",
              height: "100px",
              objectFit: "cover",
            }}
          />

          <div className="ms-3">

            <h6 className="mb-2">
              NCERT Notes Set
            </h6>

            <p className="mb-1 text-muted">
              Qty : 1
            </p>

            <h5 className="text-primary mb-0">
              ₹89
            </h5>

          </div>

        </div>

        {/* Details */}

        <div className="row gy-3">

          <div className="col-6">
            <small className="text-muted">
              Order ID
            </small>

            <div className="fw-semibold">
              #SW12345677
            </div>
          </div>

          <div className="col-6">
            <small className="text-muted">
              Order Date
            </small>

            <div className="fw-semibold">
              28 Apr 2024
            </div>
          </div>

          <div className="col-6">
            <small className="text-muted">
              Payment Method
            </small>

            <div className="fw-semibold">
              Razorpay UPI
            </div>
          </div>

          <div className="col-6">
            <small className="text-muted">
              Payment Status
            </small>

            <div>
              <span className="badge bg-success">
                Paid
              </span>
            </div>
          </div>

          <div className="col-12">

            <hr />

          </div>

          <div className="col-6">

            <h6 className="mb-0">
              Total Amount
            </h6>

          </div>

          <div className="col-6 text-end">

            <h5 className="text-primary mb-0">
              ₹89
            </h5>

          </div>

        </div>

      </div>
    </div>
  );
}