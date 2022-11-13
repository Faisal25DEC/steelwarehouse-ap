import { createSlice } from '@reduxjs/toolkit';
// utils
import axios from '../../utils/axios';
//
import { dispatch } from '../store';

const initialState = {
  isLoading: false,
  error: null,
  saleOrderList: [],
  OrderById:{customerName:null,
    status:null,
    priority:null,
    deliveryDate:null,
    date:null,
    totalPrice:null,
    deliveryAddress:{},
    billingAddress:{},
    orderItemResponseList:[],
    id:null
  },
  orderSuggestItem:[]
};

const slice = createSlice({
  name: 'saleOrder',
  initialState,
  reducers: {
    // START LOADING
    startLoading(state) {
      state.isLoading = true;
    },
    // HAS ERROR
    hasError(state, action) {
      state.isLoading = false;
      state.error = action.payload;
    },
    getSaleOrderListSuccess(state, action) {
      state.isLoading = false;
      state.saleOrderList = action.payload;
    },
    getOrderByIdSuccess(state, action) {
      state.isLoading = false;
      state.OrderById = action.payload;
    },
    getOrderSuggestSuccess(state, action) {
      state.isLoading = false;
      state.orderSuggestItem = action.payload;
    },
  },
  
});

// Reducer
export default slice.reducer;

export function getSaleOrderList() {
    return async () => {
      dispatch(slice.actions.startLoading());
      try {
        const response = await axios.get("order");
        dispatch(slice.actions.getSaleOrderListSuccess(response.data));
      } catch (error) {
        dispatch(slice.actions.hasError(error));
      }
    };
}

export function updateSaleOrderList() {
    return async () => {
      dispatch(slice.actions.startLoading());
      try {
        const response = await axios.get("product");
        dispatch(slice.actions.getSaleOrderListSuccess(response.data));
      } catch (error) {
        dispatch(slice.actions.hasError(error));
      }
    };
}

export function updateSaleOrderStatus() {
    return async () => {
      dispatch(slice.actions.startLoading());
      try {
        const response = await axios.get("product");
        dispatch(slice.actions.getSaleOrderListSuccess(response.data));
      } catch (error) {
        dispatch(slice.actions.hasError(error));
      }
    };
}

export function getOrderById(id) {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get(`order/${id}`); 
      dispatch(slice.actions.getOrderByIdSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  }
};
export function updateOrder(data) {
 const {orderId, employeeID, machineID} = data
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.put(`order/${orderId}`, {employeeID,machineID}); 
      return response.data;
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  }
};


export function getOrdersSuggestItem(id) {
  return async () => {
    dispatch(slice.actions.startLoading());
    try {
      const response = await axios.get(`order/orderitem/${id}/suggest`); 
      dispatch(slice.actions.getOrderSuggestSuccess(response.data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  }
};

