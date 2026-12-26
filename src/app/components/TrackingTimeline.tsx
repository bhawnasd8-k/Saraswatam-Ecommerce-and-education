export default function TrackingTimeline() {
  const timeline = [
    {
      title: "Order Placed",
      date: "28 Apr 2024, 10:30 AM",
      completed: true,
    },
    {
      title: "Processing",
      date: "29 Apr 2024, 11:15 AM",
      completed: true,
    },
    {
      title: "Shipped",
      date: "30 Apr 2024, 09:45 AM",
      completed: true,
    },
    {
      title: "Out For Delivery",
      date: "Expected 01 May 2024",
      completed: false,
    },
    {
      title: "Delivered",
      date: "Expected 02 May 2024",
      completed: false,
    },
  ];

  return (
    <div className="card border rounded-4 shadow-sm h-100">
      <div className="card-body p-4">

        <h5 className="fw-bold mb-4">
          Tracking Details
        </h5>

        {/* Courier */}

        <div className="row mb-4">

          <div className="col-6">

            <small className="text-muted">
              Courier Partner
            </small>

            <div className="fw-semibold">
              Delhivery
            </div>

          </div>

          <div className="col-6">

            <small className="text-muted">
              Tracking ID
            </small>

            <div className="fw-semibold">
              1234567890123
            </div>

          </div>

        </div>

        {/* Timeline */}

        <div className="position-relative">

          {timeline.map((item, index) => (

            <div
              key={index}
              className="d-flex align-items-start mb-4 position-relative"
            >

              {/* Line */}

              {index !== timeline.length - 1 && (
                <div
                  className="position-absolute"
                  style={{
                    left: "10px",
                    top: "22px",
                    width: "2px",
                    bottom: "-16px",
                    background: item.completed
                      ? "#198754"
                      : "#dee2e6",
                  }}
                />
              )}

              {/* Dot */}

              <div
                className={`rounded-circle flex-shrink-0 ${
                  item.completed
                    ? "bg-success"
                    : "bg-light border"
                }`}
                style={{
                  width: "22px",
                  height: "22px",
                  marginTop: "2px",
                }}
              ></div>

              {/* Content */}

              <div className="ms-3">

                <h6 className="mb-1">
                  {item.title}
                </h6>

                <small className="text-muted">
                  {item.date}
                </small>

              </div>

            </div>

          ))}

        </div>

      </div>
    </div>
  );
}