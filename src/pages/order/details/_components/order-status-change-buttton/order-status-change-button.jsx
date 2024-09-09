import React from "react";
import { LoadingButton } from "@mui/lab";
import PropTypes from "prop-types";
import { orderVerified } from "src/redux/slices/coil";
import { orderStatus } from "src/pages/sale/SaleConstants";
import { getOrderById } from "src/redux/slices/saleOrder";
import { useDispatch } from "react-redux";

const OrderStatusChangeButton = ({ order, status }) => {
  const { id } = order;
  const dispatch = useDispatch();
  const getButtonText = (status) => {
    switch (status) {
      case 1:
        return "Mark as verified";
      case 2:
        return "Mark as planned";
      case 3:
        return "Processing";
      case 4:
        return "Processing";
      case 5:
        return "Completed";
      default:
        return "";
    }
  };

  const text = getButtonText(status);

  const verified = async () => {
    const data = { id, orderStatus: orderStatus.VERIFIED };
    await orderVerified(data);
    dispatch(getOrderById(order.id));
  };
  const markAsPlanned = async () => {
    const data = { id, orderStatus: orderStatus.PLANNED };
    await orderVerified(data);
    dispatch(getOrderById(order.id));
  };
  const handleClick = () => {
    switch (status) {
      case 1:
        verified();
        break;
      case 2:
        markAsPlanned();
        break;
      default:
        break;
    }
  };
  return (
    <LoadingButton
      size="medium"
      variant="contained"
      // loading={loadingSend && isSubmitting}
      onClick={handleClick}
    >
      {text}
    </LoadingButton>
  );
};

export default OrderStatusChangeButton;
OrderStatusChangeButton.propTypes = {
  order: PropTypes.object,
  status: PropTypes.number,
};
