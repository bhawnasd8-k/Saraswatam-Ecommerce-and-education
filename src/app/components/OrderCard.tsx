interface OrderProps {
  order: {
    id: string;
    title: string;
    category: string;
    qty: number;
    price: string;
    date: string;
    status: string;
    image: string;
  };
}

export default function OrderCard({ order }: OrderProps) {
  const badgeClass = () => {
    switch (order.status) {
      case "Delivered":
        return "bg-success";
      case "Shipped":
        return "bg-primary";
      case "Processing":
        return "bg-warning text-dark";
      case "Cancelled":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  };

  return (
    <div className="card border-0 shadow-sm rounded-4 mb-4">
      <div className="card-body">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center flex-wrap border-bottom pb-3 mb-3">

          <div>
            <h6 className="mb-1 fw-bold">
              Order {order.id}
            </h6>

            <small className="text-muted">
              Ordered on {order.date}
            </small>
          </div>

          <span className={`badge ${badgeClass()} px-3 py-2 rounded-pill`}>
            {order.status}
          </span>

        </div>

        {/* Product */}
        <div className="row align-items-center">

          <div className="col-lg-2 col-md-3 col-4">

            <img
              src={order.image}
              alt={order.title}
              className="img-fluid rounded"
            />

          </div>

          <div className="col-lg-5 col-md-9 col-8">

            <h5 className="mb-2">
              {order.title}
            </h5>

            <p className="text-muted mb-1">
              Category : {order.category}
            </p>

            <p className="mb-0">
              Qty : {order.qty}
            </p>

          </div>

          <div className="col-lg-2 mt-3 mt-lg-0">

            <h4 className="text-primary fw-bold">
              {order.price}
            </h4>

          </div>

          <div className="col-lg-3 mt-3 mt-lg-0">

            <div className="d-grid gap-2">

              <button className="theme-btn">
                <i className="fa fa-eye me-2"></i>
                View Details
              </button>

              <button className="btn btn-outline-dark">
                <i className="fa fa-download me-2"></i>
                Invoice
              </button>

              {order.status !== "Cancelled" && (
                <>
                  <button className="btn btn-outline-primary">
                    <i className="fa fa-truck me-2"></i>
                    Track Order
                  </button>

                  <button className="btn btn-outline-danger">
                    <i className="fa fa-times me-2"></i>
                    Cancel
                  </button>
                </>
              )}

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}